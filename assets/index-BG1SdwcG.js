(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Fd=n=>!!n.summer,nn=n=>!!n.studio,Ml=n=>/upvc/i.test(n.type??""),kd=n=>/composite/i.test(n.cladding??""),Uo=n=>{var t;return((t=n.studio)==null?void 0:t.fascia)??(kd(n)?"Anthracite":"Match cladding")},No=n=>{var t;return((t=n.studio)==null?void 0:t.upvc)??"Anthracite"},Bd=n=>n.covering||(n.studio?"EPDM rubber":/super/i.test(n.cladding??"")&&!n.summer?"Black 40kg felt":"Green mineral felt"),Cf=n=>nn(n)&&n.studio.units!=="ft",ie=["front","back","left","right"],Ue=n=>n.roof==="pent"||n.roof==="reverse pent";function zd(n){var i;const t=[],e=n;if(!e||typeof e!="object")return["not a design record"];["apex","reverse apex","pent","reverse pent"].includes(e.roof)||t.push(`unknown roof "${e.roof}"`);for(const s of ie){const o=(i=e.walls)==null?void 0:i[s];if(!o){t.push(`missing ${s} wall`);continue}const r=[...o.openings??[]].sort((a,l)=>a.fromLeftIn-l.fromLeftIn);r.forEach((a,l)=>{(a.fromLeftIn<0||a.fromLeftIn+a.widthIn>o.frameLengthIn+.01)&&t.push(`${s}: ${a.label??a.kind} runs off the wall`),l&&r[l-1].fromLeftIn+r[l-1].widthIn>a.fromLeftIn+.01&&t.push(`${s}: openings overlap`)})}return t}const ym=n=>{const t=Math.floor(n/12+1e-9),e=Math.round((n-t*12)*2)/2;return e?`${t}ft ${e}in`:`${t}ft`};function If(n,t){const e=n.walls[t].frameLengthIn,s=(Ue(n)?t==="front"||t==="back":t==="left"||t==="right")&&!n.summer&&/super|22mm/i.test(n.cladding??"")&&e>117;if(nn(n)||!(e>142||s))return null;const o=(e-3)/2;return[[0,o],[e-o,e]]}const Fa={w:100/25.4,d:12/25.4};function bm(n,t){if(!If(n,t))return[];const i=n.walls[t].frameLengthIn,s=i/2,o=Fa.w/2,r=n.walls[t].openings,a=r.find(c=>c.kind==="door"&&c.fromLeftIn<s&&c.fromLeftIn+c.widthIn>s);return(a?a.fromLeftIn>85?[81.5,i-81.5]:[a.fromLeftIn-3,a.fromLeftIn+a.widthIn+3]:[s]).filter(c=>c>o+6&&c<i-o-6&&!r.some(d=>d.fromLeftIn<c+o&&d.fromLeftIn+d.widthIn>c-o))}const Er=n=>Math.round((n+2)/12);function Ec(n,t){const e=Ue(n)?t==="front"||t==="back":t==="left"||t==="right",i=(n.walls[t].frameLengthIn+(e?5:2))/12,s=Math.round(i);return Math.abs(i-s)<.3?s:Math.round(i*12)/12}const Lf=n=>`${(n*.3048).toFixed(2).replace(/0$/,"")}m`,Lr=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},ri=(n,t)=>{var i;const e=n.walls[t].frameLengthIn;return Cf(n)?`${(e*.0254).toFixed(e*.0254<10?2:1).replace(/0$/,"")}m`:nn(n)?Lr(((i=n.studio.soldFt)==null?void 0:i[t==="front"||t==="back"?0:1])??Er(e)):(n.metres?Lf:Lr)(Ec(n,t))},Or=n=>{var s;if((s=n.studio)!=null&&s.soldFt)return`${ri(n,"front")} x ${ri(n,"left")}`;if(nn(n))return Cf(n)?`${ri(n,"front")} x ${ri(n,"left")}`:`${Lr(Math.max(Er(n.walls.front.frameLengthIn),Er(n.walls.left.frameLengthIn)))} x ${Lr(Math.min(Er(n.walls.front.frameLengthIn),Er(n.walls.left.frameLengthIn)))}`;const t=Ec(n,"front"),e=Ec(n,"left"),i=n.metres?Lf:Lr;return n.summer?Ue(n)?`${i(t)} x ${i(e)}`:`${i(e)} x ${i(t)}`:`${i(Math.max(t,e))} x ${i(Math.min(t,e))}`},Si=(n,t)=>nn(n)?`${Math.round(t*25.4)}mm`:`${Math.round(t*10)/10}in`;function Pf(n,t,e){if(e&&n/2<8&&t<9)return 0;const i=(e?n/2:n)*t;return i>99?2:i>59?1:0}const Vo=1/25.4,Gs=n=>Math.round(n*100)/100,Ji=1.5,Wi={Kelmarsh:{label:"Kelmarsh",door:"d_kelmarsh",doorLabel:"Kelmarsh double doors",win:"w_kelmarsh",winLabel:"Kelmarsh window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0},Elkington:{label:"Elkington",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:1,sides:!0,frontOpens:!0,sideOpens:!0},Welford:{label:"Welford",door:"d_welford",doorLabel:"Welford double doors",win:"w_welford",winLabel:"Welford window",perSide:2,sides:!0,frontOpens:!0,sideOpens:!0,group:!0,pent:!0},Stamford:{label:"Stamford",door:"d_stamford",doorLabel:"Stamford door",win:"w_stamford",winLabel:"Stamford window",perSide:1,sides:!1,frontOpens:!1,sideOpens:!1},Dodd:{label:"Dodd",door:"d_dodd",doorLabel:"Dodd double doors",win:"w_dodd",winLabel:"Dodd window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0,sideMid:!0}},sr={d_kelmarsh:{w:1100,h:1780,sill:0},d_elkington:{w:1100,h:1780,sill:0},d_welford:{w:1100,h:1780,sill:0},d_dodd:{w:1100,h:1780,sill:0},d_stamford:{w:760,h:1780,sill:0},w_kelmarsh:{w:507,h:1040,sill:700},w_elkington:{w:483,h:1321,sill:457},w_welford:{w:483,h:1321,sill:457},w_stamford:{w:468,h:684,sill:1056},w_dodd:{w:507,h:725,sill:1015}};function Tc(n,t){const e=(n.type??"").replace(/_(f|o)$/,"");return!t.summer||!sr[e]?null:t.summer.model==="Elkington"?e.replace("_welford","_elkington"):e}function Sm(n){var i;if(n.summer||n.studio||!n.walls)return n;const t=(i=Object.values(n.walls).flatMap(s=>(s==null?void 0:s.openings)??[]).find(s=>s.kind==="door"&&sr[s.type??""]))==null?void 0:i.type;if(!t)return n;const e=Object.keys(Wi).find(s=>Wi[s].door===t);return n.summer={model:e==="Welford"&&!/pent/.test(n.roof)?"Elkington":e},n}const Em=n=>sr[n].sill*Vo,Tm=n=>{var t;return Math.max(18.5,(t=n.summer)!=null&&t.verandahFt?n.summer.verandahFt*12+2.5:0)},Df=n=>{const t=Wi[n],e=sr[t.door];return{kind:"door",type:t.door,label:t.doorLabel,widthIn:Gs(e.w*Vo),heightIn:Gs(e.h*Vo),fromLeftIn:0,hinges:"R"}},Qa=(n,t)=>{const e=Wi[n],i=sr[e.win];return{kind:"window",type:e.win,label:e.winLabel+(t?", opening":""),widthIn:Gs(i.w*Vo),heightIn:Gs(i.h*Vo),fromLeftIn:0,opening:t,hinges:"R"}},Am={4:44,5:56,6:68,7:80,8:91,9:103,10:116,11:127,12:139,13:151,14:163,15:175},Rm={3:35,4:47,5:59,6:70,7:82,8:94,9:106,10:118},Hd=n=>Am[n]??Math.round((n*12-5)*10)/10,$d=n=>Rm[n]??Math.round((n*12-2)*10)/10;function Uf(n){const t=Wi[n.model],e=n.roof?n.roof==="pent":!!t.pent,i=Hd(n.lengthFt),s=$d(n.widthFt),o=e?i:s,r=e?s:i,a=Df(n.model);a.fromLeftIn=Gs((o-a.widthIn)/2);const l=[],c=sr[t.win].w*Vo;for(let u=0;u<t.perSide;u++)for(const f of[-1,1]){const m=Qa(n.model,t.frontOpens),_=t.group?a.fromLeftIn-(u+1)*(c+Ji):Ji+u*(c+Ji);_<Ji-.01||_+c+Ji>a.fromLeftIn+.01||(m.fromLeftIn=Gs(f<0?_:o-_-c),l.push(m))}const d=[...l,a].sort((u,f)=>u.fromLeftIn-f.fromLeftIn),h=u=>{if(!t.sides||r<c+2*Ji)return[];const f=Qa(n.model,t.sideOpens);return f.fromLeftIn=Gs(t.sideMid?(r-c)/2:u==="left"?r-Ji-c:Ji),[f]};return{roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880,ridgeMm:2184,summer:{model:n.model,...n.verandahFt?{verandahFt:n.verandahFt}:{}},walls:{front:{frameLengthIn:o,openings:d},back:{frameLengthIn:o,openings:[]},left:{frameLengthIn:r,openings:h("left")},right:{frameLengthIn:r,openings:h("right")}}}}const gi=1/25.4,xn={1:507*gi,2:980*gi,3:1450*gi,4:1922*gi},Cm={1:63,2:74,3:84,4:105},Bi={shiplapWindow:27,opening:32,door:42,doubleDoor:69,superDutyDoor:126,superDutyDoubleDoor:252},Dt=1.5,Dh=3,ln=n=>Math.round(n*100)/100,Qr=n=>/heavy|super/i.test(n.cladding??""),jn=n=>n.kind==="window"&&(n.panes!==void 0||/joinery/.test(n.type??""));function Kn(n){return JSON.parse(JSON.stringify(n))}function Im(n){return Ue(n)?["front","back"]:["left","right"]}function yl(n){if(nn(n))return 0;const[t,e]=Ue(n)?[n.walls.front.frameLengthIn,n.walls.left.frameLengthIn]:[n.walls.left.frameLengthIn,n.walls.front.frameLengthIn],i=!!Qs(n,Ue(n)?"front":"left"),s=Pf(Math.round((t+5)/12*4)/4,Math.round((e+2)/12*4)/4,i);return i?s*2:s}function bl(n,t){const e=yl(n);if(!Im(n).includes(t)||!e)return[];const i=n.walls[t].frameLengthIn,s=Qs(n,t),o=e/2;return(s?s.flatMap(([a,l])=>Array.from({length:o},(c,d)=>a+(l-a)*(d+1)/(o+1))):Array.from({length:e},(a,l)=>i*(l+1)/(e+1))).map(a=>[a-Dh/2,a+Dh/2])}function Lm(n){return n.map((t,e)=>({o:t,i:e})).sort((t,e)=>t.o.fromLeftIn-e.o.fromLeftIn)}function Qs(n,t){return Fd(n)?null:If(n,t)}function Nf(n,t,e){const i=Qs(n,t);return i?e.fromLeftIn+e.widthIn/2<(i[0][1]+i[1][0])/2?i[0]:i[1]:[0,n.walls[t].frameLengthIn]}function Wo(n,t,e){const[i,s]=Nf(n,t,e);return s-i<88?3:4}function Sl(n,t,e){const i=n.walls[t],s=i.openings[e],[o,r]=Nf(n,t,s);let a=o+Dt,l=r-Dt;for(const[c,d]of i.openings.entries())c!==e&&(d.fromLeftIn+d.widthIn<=s.fromLeftIn+.01?a=Math.max(a,d.fromLeftIn+d.widthIn+Dt):d.fromLeftIn>=s.fromLeftIn+s.widthIn-.01&&(l=Math.min(l,d.fromLeftIn-Dt)));return[a,l]}const Ge=n=>({ok:!1,why:n}),Je={ok:!0};function Gd(n,t,e,i){const s=n.walls[t].openings[e],[o,r]=Sl(n,t,e),a=Math.min(Math.max(s.fromLeftIn+i,o),r-s.widthIn);return Math.abs(a-s.fromLeftIn)<.01?Ge(i<0?"It can't go further left.":"It can't go further right."):(s.fromLeftIn=ln(a),Je)}function Vd(n,t,e,i){const s=n.walls[t].openings[e];if(!jn(s))return Ge("Only heavy duty windows have panes.");if(!xn[i])return Ge("A window has 1 to 4 panes.");if(i>Wo(n,t,s))return Ge(`This part of the wall takes a window of up to ${Wo(n,t,s)} panes.`);const o=xn[i],[r,a]=Sl(n,t,e);if(a-r<o-.01)return Ge(`A ${i}-pane window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=s.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(s,{fromLeftIn:ln(l),widthIn:ln(o),panes:i,type:`joinery_window_${i}_pane`,label:`${i}-pane window`}),Je}function Of(n,t,e){var s;const i=n.walls[t].openings[e];if(i.kind!=="window")return Ge("Only windows open.");if(n.summer)return i.opening=!i.opening,i.label=Wi[n.summer.model].winLabel+(i.opening?", opening":""),Je;if(Ml(i))return i.casement||i.topHung?Ge("This window always opens."):(i.opening=!i.opening,i.opening?((s=n.studio)==null?void 0:s.model)!=="Foxton"&&(i.transomIn=ln(1300*gi)):delete i.transomIn,i.label=i.opening?"UPVC window":"UPVC window, fixed",Je);if(/^w_pot/.test(i.type??""))return i.opening=!i.opening,i.type=i.opening?"w_pot_o":"w_pot_f",Je;if(!jn(i)){const o=xn[1],[r,a]=Sl(n,t,e);if(a-r<o-.01)return Ge(`An opening window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=i.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(i,{fromLeftIn:ln(l),widthIn:ln(o),panes:1,type:"joinery_window_1_pane",label:"1-pane window",opening:!0}),Je}return i.opening=!i.opening,Je}const Pm=["Match cladding","Anthracite","White","Black"];function Dm(n,t){return n.studio?(n.studio.fascia=t,Je):Ge("Shed fascias are made from the cladding.")}const Um=["Anthracite","White","Black"];function Nm(n,t){return n.studio?(n.studio.upvc=t,Je):Ge("Only garden rooms have UPVC doors and windows.")}function Om(n,t,e){const i=n.walls[t].openings[e];return i.kind==="window"?Ge("Our windows are hung from the top."):(i.hinges=i.hinges==="L"?"R":"L",Je)}function Ff(n,t,e){const i=ie.reduce((s,o)=>s+n.walls[o].openings.filter(r=>r.kind==="door").length,0);return n.walls[t].openings[e].kind==="door"&&i===1?Ge("A building needs at least one door."):(n.walls[t].openings.splice(e,1),Je)}function Uh(n,t,e,i){const s=n.walls[t],o=Lm(s.openings).map(({o:l})=>[l.fromLeftIn-Dt,l.fromLeftIn+l.widthIn+Dt]);if(i&&yl(n)===1)for(const l of bl(n,t))o.push([l[0]-Dt,l[1]+Dt]);const r=Qs(n,t);r&&o.push([r[0][1]-Dt,r[1][0]+Dt]),o.sort((l,c)=>l[0]-c[0]);let a=Dt;for(const[l,c]of o){if(a+e<=l+.01)return ln(a);a=Math.max(a,c)}return a+e<=s.frameLengthIn-Dt+.01?ln(a):null}const Fm=[0,2,3,4],kf=n=>{var t,e,i;return((t=n.summer)==null?void 0:t.model)==="Kelmarsh"||((e=n.summer)==null?void 0:e.model)==="Welford"||((i=n.summer)==null?void 0:i.model)==="Elkington"};function km(n,t){return!n.summer||!kf(n)?Ge("This building doesn't come with a verandah."):(t?n.summer.verandahFt=t:delete n.summer.verandahFt,Je)}const ka=18.8,Bf=n=>({kind:"window",type:n?"w_pot_o":"w_pot_f",label:"Potting window",widthIn:ka,heightIn:41.3,fromLeftIn:0,opening:n,hinges:"R"});function Wd(n){if(n.summer){const o=n.summer.model,r=Wi[o];return[{key:r.door,kind:"door",label:r.doorLabel,make:()=>Df(o)},{key:`${r.win}_f`,kind:"window",label:`${r.winLabel}, fixed`,make:()=>Qa(o,!1)},{key:`${r.win}_o`,kind:"window",label:`${r.winLabel}, opening`,make:()=>Qa(o,!0)}]}if(nn(n)){const o=ln(1930*gi),r=(l,c,d)=>()=>({kind:"window",type:"upvc_window",label:`UPVC window${c?"":", fixed"}`,widthIn:ln(l*gi),heightIn:o,fromLeftIn:0,opening:c,hinges:"R",...d?{transomIn:ln(d*gi)}:{}}),a=n.studio.model==="Foxton";return[{key:"upvc_dbl",kind:"door",label:"UPVC double doors (1500mm)",make:()=>({kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:ln(1500*gi),heightIn:o,fromLeftIn:0,hinges:"R"})},{key:"sd_dbl",kind:"door",label:"Super Duty double doors",make:()=>({kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:ln(1500*gi),heightIn:o,fromLeftIn:0,hinges:"R"})},...a?[{key:"upvc_win",kind:"window",label:"UPVC window, top opening (600mm)",make:r(600,!0)}]:[{key:"upvc_fix10",kind:"window",label:"UPVC window, fixed (1000mm)",make:r(1e3,!1)},{key:"upvc_top10",kind:"window",label:"UPVC window, top opening (1000mm)",make:r(1e3,!0,1300)}]]}const t=Qr(n),e=(o,r,a)=>()=>({kind:"door",type:o,label:r,widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"}),i=(o,r)=>()=>({kind:"window",type:`joinery_window_${o}_pane`,label:`${o}-pane window`,widthIn:ln(xn[o]),heightIn:25.98,fromLeftIn:0,panes:o,opening:r,hinges:"R"}),s=/super|22mm/i.test(n.cladding??"")?[{key:"d_sd_dbl",kind:"door",label:"Super Duty double doors (60in)",make:e("d_sd_dbl","Super Duty Double Door",60.5)},{key:"d_sd",kind:"door",label:"Super Duty single door (30in)",make:e("d_sd","Super Duty Door",30)}]:[{key:"d_std",kind:"door",label:"Single door",make:e("d_std","Standard Shed Door",25.98)},{key:"d_std30",kind:"door",label:"Wide single door (30in)",make:e("d_std30","Standard Shed Door (30in)",30)},{key:"d_std_dbl",kind:"door",label:"Double doors",make:e("d_std_dbl","Double Shed Door",53.5)}];if(n.potting)for(const o of[!1,!0])s.push({key:o?"w_pot_o":"w_pot_f",kind:"window",label:`Potting window, ${o?"opening":"fixed"}`,make:()=>Bf(o)});else if(t)for(const o of[1,2,3,4])s.push({key:`w${o}`,kind:"window",label:`${o}-pane window`,make:i(o,!1)});else s.push({key:"w_std",kind:"window",label:"Window",make:()=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:0,opening:!1,hinges:"R"})}),s.push({key:"w_open",kind:"window",label:"Opening window",make:i(1,!0)});return s}function zf(n,t,e){const i=Wd(n).find(o=>o.key===e);if(!i)return Ge("That item isn't available on this building.");const s=i.make();if(s.kind==="window"&&jn(s)&&(s.panes??1)>1){const o=Uh(n,t,s.widthIn,!1);if(o===null)return Ge(`There's no room for a ${s.panes}-pane window on this wall.`);if(s.fromLeftIn=o,s.panes>Wo(n,t,s))return Ge(`This part of the wall takes a window of up to ${Wo(n,t,s)} panes.`)}else{const o=Uh(n,t,s.widthIn,s.kind==="window"&&!jn(s)&&!n.summer);if(o===null)return Ge(`There's no room for ${s.kind==="door"?"a door":"another window"} on this wall.`);s.fromLeftIn=o}if(s.kind==="door"&&!n.summer){const o=n.walls[t].frameLengthIn,r=ln(o-Dt-s.widthIn),a=n.walls[t].openings.some(d=>d.fromLeftIn<r+s.widthIn+Dt&&d.fromLeftIn+d.widthIn+Dt>r),l=Qs(n,t),c=l&&r<l[0][1]&&r+s.widthIn>l[1][0];!a&&!c&&(s.fromLeftIn=r)}return s.added=!0,n.walls[t].openings.push(s),Je}const Xi=(n,t)=>n.walls[t].openings.filter(e=>e.kind==="window").sort((e,i)=>e.fromLeftIn-i.fromLeftIn);function Xd(n,t,e){const i=n.walls[t],s=i.frameLengthIn,o=Xi(n,t),r=Qs(n,t),a=Dt/2;if(!o.length)return Ge("There are no windows on this wall.");const l=i.openings.filter(m=>m.kind!=="window").map(m=>[m.fromLeftIn-Dt,m.fromLeftIn+m.widthIn+Dt]);if(!n.summer&&yl(n)===1&&!o.every(jn))for(const[m,_]of bl(n,t))l.push([m-a,_+a]);r&&l.push([r[0][1]-Dt,r[1][0]+Dt]),l.sort((m,_)=>m[0]-_[0]);const c=[];let d=Dt;for(const[m,_]of l)m-d>1&&c.push([d,m]),d=Math.max(d,_);s-Dt-d>1&&c.push([d,s-Dt]);const h=m=>m.reduce((_,g)=>_+g.widthIn,0)+(m.length-1)*Dt,u=(m,_,g)=>{const p=[],M=g?[...m].reverse():m,w=g?[..._].reverse():_;let v=0;for(const[R,E]of w){let A=g?E:R;for(;v<M.length&&(g?A-M[v].widthIn>=R-.01:A+M[v].widthIn<=E+.01);)p.push(g?A-M[v].widthIn:A),A+=(g?-1:1)*(M[v].widthIn+Dt),v++}return v<M.length?null:g?p.reverse():p};let f=null;if(e!=="middle")f=u(o,c,e==="right");else{const m=s/2,_=h(o),g=c.find(([M,w])=>M<=m-_/2+.01&&w>=m+_/2-.01),p=l.find(([M,w])=>M<m&&w>m);if(g)f=u(o,[[m-_/2,m+_/2]],!1);else if(p){const M=c.filter(v=>v[1]<=p[0]+.01),w=c.filter(v=>v[0]>=p[1]-.01);for(const v of[Math.ceil(o.length/2),Math.floor(o.length/2),...o.map((R,E)=>E),o.length]){const R=v?u(o.slice(0,v),M,!0):[],E=v<o.length?u(o.slice(v),w,!1):[];if(R&&E){f=[...R,...E];break}}}if(!f){const M=c.filter(([w,v])=>v-w>=_-.01).map(([w,v])=>Math.min(Math.max(m-_/2,w),v-_)).sort((w,v)=>Math.abs(w+_/2-m)-Math.abs(v+_/2-m));f=M.length?u(o,[[M[0],M[0]+_+.01]],!1):u(o,c,!1)}}return f?(o.every((m,_)=>Math.abs(m.fromLeftIn-f[_])<.02)||o.forEach((m,_)=>{m.fromLeftIn=ln(f[_])}),Je):Ge("They won't all fit there. Take one off first.")}const Bm=n=>ie.reduce((t,e)=>t+Xi(n,e).reduce((i,s)=>i+(jn(s)?s.panes??1:1),0),0),zm=n=>ie.reduce((t,e)=>t+Xi(n,e).filter(i=>i.opening).length,0),qd=n=>[...ie].sort((t,e)=>Xi(n,e).length-Xi(n,t).length);function Hm(n){const t=qd(n);if(Qr(n)&&!n.summer&&!n.potting){for(const i of t)for(const s of Xi(n,i))if(Vd(n,i,n.walls[i].openings.indexOf(s),(s.panes??1)+1).ok)return Je}const e=Wd(n).find(i=>i.kind==="window").key;for(const i of t)if(zf(n,i,e).ok)return Je;return Ge("There's no room left for another window.")}function $m(n){const t=qd(n)[0],e=Xi(n,t).pop();if(!e)return Ge("There are no windows to take off.");const i=n.walls[t].openings.indexOf(e);return jn(e)&&Qr(n)&&(e.panes??1)>1?Vd(n,t,i,(e.panes??1)-1):Ff(n,t,i)}function Hf(n,t,e,i){const s=n.walls[t].openings[e];if(!!s.opening===i)return Je;if(i||Qr(n)||n.summer||n.studio||!jn(s))return Of(n,t,e);const o=s.fromLeftIn+s.widthIn/2;return delete s.panes,Object.assign(s,{type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:ln(o-8.76),opening:!1}),Je}function Gm(n,t){let e=t>0?"They all open already.":"None of them open.";for(const i of qd(n))for(const s of t>0?Xi(n,i):Xi(n,i).reverse()){if(!!s.opening==t>0)continue;const o=Hf(n,i,n.walls[i].openings.indexOf(s),t>0);if(o.ok)return o;e=o.why}return Ge(e)}function Vm(n,t){for(const e of ie){const i=n.walls[e].openings.findIndex(h=>h.kind==="door");if(i<0)continue;const s=n.walls[e].openings[i],o=n.walls[e].frameLengthIn,[r,a]=Sl(n,e,i),l=s.fromLeftIn+s.widthIn/2;if(a-r<t.widthIn-.01)return Ge(`That door needs ${Math.round(t.widthIn)}in and there's only ${Math.floor(a-r)}in here. Move or take off a window first.`);const c=o-s.fromLeftIn-s.widthIn<3,d=c?o-Dt-t.widthIn:s.fromLeftIn<3?Dt:l-t.widthIn/2;return Object.assign(s,t,{fromLeftIn:ln(Math.min(Math.max(d,r),a-t.widthIn))}),Je}return Ge("There's no door to change.")}function Yd(n){const t=[];for(const e of ie){const i=Qs(n,e);for(const s of n.walls[e].openings)i&&s.fromLeftIn<i[0][1]&&s.fromLeftIn+s.widthIn>i[1][0]&&t.push(`${e}: the ${s.label??s.kind} crosses the join in the middle of the wall.`),jn(s)&&(s.panes??1)>Wo(n,e,s)&&t.push(`${e}: a ${s.panes}-pane window is too wide for this part of the wall; ${Wo(n,e,s)} panes is the most.`)}if(!n.summer)for(const e of ie)for(const i of n.walls[e].openings)i.kind==="window"&&!jn(i)&&yl(n)===1&&bl(n,e).some(s=>i.fromLeftIn<s[1]&&i.fromLeftIn+i.widthIn>s[0])&&t.push(`${e}: ${i.label??"window"} sits where the truss goes. Move it to one side.`);return t}function Nh(n){return nn(n)?"Garden room changes are priced by the office once you've saved them.":Fd(n)?"Summer house changes are priced by the office once you've saved them.":null}function Wm(n){const t=n.type??"";return/sd_dbl/.test(t)?Bi.superDutyDoubleDoor:/sd/.test(t)?Bi.superDutyDoor:/dbl/.test(t)?Bi.doubleDoor:/std30|stable/.test(t)?Bi.door+35:Bi.door}function Xm(n){return jn(n)?Cm[n.panes??1]+(n.opening?Bi.opening:0):Bi.shiplapWindow+(n.opening?Bi.opening:0)}const Ba=n=>n.kind==="door"?Wm(n):Xm(n),ur={summerWindow:79,summerSingle:242,summerDouble:305,potting:90,pottingOpen:120};function $f(n,t,e=!0){return n.summer?t.kind==="door"?t.widthIn<36?ur.summerSingle:ur.summerDouble:ur.summerWindow+(t.opening&&e?Bi.opening:0):/^w_pot/.test(t.type??"")?t.opening?ur.pottingOpen:ur.potting:Ba(t)}function qm(n,t,e){const i=u=>ie.flatMap(f=>u.walls[f].openings),s=i(n),o=i(t),r=u=>s.find(f=>f.id===u.id),a=u=>$f(t,u,e),l=s.filter(u=>!o.some(f=>f.id===u.id)).sort((u,f)=>a(f)-a(u)),c=[],d=(u,f)=>{if(f<=0)return;const m=c.find(_=>_.label===u&&_.price/_.n===f);m?(m.n++,m.price+=f):c.push({label:u,price:f,n:1})},h=u=>`${u.label??u.kind}${u.opening&&!/opening/i.test(u.label??"")?", opening":""}`;for(const u of[...o].sort((f,m)=>a(m)-a(f))){let f=r(u);if(!f){const m=l.findIndex(_=>_.kind===u.kind);m>=0&&(f=l.splice(m,1)[0])}d(f?`${h(u)} instead of ${h(f).toLowerCase()}`:`Extra ${h(u).toLowerCase()}`,a(u)-(f?a(f):0))}return c.map(u=>({label:u.n>1?`${u.label}, ${u.n} of them`:u.label,price:u.price}))}function jd(n,t,e){var o,r;const i=[];let s=0;if(e){const a=qm(n,t,e.openers);return{total:a.reduce((l,c)=>l+c.price,0),lines:i,priced:a}}if(nn(t)||Fd(t)){const a=((o=t.summer)==null?void 0:o.verandahFt)??0;a!==(((r=n.summer)==null?void 0:r.verandahFt)??0)&&i.push(a?`${a}ft verandah, priced by the office`:"No verandah"),Uo(t)!==Uo(n)&&i.push(`Fascias: ${Uo(t).toLowerCase()}`),No(t)!==No(n)&&i.push(`UPVC: ${No(t).toLowerCase()} outside`);for(const l of ie){const c=n.walls[l].openings;for(const d of t.walls[l].openings)c.some(h=>h.id===d.id)||i.push(`${l}: added ${d.label??d.kind}, priced by the office`);if(t.summer)for(const d of t.walls[l].openings){const h=c.find(u=>u.id===d.id);h&&!!d.opening!=!!h.opening&&d.opening&&i.push(`${l}: window made to open, priced by the office`)}}return{total:0,lines:i}}for(const a of ie){const l=n.walls[a].openings;for(const c of t.walls[a].openings){const d=c.id,h=d!==void 0?l.find(f=>f.id===d):void 0,u=h?Math.max(0,Ba(c)-Ba(h)):Ba(c);u>0&&(s+=u,i.push(`${a}: ${h?"changed":"added"} ${c.label??c.kind}, £${u}`))}}return{total:s,lines:i}}function Gf(n){let t=0;for(const e of ie)for(const i of n.walls[e].openings)i.id??(i.id=`o${t++}`);return n}function Vf(n){const t=Kn(n);for(const e of ie)for(const i of t.walls[e].openings)delete i.id,delete i.added;return t}const Oh=(n,t=1)=>t<=0?[]:Array.from({length:t},(e,i)=>-n/2+n*(i+1)/(t+1)),Be=1.5;function Ym(n,t){const e=JSON.parse(JSON.stringify(n)),i=[],{isPent:s}=t;if(s&&e.walls.front)for(const o of e.walls.front.openings.filter(r=>r.kind==="door")){const r=e.walls.front.frameLengthIn,a=r-o.fromLeftIn-o.widthIn;a>2&&a<12&&(o.fromLeftIn=r-Be-o.widthIn,i.push("front: door moved hard right"))}if(s&&Math.floor(t.lengthFeet)===6&&e.walls.front){const o=e.walls.front,r=o.openings.filter(a=>a.kind==="window");r.length>1&&(o.openings=o.openings.filter(a=>a.kind!=="window"||a===r[0]),i.push("front: 6ft pent front, one window"))}for(const[o,r]of Object.entries(e.walls)){const a=r.frameLengthIn,l=r.openings;if(a>142||!l.length)continue;const c=l.find(m=>m.kind==="door");if(c){const _=(s?["front","back"]:["left","right"]).includes(o)&&Number(t.truss)===1?Oh(a,Number(t.truss)).map(w=>[w+a/2-Be,w+a/2+Be]):[],g=l.filter(w=>w.kind==="window"&&w.fromLeftIn<c.fromLeftIn).sort((w,v)=>w.fromLeftIn-v.fromLeftIn);let p=Be,M=!1;for(const w of g){for(const[v,R]of _)p-Be/2<R-.05&&p+w.widthIn+Be/2>v+.05&&(p=R+Be/2);Math.abs(w.fromLeftIn-p)>.05&&(M=!0),w.fromLeftIn=p,p+=w.widthIn+Be}M&&i.push(`${o}: windows hard left`);continue}const d=[...l].sort((m,_)=>m.fromLeftIn-_.fromLeftIn);if(!d.every((m,_)=>!_||m.fromLeftIn-(d[_-1].fromLeftIn+d[_-1].widthIn)<=3.1))continue;const h=d[0].fromLeftIn,u=d[d.length-1].fromLeftIn+d[d.length-1].widthIn-h,f=[Be,(a-u)/2,a-Be-u].sort((m,_)=>Math.abs(m-h)-Math.abs(_-h))[0];if(Math.abs(f-h)>.05){for(const m of d)m.fromLeftIn+=f-h;i.push(`${o}: windows ${f===Be?"hard left":Math.abs(f-(a-Be-u))<.01?"hard right":"centred"}`)}}if(Number(t.truss)===1)for(const o of s?["front","back"]:["left","right"]){const r=e.walls[o];if(!r)continue;const a=r.frameLengthIn;if(a>142)continue;const l=Oh(a,Number(t.truss)).flatMap(h=>[h+a/2-Be,h+a/2+Be]),c=[...r.openings].sort((h,u)=>h.fromLeftIn-u.fromLeftIn),d=[];for(const h of c){const u=d[d.length-1],f=u==null?void 0:u[u.length-1];h.kind==="window"&&(f==null?void 0:f.kind)==="window"&&h.fromLeftIn-(f.fromLeftIn+f.widthIn)<=3.1?u.push(h):d.push([h])}for(const h of d){if(h[0].kind!=="window")continue;const u=h[0].fromLeftIn,f=h[h.length-1].fromLeftIn+h[h.length-1].widthIn;if(!l.some(p=>p>u-Be/2-4&&p<f+Be/2+4&&Math.abs(p-(u-Be/2))>.05&&Math.abs(p-(f+Be/2))>.05))continue;const _=l.flatMap(p=>[p-Be/2-f,p+Be/2-u]).filter(p=>{const M=u+p,w=f+p;return M>=Be&&w<=a-Be&&!l.some(v=>v>M&&v<w)&&!c.some(v=>!h.includes(v)&&v.fromLeftIn<w+Be&&v.fromLeftIn+v.widthIn>M-Be)});if(!_.length){i.push(`${o}: windows clash with the truss and cannot move clear, check`);continue}const g=_.sort((p,M)=>Math.abs(p)-Math.abs(M))[0];for(const p of h)p.fromLeftIn+=g;i.push(`${o}: windows moved ${Math.abs(g).toFixed(1)}in so the truss upright is their side`)}}return{record:e,notes:i}}const Fh=[[4,3,44,35,1],[4,4,44,47,1],[5,5,56,59,2],[6,4,68,47,2],[7,5,80,59,3],[6,6,68,70,2],[8,5,91,59,4],[8,6,91,70,4],[7,7,80,82,3],[9,7,103,82,4],[10,6,116,70,4],[8,8,91,94,4],[10,8,116,94,4],[12,8,139,94,6],[12,5,139,59,4],[14,8,163,94,6],[7,9,80,106,3],[12,6,139,70,6],[10,10,116,118,4],[12,10,139,118,6]].map(([n,t,e,i,s])=>({lengthFeet:n,widthFeet:t,lengthIn:e,widthIn:i,windows:s})),En=17.52,jm=25.98,Tn=n=>Math.round(n*100)/100;function kh(n){const t=/^\s*(\d+(?:\.\d+)?)\s*mm/i.exec(n),e=/^\s*(\d+(?:\.\d+)?)\s*m(?![a-z])/i.exec(n);if(t)return Math.round(Number(t[1])/304.8*100)/100;if(e)return Math.round(Number(e[1])/.3048*100)/100;const i=/^\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|'(?!'))?\s*,?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|\u2033|$))?/i.exec(n);return i?Number(i[1])+(i[2]?Number(i[2])/12:0):null}const Km={3:1,4:1,5:2,6:2,7:3,8:4,9:4,10:4,11:4,12:6,13:6};function Wf(n){const t=Math.floor(n+.01);return t>=14?2*Wf(Math.min(13,Math.floor(t/2))):Km[Math.max(3,t)]??1}const Bh=40;function Ac(n){var o;const[t,e]=(n||"").replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').split(/\s*[x\u00d7]\s*/i);if(!t||!e)return null;const i=kh(t),s=kh(e);return!i||!s||i<2||s<2||i>Bh||s>Bh?null:Fh.find(r=>r.lengthFeet===i&&r.widthFeet===s)??{lengthFeet:i,widthFeet:s,lengthIn:Hd(i),widthIn:$d(s),windows:((o=Fh.find(r=>r.lengthFeet===i))==null?void 0:o.windows)??Wf(i)}}function Zm(n,t,e,i,s,o,r=!1){const a=(n-3)/2,l=t/2,c=[],d=(m,_)=>({kind:"window",type:`joinery_window_${m}_pane`,label:`${m}-pane window`,widthIn:Tn(xn[m]),heightIn:25.98,fromLeftIn:Tn(_),panes:m,opening:!1,hinges:"R"}),h=m=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:En,heightIn:23.5,fromLeftIn:Tn(m),opening:!1,hinges:"R"}),u=m=>m*En+(m-1)*Dt,f=m=>Math.max(0,Math.floor((m+Dt)/(En+Dt)));return[0,n-a].forEach((m,_)=>{const g=m+a/2,p=o&&_===1,M=p?m+a-Dt-o.widthIn-Dt:m+a-Dt,w=m+Dt;if(i){const R=Math.floor(l+.01);let E=r?[p?1:3]:p?R<=4?[]:R<=6?[1]:R===7?[2]:R<=9?[3]:R<=11?[4]:[3,1]:R<=4?[1]:R<=6?[2]:R===7?[3]:R<=11?[4]:[3,3];const A=y=>y.reduce((x,T)=>x+xn[T],0)+(y.length-1)*Dt;for(;E.length&&A(E)>M-w+.01;)E=E[0]>1?[E[0]-1,...E.slice(1)]:E.slice(1);if(!E.length)return;if(E.length===2&&!p){const y=xn[E[0]];c.push(d(E[0],g-2.25-y),d(E[1],g+2.25));return}let I=o?w:r?_?w:M-A(E):g-A(E)/2;for(const y of E)c.push(d(y,I)),I+=xn[y]+Dt;return}const v=Math.min(o?Math.ceil(e/2):Math.round(e/2),f(M-w));if(v)if(o){let R=w,E=v;const A=g-1.5,I=g+1.5;for(;E&&R+En<=M+.01;){if(s&&R+En+Dt/2>A+.05&&R<I){R=I+Dt/2;continue}c.push(h(R)),R+=En+Dt,E--}}else if(s&&v%2===0)for(let R=0;R<v/2;R++)c.push(h(g-2.25-u(v/2)+R*(En+Dt)),h(g+2.25+R*(En+Dt)));else for(let R=0;R<v;R++)c.push(h((s?g-u(v)/2:_?m+.75:m+a-.75-u(v))+R*(En+Dt)))}),c.sort((m,_)=>m.fromLeftIn-_.fromLeftIn)}function Jm(n,t,e,i){const s=t>142?[[e,(t-3)/2],[t-(t-3)/2,i]]:[[e,i]],o=[];let r=n;return s.forEach(([a,l],c)=>{const d=l-a<88-2*Dt?3:4;let h=Math.min(d,c===s.length-1?r:Math.ceil(r/(s.length-c)));for(;h>0&&xn[h]>l-a-2*Dt;)h--;if(h<1)return;r-=h;const u=xn[h];o.push({kind:"window",type:`joinery_window_${h}_pane`,label:`${h}-pane window`,widthIn:Tn(u),heightIn:25.98,fromLeftIn:Tn(a+(l-a-u)/2),panes:h,opening:!1,hinges:"R"})}),o}function Kd(n){var M,w,v;let t=Ac(n.size);if(!t)return null;const e=/pent/i.test(n.roof);!e&&t.widthFeet>14&&t.widthFeet>t.lengthFeet&&(t=Ac(`${t.widthFeet} x ${t.lengthFeet}`));const i=/heavy|super|loglap/i.test(n.cladding);t.lengthFeet*t.widthFeet>59;const s=t.lengthIn,o=t.widthIn,r={front:{frameLengthIn:e?s:o,openings:[]},back:{frameLengthIn:e?s:o,openings:[]},left:{frameLengthIn:e?o:s,openings:[]},right:{frameLengthIn:e?o:s,openings:[]}},a=((M=n.door)==null?void 0:M.widthIn)??jm,l={kind:"door",type:((w=n.door)==null?void 0:w.type)??"d_std",label:((v=n.door)==null?void 0:v.label)??"Standard Shed Door",widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"};t.lengthFeet*t.widthFeet,Math.max(t.lengthFeet,t.widthFeet),Math.min(t.lengthFeet,t.widthFeet);const c=/super|22mm/i.test(n.cladding)&&t.lengthFeet>10&&s<=142,d=s>142||c,h=Pf(t.lengthFeet,t.widthFeet,d),u=d?h*2:h,f=R=>{if(R<=142)return u!==1?[]:[[R/2-1.5,R/2+1.5]];const E=(R-3)/2;return[[E-.75,R-E+.75]].sort((I,y)=>I[0]-y[0])},m=(R,E)=>Array.from({length:R},(A,I)=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:En,heightIn:23.5,fromLeftIn:Tn(E+I*(En+Dt)),opening:!1,hinges:"R"})),_=(R,E)=>Math.max(0,Math.floor((E-R+Dt)/(En+Dt)));if(d){l.fromLeftIn=Tn(e?s-Dt-a:(o-a)/2);const R=Zm(s,t.lengthFeet,t.windows,i,h,e?l:null,c);e?r.front.openings=[...R,l]:(r.front.openings=[l],r.right.openings=R)}else if(e){l.fromLeftIn=Tn(s-Dt-a);const R=l.fromLeftIn-Dt;let E=t.lengthFeet===6?1:t.lengthFeet===12&&!i?u>=2?4:5:t.lengthFeet===10&&!i?3:t.windows,A=[];if(i){const I=Math.floor(t.lengthFeet+.01),y=I<=4?[]:I<=6?[1]:I===7?[2]:I<=9?[3]:I<=11?[4]:[3,1],x=(U,N)=>({kind:"window",type:`joinery_window_${U}_pane`,label:`${U}-pane window`,widthIn:Tn(xn[U]),heightIn:25.98,fromLeftIn:Tn(N),panes:U,opening:!1,hinges:"R"}),T=(U,N)=>{for(;U>0&&xn[U]>N+.01;)U--;return U};if(u===1&&y.length){const U=s/2,N=T(y[0],Math.min(U-2.25,R)-Dt),k=y[0]-N>1||y.length>1?T(1,R-(U+2.25)):0;N&&A.push(x(N,Dt)),k&&A.push(x(1,U+2.25))}else{let U=Dt;for(const N of y){const k=T(N,R-U);k&&(A.push(x(k,U)),U+=xn[k]+Dt)}}r.front.openings=[...A,l]}else{const I=f(s);let y=Dt;for(const[x,T]of[...I,[R+Dt,R+Dt]]){const U=Math.min(E,_(y,x-Dt/2));if(A.push(...m(U,y)),E-=U,y=T+Dt/2,!E)break}}for(const I of A)I.kind==="window"&&!i&&(I.fromLeftIn=Tn(I.fromLeftIn));r.front.openings=[...A,l]}else if(l.fromLeftIn=Tn((o-a)/2),r.front.openings=[l],i&&t.lengthFeet===12&&s<=142){const R=xn[3],E=s/2,A=E-1.5,I=E+1.5,y=x=>({kind:"window",type:"joinery_window_3_pane",label:"3-pane window",widthIn:Tn(R),heightIn:25.98,fromLeftIn:Tn(x),panes:3,opening:!1,hinges:"R"});r.right.openings=[y(A-.75-R),y(I+.75)]}else if(i)r.right.openings=Jm(t.windows,s,Dt,s-Dt);else{const R=f(s);if(R.length){const E=[0,...R.flatMap(([T,U])=>[T,U]),s],A=[];for(let T=0;T<E.length;T+=2)A.push([E[T]+(T?.75:Dt),E[T+1]-(T+1<E.length-1?.75:Dt)]);let I=t.windows;const y=A.map(()=>0);for(;I>0;){let T=-1;if(A.forEach(([U,N],k)=>{y[k]<_(U,N)&&(T<0||y[k]<y[T])&&(T=k)}),T<0)break;y[T]++,I--}const x=[];A.forEach(([T,U],N)=>{const k=y[N];if(!k)return;const L=k*En+(k-1)*Dt,B=N===0?U-L:T;x.push(...m(k,B))}),r.right.openings=x}else{const E=Math.min(t.windows,_(Dt,s-Dt)),A=E*En+(E-1)*Dt;r.right.openings=m(E,(s-A)/2)}}const g=/weather|feather|sawn/i.test(n.cladding)&&t.widthFeet<10?-204:/super|22mm/i.test(n.cladding)?101:0,p={roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880+g,ridgeMm:2184+g,walls:r};return d||e&&i?p:Ym(p,{isPent:e,lengthFeet:t.lengthFeet,truss:u}).record}const Qm="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/customer-order",zh="sb_publishable_vccWIAc5BR2Mj79krrqFYQ_ydAMi5-y",Hh="https://crm.insheds.uk",Rc="01858 575618";function tg(n){const t=/(?:^#|&)order=([0-9a-f]{64})(?:&|$)/.exec(n);return t?t[1]:null}async function so(n){const t=await fetch(Qm,{method:"POST",headers:{"Content-Type":"application/json",apikey:zh,Authorization:`Bearer ${zh}`},body:JSON.stringify(n)});let e=null;try{e=await t.json()}catch{}if(!t.ok)throw new Error((e==null?void 0:e.message)||`Something went wrong. Please call us on ${Rc}.`);return e}const Gn=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),oo=n=>`£${(Math.round(n*100)/100).toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})}`,eg=n=>n?new Date(n+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):"",ng={view:"Have a look at your building and add any extras. Nothing to pay now: we'll email you a week before we build it to confirm and pay the balance.",confirm:"Please check your building and confirm it. Once confirmed, you can pay the balance.",pay:"Thanks for confirming. You can now pay the balance.",locked:"Your order is confirmed and paid. To change anything, please call us."};async function ig(n,t,e){let i=null,s=!1,o="",r=!1;const a=c=>{if(r=!1,!c&&(i!=null&&i.standard)){const d=Kd(i.standard);if(d){e.show(d,!1);return}}e.show(c,!!(i!=null&&i.canEditDesign)&&!!c)};e.onChange(()=>{i!=null&&i.canEditDesign&&!r&&(r=!0,l())});const l=()=>{if(!i)return;const c=i,d=c.addons.filter(h=>h.price!=null);t.innerHTML=`
      <div class="head">Hello ${Gn(c.firstName)}</div>
      <div class="sub">Your ${Gn(c.building)} · order ${Gn(c.reference)}</div>
      <p class="note">${Gn(ng[c.stage])}</p>
      ${o?`<div class="msg">${Gn(o)}</div>`:""}
      <div class="wall"><b>Your order</b>
        <table class="ord">${c.lines.map(h=>`<tr><td>${Gn(h.description)}</td><td>${oo(h.total)}</td></tr>`).join("")}
          <tr class="tot"><td>Total</td><td>${oo(c.total)}</td></tr>
          <tr><td>Paid</td><td>${oo(c.paid)}</td></tr>
          <tr class="tot"><td>Balance</td><td>${oo(c.balance)}</td></tr></table>
        ${c.balanceDue&&c.balance>0?`<div class="note">Balance due by ${Gn(eg(c.balanceDue))}.</div>`:""}
      </div>
      ${d.length?`<div class="wall"><b>Extras you can add</b>
        ${c.addonsLine?`<div class="note">${Gn(c.addonsLine)}</div>`:""}
        ${d.map(h=>`<div class="addon"><div><b>${Gn(h.label)}</b> · ${oo(h.price)}<div class="note">${Gn(h.pitch)}</div></div>
          ${h.available&&c.addonsOpen?`<button class="b go" data-add="${Gn(h.code)}" ${s?"disabled":""}>Add</button>`:`<span class="note">${h.blocked==="already_added"?"On your order":"Not available"}</span>`}</div>`).join("")}
        <div class="note">Extras go on your bill; you pay for them with the balance.</div></div>`:""}
      ${!c.design&&c.standard?`<p class="note">The 3D shows the standard layout for your size. If yours is different, we have it on your order; call us if you'd like to change it.</p>`:""}
      ${c.canEditDesign&&c.design?`<div class="wall"><b>Change your doors and windows</b>
        <div class="note">Move, add or change them in the list below. Moving is free; anything extra is added to your bill when you save.</div>
        ${r?`<div class="msg">You have changes that aren't saved yet.</div><button class="big" data-act="save" ${s?"disabled":""}>Save my changes</button><button class="b" data-act="undo" ${s?"disabled":""}>Undo my changes</button>`:""}</div>`:""}
      ${c.canConfirm?`<button class="big" data-act="confirm" ${r?'disabled title="Save or undo your changes first"':""} ${s?"disabled":""}>Confirm my building</button>`:""}
      ${c.canPay?`<button class="big" data-act="pay" ${s?"disabled":""}>Pay ${oo(c.balance)} now</button>`:""}
      <p class="note">Questions? Call us on ${Rc}.</p>`};if(t.addEventListener("click",async c=>{const d=c.target,h=d.dataset.add,u=d.dataset.act;if(!(!h&&!u||s)){s=!0,o="",l();try{if(h)i=(await so({action:"add-extra",token:n,code:h})).order,o="Added to your order.";else if(u==="save")try{i=(await so({action:"save_design",token:n,baseVersion:i.designVersion,record:e.working()})).order,o="Your changes are saved.",a(i.design)}catch(f){const m=f.message;throw/stale|changed since|reload/i.test(m)&&(i=await so({action:"load",token:n}),a(i.design)),f}else if(u==="undo")a(i.design),o="";else if(u==="confirm"){const f=await so({action:"confirm",token:n});i=f.order,o="Thank you, your building is confirmed.",a(i.design),f.payPath&&location.assign(Hh+f.payPath)}else if(u==="pay"){const f=await so({action:"pay",token:n});f.payPath&&location.assign(Hh+f.payPath)}}catch(f){o=f.message}s=!1,l()}}),!/^[0-9a-f]{64}$/.test(n)){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">Please check you copied the whole link from your email, or call us on ${Rc}.</p>`,a(null);return}t.innerHTML='<p class="note">Loading your order…</p>';try{i=await so({action:"load",token:n}),l(),a(i.design)}catch(c){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">${Gn(c.message)}</p>`,a(null)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zd="170",Oo={ROTATE:0,DOLLY:1,PAN:2},Eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sg=0,$h=1,og=2,Xf=1,qf=2,Oi=3,qi=0,Pn=1,Cn=2,gs=0,Fo=1,Gh=2,Vh=3,Wh=4,rg=5,Us=100,ag=101,lg=102,cg=103,dg=104,hg=200,ug=201,fg=202,pg=203,Cc=204,Ic=205,mg=206,gg=207,_g=208,vg=209,xg=210,wg=211,Mg=212,yg=213,bg=214,Lc=0,Pc=1,Dc=2,Xo=3,Uc=4,Nc=5,Oc=6,Fc=7,Yf=0,Sg=1,Eg=2,_s=0,Tg=1,Ag=2,Rg=3,jf=4,Cg=5,Ig=6,Lg=7,Kf=300,qo=301,Yo=302,kc=303,Bc=304,El=306,qn=1e3,ks=1001,zc=1002,zn=1003,Pg=1004,oa=1005,_i=1006,kl=1007,Bs=1008,Yi=1009,Zf=1010,Jf=1011,Fr=1012,Jd=1013,Ws=1014,vi=1015,ta=1016,Qd=1017,th=1018,jo=1020,Qf=35902,tp=1021,ep=1022,ai=1023,np=1024,ip=1025,ko=1026,Ko=1027,eh=1028,nh=1029,sp=1030,ih=1031,sh=1033,za=33776,Ha=33777,$a=33778,Ga=33779,Hc=35840,$c=35841,Gc=35842,Vc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,jc=37809,Kc=37810,Zc=37811,Jc=37812,Qc=37813,td=37814,ed=37815,nd=37816,id=37817,sd=37818,od=37819,rd=37820,ad=37821,Va=36492,ld=36494,cd=36495,op=36283,dd=36284,hd=36285,ud=36286,Dg=3200,Ug=3201,rp=0,Ng=1,ps="",Xe="srgb",or="srgb-linear",Tl="linear",Ie="srgb",ro=7680,Xh=519,Og=512,Fg=513,kg=514,ap=515,Bg=516,zg=517,Hg=518,$g=519,qh=35044,Yh="300 es",zi=2e3,tl=2001;class to{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wa=Math.PI/180,fd=180/Math.PI;function rr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function dn(n,t,e){return Math.max(t,Math.min(e,n))}function Gg(n,t){return(n%t+t)%t}function Bl(n,t,e){return(1-e)*n+e*t}function fr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vg={DEG2RAD:Wa};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,i,s,o,r,a,l,c){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],M=s[1],w=s[4],v=s[7],R=s[2],E=s[5],A=s[8];return o[0]=r*_+a*M+l*R,o[3]=r*g+a*w+l*E,o[6]=r*p+a*v+l*A,o[1]=c*_+d*M+h*R,o[4]=c*g+d*w+h*E,o[7]=c*p+d*v+h*A,o[2]=u*_+f*M+m*R,o[5]=u*g+f*w+m*E,o[8]=u*p+f*v+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,f=c*o-r*l,m=e*h+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-d*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(d*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zl=new ae;function lp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wg(){const n=el("canvas");return n.style.display="block",n}const jh={};function Tr(n){n in jh||(jh[n]=!0,console.warn(n))}function Xg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function qg(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yg(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Me={enabled:!0,workingColorSpace:or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Gi(n.r),n.g=Gi(n.g),n.b=Gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=Bo(n.r),n.g=Bo(n.g),n.b=Bo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?Tl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Kh=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Jh=[.3127,.329],Qh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[or]:{primaries:Kh,whitePoint:Jh,transfer:Tl,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Kh,whitePoint:Jh,transfer:Ie,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});let ao;class jg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ao===void 0&&(ao=el("canvas")),ao.width=t.width,ao.height=t.height;const i=ao.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ao}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=el("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Gi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kg=0;class cp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Hl(s[r].image)):o.push(Hl(s[r]))}else o=Hl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zg=0;class pn extends to{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,i=ks,s=ks,o=_i,r=Bs,a=ai,l=Yi,c=pn.DEFAULT_ANISOTROPY,d=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=rr(),this.name="",this.source=new cp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case ks:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case ks:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Kf;pn.DEFAULT_ANISOTROPY=1;class Ye{constructor(t=0,e=0,i=0,s=1){Ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,v=(f+1)/2,R=(p+1)/2,E=(d+u)/4,A=(h+_)/4,I=(m+g)/4;return w>v&&w>R?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=E/i,o=A/i):v>R?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=E/s,o=I/s):R<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(R),i=A/o,s=I/o),this.set(i,s,o,e),this}let M=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-_)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jg extends to{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new cp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xs extends Jg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class dp extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qg extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const u=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==u||c!==f||d!==m){let g=1-a;const p=l*u+c*f+d*m+h*_,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const R=Math.sqrt(w),E=Math.atan2(R,p*M);g=Math.sin(g*E)/R,a=Math.sin(a*E)/R}const v=a*M;if(l=l*g+u*v,c=c*g+f*v,d=d*g+m*v,h=h*g+_*v,g===1-a){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+d*h+l*f-c*u,t[e+1]=l*m+d*u+c*h-a*f,t[e+2]=c*m+d*f+a*u-l*h,t[e+3]=d*m-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"YZX":this._x=u*d*h+c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h-u*f*m;break;case"XZY":this._x=u*d*h-c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $l=new O,eu=new qs;class Ss{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Jn):Jn.fromBufferAttribute(o,r),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),aa.subVectors(this.max,pr),lo.subVectors(t.a,pr),co.subVectors(t.b,pr),ho.subVectors(t.c,pr),Qi.subVectors(co,lo),ts.subVectors(ho,co),Es.subVectors(lo,ho);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Es.z,Es.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Es.z,0,-Es.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Es.y,Es.x,0];return!Gl(e,lo,co,ho,aa)||(e=[1,0,0,0,1,0,0,0,1],!Gl(e,lo,co,ho,aa))?!1:(la.crossVectors(Qi,ts),e=[la.x,la.y,la.z],Gl(e,lo,co,ho,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ii=[new O,new O,new O,new O,new O,new O,new O,new O],Jn=new O,ra=new Ss,lo=new O,co=new O,ho=new O,Qi=new O,ts=new O,Es=new O,pr=new O,aa=new O,la=new O,Ts=new O;function Gl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ts.fromArray(n,o);const a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),d=i.dot(Ts);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const t0=new Ss,mr=new O,Vl=new O;class ea{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):t0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Vl)),this.expandByPoint(mr.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Li=new O,Wl=new O,ca=new O,es=new O,Xl=new O,da=new O,ql=new O;class oh{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wl.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),es.copy(this.origin).sub(Wl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ca),a=es.dot(this.direction),l=-es.dot(ca),c=es.lengthSq(),d=Math.abs(1-r*r);let h,u,f,m;if(d>0)if(h=r*l-a,u=r*a-l,m=o*d,h>=0)if(u>=-m)if(u<=m){const _=1/d;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wl).addScaledVector(ca,u),f}intersectSphere(t,e){Li.subVectors(t.center,this.origin);const i=Li.dot(this.direction),s=Li.dot(Li)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,s,o){Xl.subVectors(e,t),da.subVectors(i,t),ql.crossVectors(Xl,da);let r=this.direction.dot(ql),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;es.subVectors(this.origin,t);const l=a*this.direction.dot(da.crossVectors(es,da));if(l<0)return null;const c=a*this.direction.dot(Xl.cross(es));if(c<0||l+c>r)return null;const d=-a*es.dot(ql);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,o,r,a,l,c,d,h,u,f,m,_,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,f,m,_,g)}set(t,e,i,s,o,r,a,l,c,d,h,u,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),o=1/uo.setFromMatrixColumn(t,1).length(),r=1/uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,m=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,m=c*d,_=c*h;e[0]=u+_*a,e[4]=m*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,m=c*d,_=c*h;e[0]=u-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*d,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,m=a*d,_=a*h;e[0]=l*d,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,m=a*l,_=a*c;e[0]=l*d,e[4]=_-u*h,e[8]=m*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+m,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*c,m=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e0,t,n0)}lookAt(t,e,i){const s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ns.crossVectors(i,Un),ns.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ns.crossVectors(i,Un)),ns.normalize(),ha.crossVectors(Un,ns),s[0]=ns.x,s[4]=ha.x,s[8]=Un.x,s[1]=ns.y,s[5]=ha.y,s[9]=Un.y,s[2]=ns.z,s[6]=ha.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],w=i[7],v=i[11],R=i[15],E=s[0],A=s[4],I=s[8],y=s[12],x=s[1],T=s[5],U=s[9],N=s[13],k=s[2],L=s[6],B=s[10],j=s[14],W=s[3],ct=s[7],yt=s[11],Et=s[15];return o[0]=r*E+a*x+l*k+c*W,o[4]=r*A+a*T+l*L+c*ct,o[8]=r*I+a*U+l*B+c*yt,o[12]=r*y+a*N+l*j+c*Et,o[1]=d*E+h*x+u*k+f*W,o[5]=d*A+h*T+u*L+f*ct,o[9]=d*I+h*U+u*B+f*yt,o[13]=d*y+h*N+u*j+f*Et,o[2]=m*E+_*x+g*k+p*W,o[6]=m*A+_*T+g*L+p*ct,o[10]=m*I+_*U+g*B+p*yt,o[14]=m*y+_*N+g*j+p*Et,o[3]=M*E+w*x+v*k+R*W,o[7]=M*A+w*T+v*L+R*ct,o[11]=M*I+w*U+v*B+R*yt,o[15]=M*y+w*N+v*j+R*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+o*l*h-s*c*h-o*a*u+i*c*u+s*a*f-i*l*f)+_*(+e*l*f-e*c*u+o*r*u-s*r*f+s*c*d-o*l*d)+g*(+e*c*h-e*a*f-o*r*h+i*r*f+o*a*d-i*c*d)+p*(-s*a*d-e*l*h+e*a*u+s*r*h-i*r*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=h*g*c-_*u*c+_*l*f-a*g*f-h*l*p+a*u*p,w=m*u*c-d*g*c-m*l*f+r*g*f+d*l*p-r*u*p,v=d*_*c-m*h*c+m*a*f-r*_*f-d*a*p+r*h*p,R=m*h*l-d*_*l-m*a*u+r*_*u+d*a*g-r*h*g,E=e*M+i*w+s*v+o*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=M*A,t[1]=(_*u*o-h*g*o-_*s*f+i*g*f+h*s*p-i*u*p)*A,t[2]=(a*g*o-_*l*o+_*s*c-i*g*c-a*s*p+i*l*p)*A,t[3]=(h*l*o-a*u*o-h*s*c+i*u*c+a*s*f-i*l*f)*A,t[4]=w*A,t[5]=(d*g*o-m*u*o+m*s*f-e*g*f-d*s*p+e*u*p)*A,t[6]=(m*l*o-r*g*o-m*s*c+e*g*c+r*s*p-e*l*p)*A,t[7]=(r*u*o-d*l*o+d*s*c-e*u*c-r*s*f+e*l*f)*A,t[8]=v*A,t[9]=(m*h*o-d*_*o-m*i*f+e*_*f+d*i*p-e*h*p)*A,t[10]=(r*_*o-m*a*o+m*i*c-e*_*c-r*i*p+e*a*p)*A,t[11]=(d*a*o-r*h*o-d*i*c+e*h*c+r*i*f-e*a*f)*A,t[12]=R*A,t[13]=(d*_*s-m*h*s+m*i*u-e*_*u-d*i*g+e*h*g)*A,t[14]=(m*a*s-r*_*s-m*i*l+e*_*l+r*i*g-e*a*g)*A,t[15]=(r*h*s-d*a*s+d*i*l-e*h*l-r*i*u+e*a*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,f=o*d,m=o*h,_=r*d,g=r*h,p=a*h,M=l*c,w=l*d,v=l*h,R=i.x,E=i.y,A=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+v)*R,s[2]=(m-w)*R,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+p))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(m+w)*A,s[9]=(g-M)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=uo.set(s[0],s[1],s[2]).length();const r=uo.set(s[4],s[5],s[6]).length(),a=uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);const c=1/o,d=1/r,h=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=d,Qn.elements[5]*=d,Qn.elements[6]*=d,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,e.setFromRotationMatrix(Qn),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=zi){const l=this.elements,c=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s);let f,m;if(a===zi)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===tl)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=zi){const l=this.elements,c=1/(e-t),d=1/(i-s),h=1/(r-o),u=(e+t)*c,f=(i+s)*d;let m,_;if(a===zi)m=(r+o)*h,_=-2*h;else if(a===tl)m=o*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const uo=new O,Qn=new fe,e0=new O(0,0,0),n0=new O(1,1,1),ns=new O,ha=new O,Un=new O,nu=new fe,iu=new qs;class Ai{constructor(t=0,e=0,i=0,s=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class rh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let i0=0;const su=new O,fo=new qs,Pi=new fe,ua=new O,gr=new O,s0=new O,o0=new qs,ou=new O(1,0,0),ru=new O(0,1,0),au=new O(0,0,1),lu={type:"added"},r0={type:"removed"},po={type:"childadded",child:null},Yl={type:"childremoved",child:null};class cn extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new O,e=new Ai,i=new qs,s=new O(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ae}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(gr,ua,this.up):Pi.lookAt(ua,gr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(Pi),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),po.child=t,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new O(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new O,Di=new O,jl=new O,Ui=new O,mo=new O,go=new O,cu=new O,Kl=new O,Zl=new O,Jl=new O,Ql=new Ye,tc=new Ye,ec=new Ye;class oi{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ti.subVectors(t,e),s.cross(ti);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){ti.subVectors(s,e),Di.subVectors(i,e),jl.subVectors(t,e);const r=ti.dot(ti),a=ti.dot(Di),l=ti.dot(jl),c=Di.dot(Di),d=Di.dot(jl),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,m=(r*d-a*l)*u;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ui.x),l.addScaledVector(r,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,i),ec.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ql,o.x),r.addScaledVector(tc,o.y),r.addScaledVector(ec,o.z),r}static isFrontFacing(t,e,i,s){return ti.subVectors(i,e),Di.subVectors(t,e),ti.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return oi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;mo.subVectors(s,i),go.subVectors(o,i),Kl.subVectors(t,i);const l=mo.dot(Kl),c=go.dot(Kl);if(l<=0&&c<=0)return e.copy(i);Zl.subVectors(t,s);const d=mo.dot(Zl),h=go.dot(Zl);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(mo,r);Jl.subVectors(t,o);const f=mo.dot(Jl),m=go.dot(Jl);if(m>=0&&f<=m)return e.copy(o);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(go,a);const g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return cu.subVectors(o,s),a=(h-d)/(h-d+(f-m)),e.copy(s).addScaledVector(cu,a);const p=1/(g+_+u);return r=_*p,a=u*p,e.copy(i).addScaledVector(mo,r).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},fa={h:0,s:0,l:0};function nc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class se{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=Gg(t,1),e=dn(e,0,1),i=dn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=nc(r,o,t+1/3),this.g=nc(r,o,t),this.b=nc(r,o,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const i=hp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Me.fromWorkingColorSpace(un.copy(this),t),Math.round(dn(un.r*255,0,255))*65536+Math.round(dn(un.g*255,0,255))*256+Math.round(dn(un.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(un.copy(this),e);const i=un.r,s=un.g,o=un.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Xe){Me.fromWorkingColorSpace(un.copy(this),t);const e=un.r,i=un.g,s=un.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(fa);const i=Bl(is.h,fa.h,e),s=Bl(is.s,fa.s,e),o=Bl(is.l,fa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new se;se.NAMES=hp;let a0=0;class na extends to{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=rr(),this.name="",this.blending=Fo,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fo&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ro&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ro&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ro&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nl extends na{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new O,pa=new _t;class ci{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array),o=yn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qh&&(t.usage=this.usage),t}}class up extends ci{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class fp extends ci{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ye extends ci{constructor(t,e,i){super(new Float32Array(t),e,i)}}let l0=0;const Vn=new fe,ic=new cn,_o=new O,Nn=new Ss,_r=new Ss,rn=new O;class gn extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?fp:up)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ae().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ye(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Nn.min,_r.min),Nn.expandByPoint(rn),rn.addVectors(Nn.max,_r.max),Nn.expandByPoint(rn)):(Nn.expandByPoint(_r.min),Nn.expandByPoint(_r.max))}Nn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)rn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)rn.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(t,c),rn.add(_o)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new O,l[I]=new O;const c=new O,d=new O,h=new O,u=new _t,f=new _t,m=new _t,_=new O,g=new O;function p(I,y,x){c.fromBufferAttribute(i,I),d.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),u.fromBufferAttribute(o,I),f.fromBufferAttribute(o,y),m.fromBufferAttribute(o,x),d.sub(c),h.sub(c),f.sub(u),m.sub(u);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(T),a[I].add(_),a[y].add(_),a[x].add(_),l[I].add(g),l[y].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,y=M.length;I<y;++I){const x=M[I],T=x.start,U=x.count;for(let N=T,k=T+U;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new O,v=new O,R=new O,E=new O;function A(I){R.fromBufferAttribute(s,I),E.copy(R);const y=a[I];w.copy(y),w.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(E,y);const T=v.dot(l[I])<0?-1:1;r.setXYZW(I,w.x,w.y,w.z,T)}for(let I=0,y=M.length;I<y;++I){const x=M[I],T=x.start,U=x.count;for(let N=T,k=T+U;N<k;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new O,o=new O,r=new O,a=new O,l=new O,c=new O,d=new O,h=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)u[m++]=c[f++]}return new ci(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new gn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const du=new fe,As=new oh,ma=new ea,hu=new O,ga=new O,_a=new O,va=new O,sc=new O,xa=new O,uu=new O,wa=new O;class jt extends cn{constructor(t=new gn,e=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){xa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(sc.fromBufferAttribute(h,t),r?xa.addScaledVector(sc,d):xa.addScaledVector(sc.sub(e),d))}e.add(xa)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(o),As.copy(t.ray).recast(t.near),!(ma.containsPoint(As.origin)===!1&&(As.intersectSphere(ma,hu)===null||As.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(du.copy(o).invert(),As.copy(t.ray).applyMatrix4(du),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=r[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,R=w;v<R;v+=3){const E=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=Ma(this,p,t,i,c,d,h,E,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);s=Ma(this,r,t,i,c,d,h,M,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=r[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,R=w;v<R;v+=3){const E=v,A=v+1,I=v+2;s=Ma(this,p,t,i,c,d,h,E,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,w=g+1,v=g+2;s=Ma(this,r,t,i,c,d,h,M,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function c0(n,t,e,i,s,o,r,a){let l;if(t.side===Pn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===qi,a),l===null)return null;wa.copy(a),wa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:n}}function Ma(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,ga),n.getVertexPosition(l,_a),n.getVertexPosition(c,va);const d=c0(n,t,e,i,ga,_a,va,uu);if(d){const h=new O;oi.getBarycoord(uu,ga,_a,va,h),s&&(d.uv=oi.getInterpolatedAttribute(s,a,l,c,h,new _t)),o&&(d.uv1=oi.getInterpolatedAttribute(o,a,l,c,h,new _t)),r&&(d.normal=oi.getInterpolatedAttribute(r,a,l,c,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new O,materialIndex:0};oi.getNormal(ga,_a,va,u.normal),d.face=u,d.barycoord=h}return d}class ue extends gn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(h,2));function m(_,g,p,M,w,v,R,E,A,I,y){const x=v/A,T=R/I,U=v/2,N=R/2,k=E/2,L=A+1,B=I+1;let j=0,W=0;const ct=new O;for(let yt=0;yt<B;yt++){const Et=yt*T-N;for(let kt=0;kt<L;kt++){const oe=kt*x-U;ct[_]=oe*M,ct[g]=Et*w,ct[p]=k,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[g]=0,ct[p]=E>0?1:-1,d.push(ct.x,ct.y,ct.z),h.push(kt/A),h.push(1-yt/I),j+=1}}for(let yt=0;yt<I;yt++)for(let Et=0;Et<A;Et++){const kt=u+Et+L*yt,oe=u+Et+L*(yt+1),Q=u+(Et+1)+L*(yt+1),ut=u+(Et+1)+L*yt;l.push(kt,oe,ut),l.push(oe,Q,ut),W+=6}a.addGroup(f,W,y),f+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _n(n){const t={};for(let e=0;e<n.length;e++){const i=Zo(n[e]);for(const s in i)t[s]=i[s]}return t}function d0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const h0={clone:Zo,merge:_n};var u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ms extends na{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zo(t.uniforms),this.uniformsGroups=d0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class mp extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new O,fu=new _t,pu=new _t;class Xn extends mp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fd*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fd*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,fu,pu),e.subVectors(pu,fu)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vo=-90,xo=1;class p0 extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(vo,xo,t,e);s.layers=this.layers,this.add(s);const o=new Xn(vo,xo,t,e);o.layers=this.layers,this.add(o);const r=new Xn(vo,xo,t,e);r.layers=this.layers,this.add(r);const a=new Xn(vo,xo,t,e);a.layers=this.layers,this.add(a);const l=new Xn(vo,xo,t,e);l.layers=this.layers,this.add(l);const c=new Xn(vo,xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class gp extends pn{constructor(t,e,i,s,o,r,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:qo,super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m0 extends Xs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_i}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),o=new Ms({name:"CubemapFromEquirect",uniforms:Zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:gs});o.uniforms.tEquirect.value=e;const r=new jt(s,o),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=_i),new p0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const oc=new O,g0=new O,_0=new ae;class ii{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=oc.subVectors(i,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_0.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rs=new ea,ya=new O;class ah{constructor(t=new ii,e=new ii,i=new ii,s=new ii,o=new ii,r=new ii){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-o,u-c,g-f,v-p).normalize(),i[1].setComponents(l+o,u+c,g+f,v+p).normalize(),i[2].setComponents(l+r,u+d,g+m,v+M).normalize(),i[3].setComponents(l-r,u-d,g-m,v-M).normalize(),i[4].setComponents(l-a,u-h,g-_,v-w).normalize(),e===zi)i[5].setComponents(l+a,u+h,g+_,v+w).normalize();else if(e===tl)i[5].setComponents(a,h,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _p(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function v0(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){const m=h[u],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Al extends gn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<d;p++){const M=p*u-r;for(let w=0;w<c;w++){const v=w*h-o;m.push(v,-M,0),_.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const w=M+c*p,v=M+c*(p+1),R=M+1+c*(p+1),E=M+1+c*p;f.push(w,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.width,t.height,t.widthSegments,t.heightSegments)}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,__=`struct PhysicalMaterial {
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
}`,v_=`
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,kv=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:x0,alphahash_pars_fragment:w0,alphamap_fragment:M0,alphamap_pars_fragment:y0,alphatest_fragment:b0,alphatest_pars_fragment:S0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:P0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:F0,color_fragment:k0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:H0,common:$0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:V0,displacementmap_pars_vertex:W0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:j0,colorspace_pars_fragment:K0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:t_,envmap_physical_pars_fragment:h_,envmap_vertex:e_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:o_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:a_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:d_,lights_toon_fragment:u_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:__,lights_fragment_begin:v_,lights_fragment_maps:x_,lights_fragment_end:w_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:b_,logdepthbuf_vertex:S_,map_fragment:E_,map_pars_fragment:T_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:I_,morphinstance_vertex:L_,morphcolor_vertex:P_,morphnormal_vertex:D_,morphtarget_pars_vertex:U_,morphtarget_vertex:N_,normal_fragment_begin:O_,normal_fragment_maps:F_,normal_pars_fragment:k_,normal_pars_vertex:B_,normal_vertex:z_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:G_,clearcoat_pars_fragment:V_,iridescence_pars_fragment:W_,opaque_fragment:X_,packing:q_,premultiplied_alpha_fragment:Y_,project_vertex:j_,dithering_fragment:K_,dithering_pars_fragment:Z_,roughnessmap_fragment:J_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:ev,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:ov,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:lv,specularmap_pars_fragment:cv,tonemapping_fragment:dv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:fv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:_v,background_vert:vv,background_frag:xv,backgroundCube_vert:wv,backgroundCube_frag:Mv,cube_vert:yv,cube_frag:bv,depth_vert:Sv,depth_frag:Ev,distanceRGBA_vert:Tv,distanceRGBA_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Iv,linedashed_frag:Lv,meshbasic_vert:Pv,meshbasic_frag:Dv,meshlambert_vert:Uv,meshlambert_frag:Nv,meshmatcap_vert:Ov,meshmatcap_frag:Fv,meshnormal_vert:kv,meshnormal_frag:Bv,meshphong_vert:zv,meshphong_frag:Hv,meshphysical_vert:$v,meshphysical_frag:Gv,meshtoon_vert:Vv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:jv,sprite_vert:Kv,sprite_frag:Zv},St={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ui={basic:{uniforms:_n([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:_n([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new se(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:_n([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:_n([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:_n([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new se(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:_n([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:_n([St.points,St.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:_n([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:_n([St.common,St.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:_n([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:_n([St.sprite,St.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:_n([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:_n([St.lights,St.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ui.physical={uniforms:_n([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const ba={r:0,b:0,g:0},Cs=new Ai,Jv=new fe;function Qv(n,t,e,i,s,o,r){const a=new se(0);let l=o===!0?0:1,c,d,h=null,u=0,f=null;function m(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?e:t).get(w)),w}function _(M){let w=!1;const v=m(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),w=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,w){const v=m(w);v&&(v.isCubeTexture||v.mapping===El)?(d===void 0&&(d=new jt(new ue(1,1,1),new Ms({name:"BackgroundCubeMaterial",uniforms:Zo(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Cs.copy(w.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(Cs)),d.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ie,(h!==v||u!==v.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new Al(2,2),new Ms({name:"BackgroundMaterial",uniforms:Zo(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,w){M.getRGB(ba,pp(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g}}function tx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(x,T,U,N,k){let L=!1;const B=h(N,U,T);o!==B&&(o=B,c(o.object)),L=f(x,N,U,k),L&&m(x,N,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,v(x,T,U,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function d(x){return n.deleteVertexArray(x)}function h(x,T,U){const N=U.wireframe===!0;let k=i[x.id];k===void 0&&(k={},i[x.id]=k);let L=k[T.id];L===void 0&&(L={},k[T.id]=L);let B=L[N];return B===void 0&&(B=u(l()),L[N]=B),B}function u(x){const T=[],U=[],N=[];for(let k=0;k<e;k++)T[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:N,object:x,attributes:{},index:null}}function f(x,T,U,N){const k=o.attributes,L=T.attributes;let B=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){const yt=k[W];let Et=L[W];if(Et===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Et=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Et=x.instanceColor)),yt===void 0||yt.attribute!==Et||Et&&yt.data!==Et.data)return!0;B++}return o.attributesNum!==B||o.index!==N}function m(x,T,U,N){const k={},L=T.attributes;let B=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){let yt=L[W];yt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(yt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(yt=x.instanceColor));const Et={};Et.attribute=yt,yt&&yt.data&&(Et.data=yt.data),k[W]=Et,B++}o.attributes=k,o.attributesNum=B,o.index=N}function _(){const x=o.newAttributes;for(let T=0,U=x.length;T<U;T++)x[T]=0}function g(x){p(x,0)}function p(x,T){const U=o.newAttributes,N=o.enabledAttributes,k=o.attributeDivisors;U[x]=1,N[x]===0&&(n.enableVertexAttribArray(x),N[x]=1),k[x]!==T&&(n.vertexAttribDivisor(x,T),k[x]=T)}function M(){const x=o.newAttributes,T=o.enabledAttributes;for(let U=0,N=T.length;U<N;U++)T[U]!==x[U]&&(n.disableVertexAttribArray(U),T[U]=0)}function w(x,T,U,N,k,L,B){B===!0?n.vertexAttribIPointer(x,T,U,k,L):n.vertexAttribPointer(x,T,U,N,k,L)}function v(x,T,U,N){_();const k=N.attributes,L=U.getAttributes(),B=T.defaultAttributeValues;for(const j in L){const W=L[j];if(W.location>=0){let ct=k[j];if(ct===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor)),ct!==void 0){const yt=ct.normalized,Et=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;const oe=kt.buffer,Q=kt.type,ut=kt.bytesPerElement,Ct=Q===n.INT||Q===n.UNSIGNED_INT||ct.gpuType===Jd;if(ct.isInterleavedBufferAttribute){const vt=ct.data,Wt=vt.stride,te=ct.offset;if(vt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<W.locationSize;Jt++)p(W.location+Jt,vt.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)g(W.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Jt=0;Jt<W.locationSize;Jt++)w(W.location+Jt,Et/W.locationSize,Q,yt,Wt*ut,(te+Et/W.locationSize*Jt)*ut,Ct)}else{if(ct.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)p(W.location+vt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let vt=0;vt<W.locationSize;vt++)g(W.location+vt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let vt=0;vt<W.locationSize;vt++)w(W.location+vt,Et/W.locationSize,Q,yt,Et*ut,Et/W.locationSize*vt*ut,Ct)}}else if(B!==void 0){const yt=B[j];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(W.location,yt);break;case 3:n.vertexAttrib3fv(W.location,yt);break;case 4:n.vertexAttrib4fv(W.location,yt);break;default:n.vertexAttrib1fv(W.location,yt)}}}}M()}function R(){I();for(const x in i){const T=i[x];for(const U in T){const N=T[U];for(const k in N)d(N[k].object),delete N[k];delete T[U]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;const T=i[x.id];for(const U in T){const N=T[U];for(const k in N)d(N[k].object),delete N[k];delete T[U]}delete i[x.id]}function A(x){for(const T in i){const U=i[T];if(U[x.id]===void 0)continue;const N=U[x.id];for(const k in N)d(N[k].object),delete N[k];delete U[x.id]}}function I(){y(),r=!0,o!==s&&(o=s,c(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function ex(n,t,e){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];e.update(f,i,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=d[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vi&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function ix(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new ii,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||o&&!g)o?d(null):c();else{const M=o?0:i,w=M*4;let v=p.clippingState||null;l.value=v,v=d(m,u,w,f);for(let R=0;R!==w;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,v=f;w!==_;++w,v+=4)r.copy(h[w]).applyMatrix4(M,a),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function sx(n){let t=new WeakMap;function e(r,a){return a===kc?r.mapping=qo:a===Bc&&(r.mapping=Yo),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===kc||a===Bc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new m0(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class vp extends mp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const To=4,mu=[.125,.215,.35,.446,.526,.582],Ns=20,rc=new vp,gu=new se;let ac=null,lc=0,cc=0,dc=!1;const Ps=(1+Math.sqrt(5))/2,wo=1/Ps,_u=[new O(-Ps,wo,0),new O(Ps,wo,0),new O(-wo,0,Ps),new O(wo,0,Ps),new O(0,Ps,-wo),new O(0,Ps,wo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class vu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ac,lc,cc),this._renderer.xr.enabled=dc,t.scissorTest=!1,Sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qo||t.mapping===Yo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:ta,format:ai,colorSpace:or,depthBuffer:!1},s=xu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(o)),this._blurMaterial=rx(o,t,e)}return s}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,i,s){const a=new Xn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(gu),d.toneMapping=_s,d.autoClear=!1;const f=new nl({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new jt(new ue,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(gu),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const w=this._cubeSize;Sa(s,M*w,p>2?w:0,w,w),d.setRenderTarget(s),_&&d.render(m,a),d.render(t,a)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===qo||t.mapping===Yo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new jt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Sa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,rc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=_u[(s-o-1)%_u.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new jt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),_=o/m,g=isFinite(o)?1+Math.floor(d*_):Ns;g>Ns&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ns}`);const p=[];let M=0;for(let A=0;A<Ns;++A){const I=A/_,y=Math.exp(-I*I/2);p.push(y),A===0?M+=y:A<g&&(M+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=m,u.mipInt.value=w-i;const v=this._sizeLods[s],R=3*v*(s>w-To?s-w+To:0),E=4*(this._cubeSize-v);Sa(e,R,E,3*v,2*v),l.setRenderTarget(e),l.render(h,rc)}}function ox(n){const t=[],e=[],i=[];let s=n;const o=n-To+1+mu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-To?l=mu[r-n+To-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),w=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,I=E>2?0:-1,y=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(y,_*m*E),w.set(u,g*m*E);const x=[E,E,E,E,E,E];v.set(x,p*m*E)}const R=new gn;R.setAttribute("position",new ci(M,_)),R.setAttribute("uv",new ci(w,g)),R.setAttribute("faceIndex",new ci(v,p)),t.push(R),s>To&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xu(n,t,e){const i=new Xs(n,t,e);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rx(n,t,e){const i=new Float32Array(Ns),s=new O(0,1,0);return new Ms({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lh(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function wu(){return new Ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Mu(){return new Ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function ax(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===kc||l===Bc,d=l===qo||l===Yo;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new vu(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new vu(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function lx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const m in u)t.update(u[m],n.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let w=0,v=M.length;w<v;w+=3){const R=M[w+0],E=M[w+1],A=M[w+2];u.push(R,E,E,A,A,R)}}else if(m!==void 0){const M=m.array;_=m.version;for(let w=0,v=M.length/3-1;w<v;w+=3){const R=w+0,E=w+1,A=w+2;u.push(R,E,E,A,A,R)}}else return;const g=new(lp(u)?fp:up)(u,1);g.version=_;const p=o.get(h);p&&t.remove(p),o.set(h,g)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function dx(n,t,e){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){n.drawElements(i,f,o,u*r),e.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,u*r,m),e.update(f,i,m))}function d(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function h(u,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,o,u,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function hx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,t,e){const i=new WeakMap,s=new Ye;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*R*4*h),A=new dp(E,v,R,h);A.type=vi,A.needsUpdate=!0;const I=w*4;for(let x=0;x<h;x++){const T=g[x],U=p[x],N=M[x],k=v*R*4*x;for(let L=0;L<T.count;L++){const B=L*I;f===!0&&(s.fromBufferAttribute(T,L),E[k+B+0]=s.x,E[k+B+1]=s.y,E[k+B+2]=s.z,E[k+B+3]=0),m===!0&&(s.fromBufferAttribute(U,L),E[k+B+4]=s.x,E[k+B+5]=s.y,E[k+B+6]=s.z,E[k+B+7]=0),_===!0&&(s.fromBufferAttribute(N,L),E[k+B+8]=s.x,E[k+B+9]=s.y,E[k+B+10]=s.z,E[k+B+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new _t(v,R)},i.set(a,u),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function fx(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class xp extends pn{constructor(t,e,i,s,o,r,a,l,c,d=ko){if(d!==ko&&d!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ko&&(i=Ws),i===void 0&&d===Ko&&(i=jo),super(null,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const wp=new pn,yu=new xp(1,1),Mp=new dp,yp=new Qg,bp=new gp,bu=[],Su=[],Eu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function ar(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=bu[s];if(o===void 0&&(o=new Float32Array(s),bu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rl(n,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function px(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function _x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(sn(e,i))return;Au.set(i),n.uniformMatrix2fv(this.addr,!1,Au),on(e,i)}}function xx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(sn(e,i))return;Tu.set(i),n.uniformMatrix3fv(this.addr,!1,Tu),on(e,i)}}function wx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(sn(e,i))return;Eu.set(i),n.uniformMatrix4fv(this.addr,!1,Eu),on(e,i)}}function Mx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function Sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function Ex(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function Ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function Rx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Cx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(yu.compareFunction=ap,o=yu):o=wp,e.setTexture2D(t||o,s)}function Ix(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yp,s)}function Lx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bp,s)}function Px(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Mp,s)}function Dx(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return _x;case 35674:return vx;case 35675:return xx;case 35676:return wx;case 5124:case 35670:return Mx;case 35667:case 35671:return yx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Px}}function Ux(n,t){n.uniform1fv(this.addr,t)}function Nx(n,t){const e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function Ox(n,t){const e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function Fx(n,t){const e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function kx(n,t){const e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Bx(n,t){const e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zx(n,t){const e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hx(n,t){n.uniform1iv(this.addr,t)}function $x(n,t){n.uniform2iv(this.addr,t)}function Gx(n,t){n.uniform3iv(this.addr,t)}function Vx(n,t){n.uniform4iv(this.addr,t)}function Wx(n,t){n.uniform1uiv(this.addr,t)}function Xx(n,t){n.uniform2uiv(this.addr,t)}function qx(n,t){n.uniform3uiv(this.addr,t)}function Yx(n,t){n.uniform4uiv(this.addr,t)}function jx(n,t,e){const i=this.cache,s=t.length,o=Rl(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||wp,o[r])}function Kx(n,t,e){const i=this.cache,s=t.length,o=Rl(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||yp,o[r])}function Zx(n,t,e){const i=this.cache,s=t.length,o=Rl(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||bp,o[r])}function Jx(n,t,e){const i=this.cache,s=t.length,o=Rl(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),on(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Mp,o[r])}function Qx(n){switch(n){case 5126:return Ux;case 35664:return Nx;case 35665:return Ox;case 35666:return Fx;case 35674:return kx;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return $x;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}class tw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}}class ew{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}}class nw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const hc=/(\w+)(\])?(\[|\.)?/g;function Ru(n,t){n.seq.push(t),n.map[t.id]=t}function iw(n,t,e){const i=n.name,s=i.length;for(hc.lastIndex=0;;){const o=hc.exec(i),r=hc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Ru(e,c===void 0?new tw(a,n,t):new ew(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new nw(a),Ru(e,h)),e=h}}}class Xa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);iw(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Cu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const sw=37297;let ow=0;function rw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Iu=new ae;function aw(n){Me._getMatrix(Iu,Me.workingColorSpace,n);const t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Tl:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+rw(n.getShaderSource(t),r)}else return s}function lw(n,t){const e=aw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cw(n,t){let e;switch(t){case Tg:e="Linear";break;case Ag:e="Reinhard";break;case Rg:e="Cineon";break;case jf:e="ACESFilmic";break;case Ig:e="AgX";break;case Lg:e="Neutral";break;case Cg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ea=new O;function dw(){Me.getLuminanceCoefficients(Ea);const n=Ea.x.toFixed(4),t=Ea.y.toFixed(4),e=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function uw(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fw(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ar(n){return n!==""}function Pu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(n){return n.replace(pw,gw)}const mw=new Map;function gw(n,t){let e=ce[t];if(e===void 0){const i=mw.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pd(e)}const _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(_w,vw)}function vw(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Nu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function xw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function ww(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qo:case Yo:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Yo:t="ENVMAP_MODE_REFRACTION";break}return t}function yw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yf:t="ENVMAP_BLENDING_MULTIPLY";break;case Sg:t="ENVMAP_BLENDING_MIX";break;case Eg:t="ENVMAP_BLENDING_ADD";break}return t}function bw(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Sw(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=xw(e),c=ww(e),d=Mw(e),h=yw(e),u=bw(e),f=hw(e),m=uw(o),_=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(g=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?ce.tonemapping_pars_fragment:"",e.toneMapping!==_s?cw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,lw("linearToOutputTexel",e.outputColorSpace),dw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),r=pd(r),r=Pu(r,e),r=Du(r,e),a=pd(a),a=Pu(a,e),a=Du(a,e),r=Uu(r),a=Uu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=M+g+r,v=M+p+a,R=Cu(s,s.VERTEX_SHADER,w),E=Cu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(T){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(E).trim();let L=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,E);else{const j=Lu(s,R,"vertex"),W=Lu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+j+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||k==="")&&(B=!1);B&&(T.diagnostics={runnable:L,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(R),s.deleteShader(E),I=new Xa(s,_),y=fw(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,sw)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ow++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let Ew=0;class Tw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Aw(t),e.set(t,i)),i}}class Aw{constructor(t){this.id=Ew++,this.code=t,this.usedTimes=0}}function Rw(n,t,e,i,s,o,r){const a=new rh,l=new Tw,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,x,T,U,N){const k=U.fog,L=N.geometry,B=y.isMeshStandardMaterial?U.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),W=j&&j.mapping===El?j.image.height:null,ct=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const yt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Et=yt!==void 0?yt.length:0;let kt=0;L.morphAttributes.position!==void 0&&(kt=1),L.morphAttributes.normal!==void 0&&(kt=2),L.morphAttributes.color!==void 0&&(kt=3);let oe,Q,ut,Ct;if(ct){const gt=ui[ct];oe=gt.vertexShader,Q=gt.fragmentShader}else oe=y.vertexShader,Q=y.fragmentShader,l.update(y),ut=l.getVertexShaderID(y),Ct=l.getFragmentShaderID(y);const vt=n.getRenderTarget(),Wt=n.state.buffers.depth.getReversed(),te=N.isInstancedMesh===!0,Jt=N.isBatchedMesh===!0,me=!!y.map,rt=!!y.matcap,at=!!j,D=!!y.aoMap,Gt=!!y.lightMap,dt=!!y.bumpMap,Nt=!!y.normalMap,wt=!!y.displacementMap,Zt=!!y.emissiveMap,It=!!y.metalnessMap,C=!!y.roughnessMap,b=y.anisotropy>0,V=y.clearcoat>0,Z=y.dispersion>0,lt=y.iridescence>0,tt=y.sheen>0,zt=y.transmission>0,bt=b&&!!y.anisotropyMap,Lt=V&&!!y.clearcoatMap,de=V&&!!y.clearcoatNormalMap,mt=V&&!!y.clearcoatRoughnessMap,Ft=lt&&!!y.iridescenceMap,Qt=lt&&!!y.iridescenceThicknessMap,q=tt&&!!y.sheenColorMap,J=tt&&!!y.sheenRoughnessMap,ot=!!y.specularMap,et=!!y.specularColorMap,st=!!y.specularIntensityMap,P=zt&&!!y.transmissionMap,Y=zt&&!!y.thicknessMap,$=!!y.gradientMap,H=!!y.alphaMap,K=y.alphaTest>0,nt=!!y.alphaHash,xt=!!y.extensions;let it=_s;y.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(it=n.toneMapping);const $t={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:Q,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Jt,batchingColor:Jt&&N._colorsTexture!==null,instancing:te,instancingColor:te&&N.instanceColor!==null,instancingMorph:te&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:or,alphaToCoverage:!!y.alphaToCoverage,map:me,matcap:rt,envMap:at,envMapMode:at&&j.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Gt,bumpMap:dt,normalMap:Nt,displacementMap:u&&wt,emissiveMap:Zt,normalMapObjectSpace:Nt&&y.normalMapType===Ng,normalMapTangentSpace:Nt&&y.normalMapType===rp,metalnessMap:It,roughnessMap:C,anisotropy:b,anisotropyMap:bt,clearcoat:V,clearcoatMap:Lt,clearcoatNormalMap:de,clearcoatRoughnessMap:mt,dispersion:Z,iridescence:lt,iridescenceMap:Ft,iridescenceThicknessMap:Qt,sheen:tt,sheenColorMap:q,sheenRoughnessMap:J,specularMap:ot,specularColorMap:et,specularIntensityMap:st,transmission:zt,transmissionMap:P,thicknessMap:Y,gradientMap:$,opaque:y.transparent===!1&&y.blending===Fo&&y.alphaToCoverage===!1,alphaMap:H,alphaTest:K,alphaHash:nt,combine:y.combine,mapUv:me&&_(y.map.channel),aoMapUv:D&&_(y.aoMap.channel),lightMapUv:Gt&&_(y.lightMap.channel),bumpMapUv:dt&&_(y.bumpMap.channel),normalMapUv:Nt&&_(y.normalMap.channel),displacementMapUv:wt&&_(y.displacementMap.channel),emissiveMapUv:Zt&&_(y.emissiveMap.channel),metalnessMapUv:It&&_(y.metalnessMap.channel),roughnessMapUv:C&&_(y.roughnessMap.channel),anisotropyMapUv:bt&&_(y.anisotropyMap.channel),clearcoatMapUv:Lt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:q&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(y.sheenRoughnessMap.channel),specularMapUv:ot&&_(y.specularMap.channel),specularColorMapUv:et&&_(y.specularColorMap.channel),specularIntensityMapUv:st&&_(y.specularIntensityMap.channel),transmissionMapUv:P&&_(y.transmissionMap.channel),thicknessMapUv:Y&&_(y.thicknessMap.channel),alphaMapUv:H&&_(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Nt||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(me||H),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Wt,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:kt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:me&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Zt&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Cn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&y.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function p(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)x.push(T),x.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(M(x,y),w(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function M(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function w(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const x=m[y.type];let T;if(x){const U=ui[x];T=h0.clone(U.uniforms)}else T=y.uniforms;return T}function R(y,x){let T;for(let U=0,N=d.length;U<N;U++){const k=d[U];if(k.cacheKey===x){T=k,++T.usedTimes;break}}return T===void 0&&(T=new Sw(n,x,y,o),d.push(T)),T}function E(y){if(--y.usedTimes===0){const x=d.indexOf(y);d[x]=d[d.length-1],d.pop(),y.destroy()}}function A(y){l.remove(y)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:d,dispose:I}}function Cw(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Iw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ou(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fu(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,u,f,m,_,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function a(h,u,f,m,_,g){const p=r(h,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,u,f,m,_,g){const p=r(h,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||Iw),i.length>1&&i.sort(u||Ou),s.length>1&&s.sort(u||Ou)}function d(){for(let h=t,u=n.length;h<u;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function Lw(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Fu,n.set(i,[r])):s>=o.length?(r=new Fu,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new se};break;case"SpotLight":e={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Dw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Uw=0;function Nw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ow(n){const t=new Pw,e=Dw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,o=new fe,r=new fe;function a(c){let d=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,w=0,v=0,R=0,E=0,A=0;c.sort(Nw);for(let y=0,x=c.length;y<x;y++){const T=c[y],U=T.color,N=T.intensity,k=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=U.r*N,h+=U.g*N,u+=U.b*N;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],N);A++}else if(T.isDirectionalLight){const B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,W=e.get(T);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=T.shadow.matrix,M++}i.directional[f]=B,f++}else if(T.isSpotLight){const B=t.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(U).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[_]=B;const j=T.shadow;if(T.map&&(i.spotLightMap[R]=T.map,R++,j.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[_]=j.matrix,T.castShadow){const W=e.get(T);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=L,v++}_++}else if(T.isRectAreaLight){const B=t.get(T);B.color.copy(U).multiplyScalar(N),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=B,g++}else if(T.isPointLight){const B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){const j=T.shadow,W=e.get(T);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=T.shadow.matrix,w++}i.point[m]=B,m++}else if(T.isHemisphereLight){const B=t.get(T);B.skyColor.copy(T.color).multiplyScalar(N),B.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=B,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=v+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=A,i.version=Uw++)}function l(c,d){let h=0,u=0,f=0,m=0,_=0;const g=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const w=c[p];if(w.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(w.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(w.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),r.identity(),o.copy(w.matrixWorld),o.premultiply(g),r.extractRotation(o),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(w.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function ku(n){const t=new Ow(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function o(d){e.push(d)}function r(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Fw(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ku(n),t.set(s,[a])):o>=r.length?(a=new ku(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class kw extends na{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bw extends na{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`;function $w(n,t,e){let i=new ah;const s=new _t,o=new _t,r=new Ye,a=new kw({depthPacking:Ug}),l=new Bw,c={},d=e.maxTextureSize,h={[qi]:Pn,[Pn]:qi,[Cn]:Cn},u=new Ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:zw,fragmentShader:Hw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new gn;m.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xf;let p=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=n.getRenderTarget(),x=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),U=n.state;U.setBlending(gs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==Oi&&this.type===Oi,k=p===Oi&&this.type!==Oi;for(let L=0,B=E.length;L<B;L++){const j=E[L],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ct=W.getFrameExtents();if(s.multiply(ct),o.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ct.x),s.x=o.x*ct.x,W.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ct.y),s.y=o.y*ct.y,W.mapSize.y=o.y)),W.map===null||N===!0||k===!0){const Et=this.type!==Oi?{minFilter:zn,magFilter:zn}:{};W.map!==null&&W.map.dispose(),W.map=new Xs(s.x,s.y,Et),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const yt=W.getViewportCount();for(let Et=0;Et<yt;Et++){const kt=W.getViewport(Et);r.set(o.x*kt.x,o.y*kt.y,o.x*kt.z,o.y*kt.w),U.viewport(r),W.updateMatrices(j,Et),i=W.getFrustum(),v(A,I,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Oi&&M(W,I),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,x,T)};function M(E,A){const I=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xs(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,I,f,_,null)}function w(E,A,I,y){let x=null;const T=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)x=T;else if(x=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=x.uuid,N=A.uuid;let k=c[U];k===void 0&&(k={},c[U]=k);let L=k[N];L===void 0&&(L=x.clone(),k[N]=L,A.addEventListener("dispose",R)),x=L}if(x.visible=A.visible,x.wireframe=A.wireframe,y===Oi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=n.properties.get(x);U.light=I}return x}function v(E,A,I,y,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Oi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const N=t.update(E),k=E.material;if(Array.isArray(k)){const L=N.groups;for(let B=0,j=L.length;B<j;B++){const W=L[B],ct=k[W.materialIndex];if(ct&&ct.visible){const yt=w(E,ct,y,x);E.onBeforeShadow(n,E,A,I,N,yt,W),n.renderBufferDirect(I,null,N,yt,E,W),E.onAfterShadow(n,E,A,I,N,yt,W)}}}else if(k.visible){const L=w(E,k,y,x);E.onBeforeShadow(n,E,A,I,N,L,null),n.renderBufferDirect(I,null,N,L,E,null),E.onAfterShadow(n,E,A,I,N,L,null)}}const U=E.children;for(let N=0,k=U.length;N<k;N++)v(U[N],A,I,y,x)}function R(E){E.target.removeEventListener("dispose",R);for(const I in c){const y=c[I],x=E.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Gw={[Lc]:Pc,[Dc]:Oc,[Uc]:Fc,[Xo]:Nc,[Pc]:Lc,[Oc]:Dc,[Fc]:Uc,[Nc]:Xo};function Vw(n,t){function e(){let P=!1;const Y=new Ye;let $=null;const H=new Ye(0,0,0,0);return{setMask:function(K){$!==K&&!P&&(n.colorMask(K,K,K,K),$=K)},setLocked:function(K){P=K},setClear:function(K,nt,xt,it,$t){$t===!0&&(K*=it,nt*=it,xt*=it),Y.set(K,nt,xt,it),H.equals(Y)===!1&&(n.clearColor(K,nt,xt,it),H.copy(Y))},reset:function(){P=!1,$=null,H.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,$=null,H=null,K=null;return{setReversed:function(nt){if(Y!==nt){const xt=t.get("EXT_clip_control");Y?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT);const it=K;K=null,this.setClear(it)}Y=nt},getReversed:function(){return Y},setTest:function(nt){nt?vt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(nt){$!==nt&&!P&&(n.depthMask(nt),$=nt)},setFunc:function(nt){if(Y&&(nt=Gw[nt]),H!==nt){switch(nt){case Lc:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case Uc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Oc:n.depthFunc(n.GREATER);break;case Fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=nt}},setLocked:function(nt){P=nt},setClear:function(nt){K!==nt&&(Y&&(nt=1-nt),n.clearDepth(nt),K=nt)},reset:function(){P=!1,$=null,H=null,K=null,Y=!1}}}function s(){let P=!1,Y=null,$=null,H=null,K=null,nt=null,xt=null,it=null,$t=null;return{setTest:function(gt){P||(gt?vt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(gt){Y!==gt&&!P&&(n.stencilMask(gt),Y=gt)},setFunc:function(gt,Tt,Vt){($!==gt||H!==Tt||K!==Vt)&&(n.stencilFunc(gt,Tt,Vt),$=gt,H=Tt,K=Vt)},setOp:function(gt,Tt,Vt){(nt!==gt||xt!==Tt||it!==Vt)&&(n.stencilOp(gt,Tt,Vt),nt=gt,xt=Tt,it=Vt)},setLocked:function(gt){P=gt},setClear:function(gt){$t!==gt&&(n.clearStencil(gt),$t=gt)},reset:function(){P=!1,Y=null,$=null,H=null,K=null,nt=null,xt=null,it=null,$t=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,w=null,v=null,R=null,E=null,A=new se(0,0,0),I=0,y=!1,x=null,T=null,U=null,N=null,k=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let ct=null,yt={};const Et=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),oe=new Ye().fromArray(Et),Q=new Ye().fromArray(kt);function ut(P,Y,$,H){const K=new Uint8Array(4),nt=n.createTexture();n.bindTexture(P,nt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<$;xt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,K):n.texImage2D(Y+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,K);return nt}const Ct={};Ct[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),r.setFunc(Xo),dt(!1),Nt($h),vt(n.CULL_FACE),D(gs);function vt(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Wt(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function te(P,Y){return h[P]!==Y?(n.bindFramebuffer(P,Y),h[P]=Y,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Y),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Y),!0):!1}function Jt(P,Y){let $=f,H=!1;if(P){$=u.get(Y),$===void 0&&($=[],u.set(Y,$));const K=P.textures;if($.length!==K.length||$[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,xt=K.length;nt<xt;nt++)$[nt]=n.COLOR_ATTACHMENT0+nt;$.length=K.length,H=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,H=!0);H&&n.drawBuffers($)}function me(P){return m!==P?(n.useProgram(P),m=P,!0):!1}const rt={[Us]:n.FUNC_ADD,[ag]:n.FUNC_SUBTRACT,[lg]:n.FUNC_REVERSE_SUBTRACT};rt[cg]=n.MIN,rt[dg]=n.MAX;const at={[hg]:n.ZERO,[ug]:n.ONE,[fg]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[xg]:n.SRC_ALPHA_SATURATE,[_g]:n.DST_COLOR,[mg]:n.DST_ALPHA,[pg]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[vg]:n.ONE_MINUS_DST_COLOR,[gg]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[Mg]:n.ONE_MINUS_CONSTANT_COLOR,[yg]:n.CONSTANT_ALPHA,[bg]:n.ONE_MINUS_CONSTANT_ALPHA};function D(P,Y,$,H,K,nt,xt,it,$t,gt){if(P===gs){_===!0&&(Wt(n.BLEND),_=!1);return}if(_===!1&&(vt(n.BLEND),_=!0),P!==rg){if(P!==g||gt!==y){if((p!==Us||v!==Us)&&(n.blendEquation(n.FUNC_ADD),p=Us,v=Us),gt)switch(P){case Fo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gh:n.blendFunc(n.ONE,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Fo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,w=null,R=null,E=null,A.set(0,0,0),I=0,g=P,y=gt}return}K=K||Y,nt=nt||$,xt=xt||H,(Y!==p||K!==v)&&(n.blendEquationSeparate(rt[Y],rt[K]),p=Y,v=K),($!==M||H!==w||nt!==R||xt!==E)&&(n.blendFuncSeparate(at[$],at[H],at[nt],at[xt]),M=$,w=H,R=nt,E=xt),(it.equals(A)===!1||$t!==I)&&(n.blendColor(it.r,it.g,it.b,$t),A.copy(it),I=$t),g=P,y=!1}function Gt(P,Y){P.side===Cn?Wt(n.CULL_FACE):vt(n.CULL_FACE);let $=P.side===Pn;Y&&($=!$),dt($),P.blending===Fo&&P.transparent===!1?D(gs):D(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),o.setMask(P.colorWrite);const H=P.stencilWrite;a.setTest(H),H&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Zt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(P){x!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),x=P)}function Nt(P){P!==sg?(vt(n.CULL_FACE),P!==T&&(P===$h?n.cullFace(n.BACK):P===og?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),T=P}function wt(P){P!==U&&(B&&n.lineWidth(P),U=P)}function Zt(P,Y,$){P?(vt(n.POLYGON_OFFSET_FILL),(N!==Y||k!==$)&&(n.polygonOffset(Y,$),N=Y,k=$)):Wt(n.POLYGON_OFFSET_FILL)}function It(P){P?vt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function C(P){P===void 0&&(P=n.TEXTURE0+L-1),ct!==P&&(n.activeTexture(P),ct=P)}function b(P,Y,$){$===void 0&&(ct===null?$=n.TEXTURE0+L-1:$=ct);let H=yt[$];H===void 0&&(H={type:void 0,texture:void 0},yt[$]=H),(H.type!==P||H.texture!==Y)&&(ct!==$&&(n.activeTexture($),ct=$),n.bindTexture(P,Y||Ct[P]),H.type=P,H.texture=Y)}function V(){const P=yt[ct];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function zt(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ft(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Qt(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(P){oe.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),oe.copy(P))}function J(P){Q.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Q.copy(P))}function ot(P,Y){let $=c.get(Y);$===void 0&&($=new WeakMap,c.set(Y,$));let H=$.get(P);H===void 0&&(H=n.getUniformBlockIndex(Y,P.name),$.set(P,H))}function et(P,Y){const H=c.get(Y).get(P);l.get(Y)!==H&&(n.uniformBlockBinding(Y,H,P.__bindingPointIndex),l.set(Y,H))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ct=null,yt={},h={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,w=null,v=null,R=null,E=null,A=new se(0,0,0),I=0,y=!1,x=null,T=null,U=null,N=null,k=null,oe.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:vt,disable:Wt,bindFramebuffer:te,drawBuffers:Jt,useProgram:me,setBlending:D,setMaterial:Gt,setFlipSided:dt,setCullFace:Nt,setLineWidth:wt,setPolygonOffset:Zt,setScissorTest:It,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:lt,texImage2D:Ft,texImage3D:Qt,updateUBOMapping:ot,uniformBlockBinding:et,texStorage2D:de,texStorage3D:mt,texSubImage2D:tt,texSubImage3D:zt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Lt,scissor:q,viewport:J,reset:st}}function Bu(n,t,e,i){const s=Ww(i);switch(e){case tp:return n*t;case np:return n*t;case ip:return n*t*2;case eh:return n*t/s.components*s.byteLength;case nh:return n*t/s.components*s.byteLength;case sp:return n*t*2/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case ep:return n*t*3/s.components*s.byteLength;case ai:return n*t*4/s.components*s.byteLength;case sh:return n*t*4/s.components*s.byteLength;case za:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:case Vc:return Math.max(n,16)*Math.max(t,8)/4;case Hc:case Gc:return Math.max(n,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case td:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ed:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case id:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case od:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ad:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case ld:case cd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case op:case dd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hd:case ud:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ww(n){switch(n){case Yi:case Zf:return{byteLength:1,components:1};case Fr:case Jf:case ta:return{byteLength:2,components:1};case Qd:case th:return{byteLength:2,components:4};case Ws:case Jd:case vi:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Xw(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return f?new OffscreenCanvas(C,b):el("canvas")}function _(C,b,V){let Z=1;const lt=It(C);if((lt.width>V||lt.height>V)&&(Z=V/Math.max(lt.width,lt.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const tt=Math.floor(Z*lt.width),zt=Math.floor(Z*lt.height);h===void 0&&(h=m(tt,zt));const bt=b?m(tt,zt):h;return bt.width=tt,bt.height=zt,bt.getContext("2d").drawImage(C,0,0,tt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+tt+"x"+zt+")."),bt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,b,V,Z,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=b;if(b===n.RED&&(V===n.FLOAT&&(tt=n.R32F),V===n.HALF_FLOAT&&(tt=n.R16F),V===n.UNSIGNED_BYTE&&(tt=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.R8UI),V===n.UNSIGNED_SHORT&&(tt=n.R16UI),V===n.UNSIGNED_INT&&(tt=n.R32UI),V===n.BYTE&&(tt=n.R8I),V===n.SHORT&&(tt=n.R16I),V===n.INT&&(tt=n.R32I)),b===n.RG&&(V===n.FLOAT&&(tt=n.RG32F),V===n.HALF_FLOAT&&(tt=n.RG16F),V===n.UNSIGNED_BYTE&&(tt=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RG8UI),V===n.UNSIGNED_SHORT&&(tt=n.RG16UI),V===n.UNSIGNED_INT&&(tt=n.RG32UI),V===n.BYTE&&(tt=n.RG8I),V===n.SHORT&&(tt=n.RG16I),V===n.INT&&(tt=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),V===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),V===n.UNSIGNED_INT&&(tt=n.RGB32UI),V===n.BYTE&&(tt=n.RGB8I),V===n.SHORT&&(tt=n.RGB16I),V===n.INT&&(tt=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),V===n.UNSIGNED_INT&&(tt=n.RGBA32UI),V===n.BYTE&&(tt=n.RGBA8I),V===n.SHORT&&(tt=n.RGBA16I),V===n.INT&&(tt=n.RGBA32I)),b===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),b===n.RGBA){const zt=lt?Tl:Me.getTransfer(Z);V===n.FLOAT&&(tt=n.RGBA32F),V===n.HALF_FLOAT&&(tt=n.RGBA16F),V===n.UNSIGNED_BYTE&&(tt=zt===Ie?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(C,b){let V;return C?b===null||b===Ws||b===jo?V=n.DEPTH24_STENCIL8:b===vi?V=n.DEPTH32F_STENCIL8:b===Fr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ws||b===jo?V=n.DEPTH_COMPONENT24:b===vi?V=n.DEPTH_COMPONENT32F:b===Fr&&(V=n.DEPTH_COMPONENT16),V}function R(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==zn&&C.minFilter!==_i?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){const b=C.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&d.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),x(b)}function I(C){const b=i.get(C);if(b.__webglInit===void 0)return;const V=C.source,Z=u.get(V);if(Z){const lt=Z[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(C),Object.keys(Z).length===0&&u.delete(V)}i.remove(C)}function y(C){const b=i.get(C);n.deleteTexture(b.__webglTexture);const V=C.source,Z=u.get(V);delete Z[b.__cacheKey],r.memory.textures--}function x(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let lt=0;lt<b.__webglFramebuffer[Z].length;lt++)n.deleteFramebuffer(b.__webglFramebuffer[Z][lt]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let Z=0,lt=V.length;Z<lt;Z++){const tt=i.get(V[Z]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),r.memory.textures--),i.remove(V[Z])}i.remove(C)}let T=0;function U(){T=0}function N(){const C=T;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),T+=1,C}function k(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function L(C,b){const V=i.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,C,b);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function B(C,b){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Q(V,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function j(C,b){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Q(V,C,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function W(C,b){const V=i.get(C);if(C.version>0&&V.__version!==C.version){ut(V,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const ct={[qn]:n.REPEAT,[ks]:n.CLAMP_TO_EDGE,[zc]:n.MIRRORED_REPEAT},yt={[zn]:n.NEAREST,[Pg]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[_i]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[Bs]:n.LINEAR_MIPMAP_LINEAR},Et={[Og]:n.NEVER,[$g]:n.ALWAYS,[Fg]:n.LESS,[ap]:n.LEQUAL,[kg]:n.EQUAL,[Hg]:n.GEQUAL,[Bg]:n.GREATER,[zg]:n.NOTEQUAL};function kt(C,b){if(b.type===vi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_i||b.magFilter===kl||b.magFilter===oa||b.magFilter===Bs||b.minFilter===_i||b.minFilter===kl||b.minFilter===oa||b.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,yt[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,yt[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==oa&&b.minFilter!==Bs||b.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));const Z=b.source;let lt=u.get(Z);lt===void 0&&(lt={},u.set(Z,lt));const tt=k(b);if(tt!==C.__cacheKey){lt[tt]===void 0&&(lt[tt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,V=!0),lt[tt].usedTimes++;const zt=lt[C.__cacheKey];zt!==void 0&&(lt[C.__cacheKey].usedTimes--,zt.usedTimes===0&&y(b)),C.__cacheKey=tt,C.__webglTexture=lt[tt].texture}return V}function Q(C,b,V){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);const lt=oe(C,b),tt=b.source;e.bindTexture(Z,C.__webglTexture,n.TEXTURE0+V);const zt=i.get(tt);if(tt.version!==zt.__version||lt===!0){e.activeTexture(n.TEXTURE0+V);const bt=Me.getPrimaries(Me.workingColorSpace),Lt=b.colorSpace===ps?null:Me.getPrimaries(b.colorSpace),de=b.colorSpace===ps||bt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let mt=_(b.image,!1,s.maxTextureSize);mt=Zt(b,mt);const Ft=o.convert(b.format,b.colorSpace),Qt=o.convert(b.type);let q=w(b.internalFormat,Ft,Qt,b.colorSpace,b.isVideoTexture);kt(Z,b);let J;const ot=b.mipmaps,et=b.isVideoTexture!==!0,st=zt.__version===void 0||lt===!0,P=tt.dataReady,Y=R(b,mt);if(b.isDepthTexture)q=v(b.format===Ko,b.type),st&&(et?e.texStorage2D(n.TEXTURE_2D,1,q,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,q,mt.width,mt.height,0,Ft,Qt,null));else if(b.isDataTexture)if(ot.length>0){et&&st&&e.texStorage2D(n.TEXTURE_2D,Y,q,ot[0].width,ot[0].height);for(let $=0,H=ot.length;$<H;$++)J=ot[$],et?P&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,J.width,J.height,Ft,Qt,J.data):e.texImage2D(n.TEXTURE_2D,$,q,J.width,J.height,0,Ft,Qt,J.data);b.generateMipmaps=!1}else et?(st&&e.texStorage2D(n.TEXTURE_2D,Y,q,mt.width,mt.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,Ft,Qt,mt.data)):e.texImage2D(n.TEXTURE_2D,0,q,mt.width,mt.height,0,Ft,Qt,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){et&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,q,ot[0].width,ot[0].height,mt.depth);for(let $=0,H=ot.length;$<H;$++)if(J=ot[$],b.format!==ai)if(Ft!==null)if(et){if(P)if(b.layerUpdates.size>0){const K=Bu(J.width,J.height,b.format,b.type);for(const nt of b.layerUpdates){const xt=J.data.subarray(nt*K/J.data.BYTES_PER_ELEMENT,(nt+1)*K/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,nt,J.width,J.height,1,Ft,xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,J.width,J.height,mt.depth,Ft,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,q,J.width,J.height,mt.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,J.width,J.height,mt.depth,Ft,Qt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,q,J.width,J.height,mt.depth,0,Ft,Qt,J.data)}else{et&&st&&e.texStorage2D(n.TEXTURE_2D,Y,q,ot[0].width,ot[0].height);for(let $=0,H=ot.length;$<H;$++)J=ot[$],b.format!==ai?Ft!==null?et?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,J.width,J.height,Ft,J.data):e.compressedTexImage2D(n.TEXTURE_2D,$,q,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?P&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,J.width,J.height,Ft,Qt,J.data):e.texImage2D(n.TEXTURE_2D,$,q,J.width,J.height,0,Ft,Qt,J.data)}else if(b.isDataArrayTexture)if(et){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,q,mt.width,mt.height,mt.depth),P)if(b.layerUpdates.size>0){const $=Bu(mt.width,mt.height,b.format,b.type);for(const H of b.layerUpdates){const K=mt.data.subarray(H*$/mt.data.BYTES_PER_ELEMENT,(H+1)*$/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,H,mt.width,mt.height,1,Ft,Qt,K)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ft,Qt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,mt.width,mt.height,mt.depth,0,Ft,Qt,mt.data);else if(b.isData3DTexture)et?(st&&e.texStorage3D(n.TEXTURE_3D,Y,q,mt.width,mt.height,mt.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ft,Qt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,q,mt.width,mt.height,mt.depth,0,Ft,Qt,mt.data);else if(b.isFramebufferTexture){if(st)if(et)e.texStorage2D(n.TEXTURE_2D,Y,q,mt.width,mt.height);else{let $=mt.width,H=mt.height;for(let K=0;K<Y;K++)e.texImage2D(n.TEXTURE_2D,K,q,$,H,0,Ft,Qt,null),$>>=1,H>>=1}}else if(ot.length>0){if(et&&st){const $=It(ot[0]);e.texStorage2D(n.TEXTURE_2D,Y,q,$.width,$.height)}for(let $=0,H=ot.length;$<H;$++)J=ot[$],et?P&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Ft,Qt,J):e.texImage2D(n.TEXTURE_2D,$,q,Ft,Qt,J);b.generateMipmaps=!1}else if(et){if(st){const $=It(mt);e.texStorage2D(n.TEXTURE_2D,Y,q,$.width,$.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ft,Qt,mt)}else e.texImage2D(n.TEXTURE_2D,0,q,Ft,Qt,mt);g(b)&&p(Z),zt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ut(C,b,V){if(b.image.length!==6)return;const Z=oe(C,b),lt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const tt=i.get(lt);if(lt.version!==tt.__version||Z===!0){e.activeTexture(n.TEXTURE0+V);const zt=Me.getPrimaries(Me.workingColorSpace),bt=b.colorSpace===ps?null:Me.getPrimaries(b.colorSpace),Lt=b.colorSpace===ps||zt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const de=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,Ft=[];for(let H=0;H<6;H++)!de&&!mt?Ft[H]=_(b.image[H],!0,s.maxCubemapSize):Ft[H]=mt?b.image[H].image:b.image[H],Ft[H]=Zt(b,Ft[H]);const Qt=Ft[0],q=o.convert(b.format,b.colorSpace),J=o.convert(b.type),ot=w(b.internalFormat,q,J,b.colorSpace),et=b.isVideoTexture!==!0,st=tt.__version===void 0||Z===!0,P=lt.dataReady;let Y=R(b,Qt);kt(n.TEXTURE_CUBE_MAP,b);let $;if(de){et&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ot,Qt.width,Qt.height);for(let H=0;H<6;H++){$=Ft[H].mipmaps;for(let K=0;K<$.length;K++){const nt=$[K];b.format!==ai?q!==null?et?P&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,0,0,nt.width,nt.height,q,nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,ot,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,0,0,nt.width,nt.height,q,J,nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,ot,nt.width,nt.height,0,q,J,nt.data)}}}else{if($=b.mipmaps,et&&st){$.length>0&&Y++;const H=It(Ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ot,H.width,H.height)}for(let H=0;H<6;H++)if(mt){et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Ft[H].width,Ft[H].height,q,J,Ft[H].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,ot,Ft[H].width,Ft[H].height,0,q,J,Ft[H].data);for(let K=0;K<$.length;K++){const xt=$[K].image[H].image;et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,0,0,xt.width,xt.height,q,J,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,ot,xt.width,xt.height,0,q,J,xt.data)}}else{et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,q,J,Ft[H]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,ot,q,J,Ft[H]);for(let K=0;K<$.length;K++){const nt=$[K];et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,0,0,q,J,nt.image[H]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,ot,q,J,nt.image[H])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),tt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ct(C,b,V,Z,lt,tt){const zt=o.convert(V.format,V.colorSpace),bt=o.convert(V.type),Lt=w(V.internalFormat,zt,bt,V.colorSpace),de=i.get(b),mt=i.get(V);if(mt.__renderTarget=b,!de.__hasExternalTextures){const Ft=Math.max(1,b.width>>tt),Qt=Math.max(1,b.height>>tt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,tt,Lt,Ft,Qt,b.depth,0,zt,bt,null):e.texImage2D(lt,tt,Lt,Ft,Qt,0,zt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Nt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,lt,mt.__webglTexture,0,dt(b)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,lt,mt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(C,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){const Z=b.depthTexture,lt=Z&&Z.isDepthTexture?Z.type:null,tt=v(b.stencilBuffer,lt),zt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=dt(b);Nt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,tt,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,tt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,tt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,C)}else{const Z=b.textures;for(let lt=0;lt<Z.length;lt++){const tt=Z[lt],zt=o.convert(tt.format,tt.colorSpace),bt=o.convert(tt.type),Lt=w(tt.internalFormat,zt,bt,tt.colorSpace),de=dt(b);V&&Nt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Lt,b.width,b.height):Nt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Lt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);const lt=Z.__webglTexture,tt=dt(b);if(b.depthTexture.format===ko)Nt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(b.depthTexture.format===Ko)Nt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function te(C){const b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",lt)};Z.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=Z}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Wt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),vt(b.__webglDepthbuffer[Z],C,!1);else{const lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),vt(b.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,b,V){const Z=i.get(C);b!==void 0&&Ct(Z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&te(C)}function me(C){const b=C.texture,V=i.get(C),Z=i.get(b);C.addEventListener("dispose",A);const lt=C.textures,tt=C.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,r.memory.textures++),tt){V.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[bt]=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)V.__webglFramebuffer[bt][Lt]=n.createFramebuffer()}else V.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)V.__webglFramebuffer[bt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(zt)for(let bt=0,Lt=lt.length;bt<Lt;bt++){const de=i.get(lt[bt]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&Nt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let bt=0;bt<lt.length;bt++){const Lt=lt[bt];V.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[bt]);const de=o.convert(Lt.format,Lt.colorSpace),mt=o.convert(Lt.type),Ft=w(Lt.internalFormat,de,mt,Lt.colorSpace,C.isXRRenderTarget===!0),Qt=dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,V.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),kt(n.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Ct(V.__webglFramebuffer[bt][Lt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Lt);else Ct(V.__webglFramebuffer[bt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let bt=0,Lt=lt.length;bt<Lt;bt++){const de=lt[bt],mt=i.get(de);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),kt(n.TEXTURE_2D,de),Ct(V.__webglFramebuffer,C,de,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),g(de)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(bt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,Z.__webglTexture),kt(bt,b),b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Ct(V.__webglFramebuffer[Lt],C,b,n.COLOR_ATTACHMENT0,bt,Lt);else Ct(V.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,bt,0);g(b)&&p(bt),e.unbindTexture()}C.depthBuffer&&te(C)}function rt(C){const b=C.textures;for(let V=0,Z=b.length;V<Z;V++){const lt=b[V];if(g(lt)){const tt=M(C),zt=i.get(lt).__webglTexture;e.bindTexture(tt,zt),p(tt),e.unbindTexture()}}}const at=[],D=[];function Gt(C){if(C.samples>0){if(Nt(C)===!1){const b=C.textures,V=C.width,Z=C.height;let lt=n.COLOR_BUFFER_BIT;const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(C),bt=b.length>1;if(bt)for(let Lt=0;Lt<b.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Lt=0;Lt<b.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);const de=i.get(b[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,lt,n.NEAREST),l===!0&&(at.length=0,D.length=0,at.push(n.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push(tt),D.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Lt=0;Lt<b.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);const de=i.get(b[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,de,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function Nt(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(C){const b=r.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Zt(C,b){const V=C.colorSpace,Z=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==or&&V!==ps&&(Me.getTransfer(V)===Ie?(Z!==ai||lt!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Nt}function qw(n,t){function e(i,s=ps){let o;const r=Me.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Qd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.BYTE;if(i===Jf)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===Jd)return n.INT;if(i===Ws)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===ta)return n.HALF_FLOAT;if(i===tp)return n.ALPHA;if(i===ep)return n.RGB;if(i===ai)return n.RGBA;if(i===np)return n.LUMINANCE;if(i===ip)return n.LUMINANCE_ALPHA;if(i===ko)return n.DEPTH_COMPONENT;if(i===Ko)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===sp)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===za||i===Ha||i===$a||i===Ga)if(r===Ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===za)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===za)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===$c||i===Gc||i===Vc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Hc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Wc||i===Xc)return r===Ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===qc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yc||i===jc||i===Kc||i===Zc||i===Jc||i===Qc||i===td||i===ed||i===nd||i===id||i===sd||i===od||i===rd||i===ad)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Yc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===td)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ed)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nd)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===id)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sd)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===od)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rd)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ad)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===ld||i===cd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Va)return r===Ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ld)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===op||i===dd||i===hd||i===ud)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Va)return o.COMPRESSED_RED_RGTC1_EXT;if(i===dd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ud)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Yw extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fi extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jw={type:"move"};class uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zw=`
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

}`;class Jw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new pn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ms({vertexShader:Kw,fragmentShader:Zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Al(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qw extends to{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,m=null;const _=new Jw,g=e.getContextAttributes();let p=null,M=null;const w=[],v=[],R=new _t;let E=null;const A=new Xn;A.viewport=new Ye;const I=new Xn;I.viewport=new Ye;const y=[A,I],x=new Yw;let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ut=w[Q];return ut===void 0&&(ut=new uc,w[Q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Q){let ut=w[Q];return ut===void 0&&(ut=new uc,w[Q]=ut),ut.getGripSpace()},this.getHand=function(Q){let ut=w[Q];return ut===void 0&&(ut=new uc,w[Q]=ut),ut.getHandSpace()};function N(Q){const ut=v.indexOf(Q.inputSource);if(ut===-1)return;const Ct=w[ut];Ct!==void 0&&(Ct.update(Q.inputSource,Q.frame,c||r),Ct.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<w.length;Q++){const ut=v[Q];ut!==null&&(v[Q]=null,w[Q].disconnect(ut))}T=null,U=null,_.reset(),t.setRenderTarget(p),f=null,u=null,h=null,s=null,M=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xs(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,Ct=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?Ko:ko,Ct=g.stencil?jo:Ws);const Wt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Xs(u.textureWidth,u.textureHeight,{format:ai,type:Yi,depthTexture:new xp(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(Q){for(let ut=0;ut<Q.removed.length;ut++){const Ct=Q.removed[ut],vt=v.indexOf(Ct);vt>=0&&(v[vt]=null,w[vt].disconnect(Ct))}for(let ut=0;ut<Q.added.length;ut++){const Ct=Q.added[ut];let vt=v.indexOf(Ct);if(vt===-1){for(let te=0;te<w.length;te++)if(te>=v.length){v.push(Ct),vt=te;break}else if(v[te]===null){v[te]=Ct,vt=te;break}if(vt===-1)break}const Wt=w[vt];Wt&&Wt.connect(Ct)}}const B=new O,j=new O;function W(Q,ut,Ct){B.setFromMatrixPosition(ut.matrixWorld),j.setFromMatrixPosition(Ct.matrixWorld);const vt=B.distanceTo(j),Wt=ut.projectionMatrix.elements,te=Ct.projectionMatrix.elements,Jt=Wt[14]/(Wt[10]-1),me=Wt[14]/(Wt[10]+1),rt=(Wt[9]+1)/Wt[5],at=(Wt[9]-1)/Wt[5],D=(Wt[8]-1)/Wt[0],Gt=(te[8]+1)/te[0],dt=Jt*D,Nt=Jt*Gt,wt=vt/(-D+Gt),Zt=wt*-D;if(ut.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Zt),Q.translateZ(wt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Wt[10]===-1)Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const It=Jt+wt,C=me+wt,b=dt-Zt,V=Nt+(vt-Zt),Z=rt*me/C*It,lt=at*me/C*It;Q.projectionMatrix.makePerspective(b,V,Z,lt,It,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,ut){ut===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ut.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ut=Q.near,Ct=Q.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(Ct=_.depthFar)),x.near=I.near=A.near=ut,x.far=I.far=A.far=Ct,(T!==x.near||U!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,U=x.far),A.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,x.layers.mask=A.layers.mask|I.layers.mask;const vt=Q.parent,Wt=x.cameras;ct(x,vt);for(let te=0;te<Wt.length;te++)ct(Wt[te],vt);Wt.length===2?W(x,A,I):x.projectionMatrix.copy(A.projectionMatrix),yt(Q,x,vt)};function yt(Q,ut,Ct){Ct===null?Q.matrix.copy(ut.matrixWorld):(Q.matrix.copy(Ct.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ut.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fd*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let Et=null;function kt(Q,ut){if(d=ut.getViewerPose(c||r),m=ut,d!==null){const Ct=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let vt=!1;Ct.length!==x.cameras.length&&(x.cameras.length=0,vt=!0);for(let te=0;te<Ct.length;te++){const Jt=Ct[te];let me=null;if(f!==null)me=f.getViewport(Jt);else{const at=h.getViewSubImage(u,Jt);me=at.viewport,te===0&&(t.setRenderTargetTextures(M,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(M))}let rt=y[te];rt===void 0&&(rt=new Xn,rt.layers.enable(te),rt.viewport=new Ye,y[te]=rt),rt.matrix.fromArray(Jt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Jt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(me.x,me.y,me.width,me.height),te===0&&(x.matrix.copy(rt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),vt===!0&&x.cameras.push(rt)}const Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")){const te=h.getDepthInformation(Ct[0]);te&&te.isValid&&te.texture&&_.init(t,te,s.renderState)}}for(let Ct=0;Ct<w.length;Ct++){const vt=v[Ct],Wt=w[Ct];vt!==null&&Wt!==void 0&&Wt.update(vt,ut,c||r)}Et&&Et(Q,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),m=null}const oe=new _p;oe.setAnimationLoop(kt),this.setAnimationLoop=function(Q){Et=Q},this.dispose=function(){}}}const Is=new Ai,tM=new fe;function eM(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,pp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),h(g,p)):p.isMeshPhongMaterial?(o(g,p),d(g,p)):p.isMeshStandardMaterial?(o(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),_(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),w=M.envMap,v=M.envMapRotation;w&&(g.envMap.value=w,Is.copy(v),Is.x*=-1,Is.y*=-1,Is.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),g.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(Is)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){const v=w.program;i.uniformBlockBinding(M,v)}function c(M,w){let v=s[M.id];v===void 0&&(m(M),v=d(M),s[M.id]=v,M.addEventListener("dispose",g));const R=w.program;i.updateUBOMapping(M,R);const E=t.render.frame;o[M.id]!==E&&(u(M),o[M.id]=E)}function d(M){const w=h();M.__bindingPointIndex=w;const v=n.createBuffer(),R=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,A=v.length;E<A;E++){const I=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,x=I.length;y<x;y++){const T=I[y];if(f(T,E,y,R)===!0){const U=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let L=0;L<N.length;L++){const B=N[L],j=_(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+k,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,v,R){const E=M.value,A=w+"_"+v;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{const I=R[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(M){const w=M.uniforms;let v=0;const R=16;for(let A=0,I=w.length;A<I;A++){const y=Array.isArray(w[A])?w[A]:[w[A]];for(let x=0,T=y.length;x<T;x++){const U=y[x],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,L=N.length;k<L;k++){const B=N[k],j=_(B),W=v%R,ct=W%j.boundary,yt=W+ct;v+=ct,yt!==0&&R-yt<j.storage&&(v+=R-yt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=j.storage}}}const E=v%R;return E>0&&(v+=R-E),M.__size=v,M.__cache={},this}function _(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){const w=M.target;w.removeEventListener("dispose",g);const v=r.indexOf(w.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class iM{constructor(t={}){const{canvas:e=Wg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=_s,this.toneMappingExposure=1;const v=this;let R=!1,E=0,A=0,I=null,y=-1,x=null;const T=new Ye,U=new Ye;let N=null;const k=new se(0);let L=0,B=e.width,j=e.height,W=1,ct=null,yt=null;const Et=new Ye(0,0,B,j),kt=new Ye(0,0,B,j);let oe=!1;const Q=new ah;let ut=!1,Ct=!1;const vt=new fe,Wt=new fe,te=new O,Jt=new Ye,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function at(){return I===null?W:1}let D=i;function Gt(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zd}`),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){const F="webgl2";if(D=Gt(F,S),D===null)throw Gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let dt,Nt,wt,Zt,It,C,b,V,Z,lt,tt,zt,bt,Lt,de,mt,Ft,Qt,q,J,ot,et,st,P;function Y(){dt=new lx(D),dt.init(),et=new qw(D,dt),Nt=new nx(D,dt,t,et),wt=new Vw(D,dt),Nt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Zt=new hx(D),It=new Cw,C=new Xw(D,dt,wt,It,Nt,et,Zt),b=new sx(v),V=new ax(v),Z=new v0(D),st=new tx(D,Z),lt=new cx(D,Z,Zt,st),tt=new fx(D,lt,Z,Zt),q=new ux(D,Nt,C),mt=new ix(It),zt=new Rw(v,b,V,dt,Nt,st,mt),bt=new eM(v,It),Lt=new Lw,de=new Fw(dt),Qt=new Qv(v,b,V,wt,tt,f,l),Ft=new $w(v,tt,Nt),P=new nM(D,Zt,Nt,wt),J=new ex(D,dt,Zt),ot=new dx(D,dt,Zt),Zt.programs=zt.programs,v.capabilities=Nt,v.extensions=dt,v.properties=It,v.renderLists=Lt,v.shadowMap=Ft,v.state=wt,v.info=Zt}Y();const $=new Qw(v,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=dt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=dt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(B,j,!1))},this.getSize=function(S){return S.set(B,j)},this.setSize=function(S,F,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,j=F,e.width=Math.floor(S*W),e.height=Math.floor(F*W),G===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(B*W,j*W).floor()},this.setDrawingBufferSize=function(S,F,G){B=S,j=F,W=G,e.width=Math.floor(S*G),e.height=Math.floor(F*G),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,F,G,X){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,F,G,X),wt.viewport(T.copy(Et).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(kt)},this.setScissor=function(S,F,G,X){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,F,G,X),wt.scissor(U.copy(kt).multiplyScalar(W).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){wt.setScissorTest(oe=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){yt=S},this.getClearColor=function(S){return S.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(S=!0,F=!0,G=!0){let X=0;if(S){let z=!1;if(I!==null){const ft=I.texture.format;z=ft===sh||ft===ih||ft===nh}if(z){const ft=I.texture.type,At=ft===Yi||ft===Ws||ft===Fr||ft===jo||ft===Qd||ft===th,Bt=Qt.getClearColor(),Ht=Qt.getClearAlpha(),Rt=Bt.r,Ot=Bt.g,Pt=Bt.b;At?(m[0]=Rt,m[1]=Ot,m[2]=Pt,m[3]=Ht,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Rt,_[1]=Ot,_[2]=Pt,_[3]=Ht,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),G&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Lt.dispose(),de.dispose(),It.dispose(),b.dispose(),V.dispose(),tt.dispose(),st.dispose(),P.dispose(),zt.dispose(),$.dispose(),$.removeEventListener("sessionstart",ee),$.removeEventListener("sessionend",we),pe.stop()};function H(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=Zt.autoReset,F=Ft.enabled,G=Ft.autoUpdate,X=Ft.needsUpdate,z=Ft.type;Y(),Zt.autoReset=S,Ft.enabled=F,Ft.autoUpdate=G,Ft.needsUpdate=X,Ft.type=z}function nt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function xt(S){const F=S.target;F.removeEventListener("dispose",xt),it(F)}function it(S){$t(S),It.remove(S)}function $t(S){const F=It.get(S).programs;F!==void 0&&(F.forEach(function(G){zt.releaseProgram(G)}),S.isShaderMaterial&&zt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,G,X,z,ft){F===null&&(F=me);const At=z.isMesh&&z.matrixWorld.determinant()<0,Bt=Yt(S,F,G,X,z);wt.setMaterial(X,At);let Ht=G.index,Rt=1;if(X.wireframe===!0){if(Ht=lt.getWireframeAttribute(G),Ht===void 0)return;Rt=2}const Ot=G.drawRange,Pt=G.attributes.position;let Kt=Ot.start*Rt,Ee=(Ot.start+Ot.count)*Rt;ft!==null&&(Kt=Math.max(Kt,ft.start*Rt),Ee=Math.min(Ee,(ft.start+ft.count)*Rt)),Ht!==null?(Kt=Math.max(Kt,0),Ee=Math.min(Ee,Ht.count)):Pt!=null&&(Kt=Math.max(Kt,0),Ee=Math.min(Ee,Pt.count));const Ce=Ee-Kt;if(Ce<0||Ce===1/0)return;st.setup(z,X,Bt,G,Ht);let Mn,Te=J;if(Ht!==null&&(Mn=Z.get(Ht),Te=ot,Te.setIndex(Mn)),z.isMesh)X.wireframe===!0?(wt.setLineWidth(X.wireframeLinewidth*at()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(z.isLine){let qt=X.linewidth;qt===void 0&&(qt=1),wt.setLineWidth(qt*at()),z.isLineSegments?Te.setMode(D.LINES):z.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else z.isPoints?Te.setMode(D.POINTS):z.isSprite&&Te.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Te.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const qt=z._multiDrawStarts,Ci=z._multiDrawCounts,Ae=z._multiDrawCount,Zn=Ht?Z.get(Ht).bytesPerElement:1,io=It.get(X).currentProgram.getUniforms();for(let Dn=0;Dn<Ae;Dn++)io.setValue(D,"_gl_DrawID",Dn),Te.render(qt[Dn]/Zn,Ci[Dn])}else if(z.isInstancedMesh)Te.renderInstances(Kt,Ce,z.count);else if(G.isInstancedBufferGeometry){const qt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ci=Math.min(G.instanceCount,qt);Te.renderInstances(Kt,Ce,Ci)}else Te.render(Kt,Ce)};function gt(S,F,G){S.transparent===!0&&S.side===Cn&&S.forceSinglePass===!1?(S.side=Pn,S.needsUpdate=!0,ht(S,F,G),S.side=qi,S.needsUpdate=!0,ht(S,F,G),S.side=Cn):ht(S,F,G)}this.compile=function(S,F,G=null){G===null&&(G=S),p=de.get(G),p.init(F),w.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==G&&S.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ft=z.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const Bt=ft[At];gt(Bt,G,z),X.add(Bt)}else gt(ft,G,z),X.add(ft)}),w.pop(),p=null,X},this.compileAsync=function(S,F,G=null){const X=this.compile(S,F,G);return new Promise(z=>{function ft(){if(X.forEach(function(At){It.get(At).currentProgram.isReady()&&X.delete(At)}),X.size===0){z(S);return}setTimeout(ft,10)}dt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Tt=null;function Vt(S){Tt&&Tt(S)}function ee(){pe.stop()}function we(){pe.start()}const pe=new _p;pe.setAnimationLoop(Vt),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(S){Tt=S,$.setAnimationLoop(S),S===null?pe.stop():pe.start()},$.addEventListener("sessionstart",ee),$.addEventListener("sessionend",we),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,F,I),p=de.get(S,w.length),p.init(F),w.push(p),Wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(Wt),Ct=this.localClippingEnabled,ut=mt.init(this.clippingPlanes,Ct),g=Lt.get(S,M.length),g.init(),M.push(g),$.enabled===!0&&$.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&Pe(ft,F,-1/0,v.sortObjects)}Pe(S,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ct,yt),rt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,rt&&Qt.addToRenderList(g,S),this.info.render.frame++,ut===!0&&mt.beginShadows();const G=p.state.shadowsArray;Ft.render(G,S,F),ut===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ft=F.cameras;if(z.length>0)for(let At=0,Bt=ft.length;At<Bt;At++){const Ht=ft[At];Xt(X,z,S,Ht)}rt&&Qt.render(S);for(let At=0,Bt=ft.length;At<Bt;At++){const Ht=ft[At];_e(g,S,Ht,Ht.viewport)}}else z.length>0&&Xt(X,z,S,F),rt&&Qt.render(S),_e(g,S,F);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,F),st.resetDefaultState(),y=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],ut===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Pe(S,F,G,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){X&&Jt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Wt);const At=tt.update(S),Bt=S.material;Bt.visible&&g.push(S,At,Bt,G,Jt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Q.intersectsObject(S))){const At=tt.update(S),Bt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Jt.copy(S.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Jt.copy(At.boundingSphere.center)),Jt.applyMatrix4(S.matrixWorld).applyMatrix4(Wt)),Array.isArray(Bt)){const Ht=At.groups;for(let Rt=0,Ot=Ht.length;Rt<Ot;Rt++){const Pt=Ht[Rt],Kt=Bt[Pt.materialIndex];Kt&&Kt.visible&&g.push(S,At,Kt,G,Jt.z,Pt)}}else Bt.visible&&g.push(S,At,Bt,G,Jt.z,null)}}const ft=S.children;for(let At=0,Bt=ft.length;At<Bt;At++)Pe(ft[At],F,G,X)}function _e(S,F,G,X){const z=S.opaque,ft=S.transmissive,At=S.transparent;p.setupLightsView(G),ut===!0&&mt.setGlobalState(v.clippingPlanes,G),X&&wt.viewport(T.copy(X)),z.length>0&&ge(z,F,G),ft.length>0&&ge(ft,F,G),At.length>0&&ge(At,F,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Xt(S,F,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Xs(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ta:Yi,minFilter:Bs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const ft=p.state.transmissionRenderTarget[X.id],At=X.viewport||T;ft.setSize(At.z,At.w);const Bt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(k),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Qt.render(G);const Ht=v.toneMapping;v.toneMapping=_s;const Rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ut===!0&&mt.setGlobalState(v.clippingPlanes,X),ge(S,G,X),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Pt=0,Kt=F.length;Pt<Kt;Pt++){const Ee=F[Pt],Ce=Ee.object,Mn=Ee.geometry,Te=Ee.material,qt=Ee.group;if(Te.side===Cn&&Ce.layers.test(X.layers)){const Ci=Te.side;Te.side=Pn,Te.needsUpdate=!0,ve(Ce,G,X,Mn,Te,qt),Te.side=Ci,Te.needsUpdate=!0,Ot=!0}}Ot===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}v.setRenderTarget(Bt),v.setClearColor(k,L),Rt!==void 0&&(X.viewport=Rt),v.toneMapping=Ht}function ge(S,F,G){const X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ft=S.length;z<ft;z++){const At=S[z],Bt=At.object,Ht=At.geometry,Rt=X===null?At.material:X,Ot=At.group;Bt.layers.test(G.layers)&&ve(Bt,F,G,Ht,Rt,Ot)}}function ve(S,F,G,X,z,ft){S.onBeforeRender(v,F,G,X,z,ft),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,F,G,X,S,ft),z.transparent===!0&&z.side===Cn&&z.forceSinglePass===!1?(z.side=Pn,z.needsUpdate=!0,v.renderBufferDirect(G,F,X,z,S,ft),z.side=qi,z.needsUpdate=!0,v.renderBufferDirect(G,F,X,z,S,ft),z.side=Cn):v.renderBufferDirect(G,F,X,z,S,ft),S.onAfterRender(v,F,G,X,z,ft)}function ht(S,F,G){F.isScene!==!0&&(F=me);const X=It.get(S),z=p.state.lights,ft=p.state.shadowsArray,At=z.state.version,Bt=zt.getParameters(S,z.state,ft,F,G),Ht=zt.getProgramCacheKey(Bt);let Rt=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?V:b).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",xt),Rt=new Map,X.programs=Rt);let Ot=Rt.get(Ht);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===At)return he(S,Bt),Ot}else Bt.uniforms=zt.getUniforms(S),S.onBeforeCompile(Bt,v),Ot=zt.acquireProgram(Bt,Ht),Rt.set(Ht,Ot),X.uniforms=Bt.uniforms;const Pt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=mt.uniform),he(S,Bt),X.needsLights=re(S),X.lightsStateVersion=At,X.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Mt(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Xa.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function he(S,F){const G=It.get(S);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Yt(S,F,G,X,z){F.isScene!==!0&&(F=me),C.resetTextureUnits();const ft=F.fog,At=X.isMeshStandardMaterial?F.environment:null,Bt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:or,Ht=(X.isMeshStandardMaterial?V:b).get(X.envMap||At),Rt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ot=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,Ee=!!G.morphAttributes.color;let Ce=_s;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ce=v.toneMapping);const Mn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Te=Mn!==void 0?Mn.length:0,qt=It.get(X),Ci=p.state.lights;if(ut===!0&&(Ct===!0||S!==x)){const $n=S===x&&X.id===y;mt.setState(X,S,$n)}let Ae=!1;X.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ci.state.version||qt.outputColorSpace!==Bt||z.isBatchedMesh&&qt.batching===!1||!z.isBatchedMesh&&qt.batching===!0||z.isBatchedMesh&&qt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&qt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&qt.instancing===!1||!z.isInstancedMesh&&qt.instancing===!0||z.isSkinnedMesh&&qt.skinning===!1||!z.isSkinnedMesh&&qt.skinning===!0||z.isInstancedMesh&&qt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&qt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&qt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&qt.instancingMorph===!1&&z.morphTexture!==null||qt.envMap!==Ht||X.fog===!0&&qt.fog!==ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==mt.numPlanes||qt.numIntersection!==mt.numIntersection)||qt.vertexAlphas!==Rt||qt.vertexTangents!==Ot||qt.morphTargets!==Pt||qt.morphNormals!==Kt||qt.morphColors!==Ee||qt.toneMapping!==Ce||qt.morphTargetsCount!==Te)&&(Ae=!0):(Ae=!0,qt.__version=X.version);let Zn=qt.currentProgram;Ae===!0&&(Zn=ht(X,F,z));let io=!1,Dn=!1,dr=!1;const De=Zn.getUniforms(),di=qt.uniforms;if(wt.useProgram(Zn.program)&&(io=!0,Dn=!0,dr=!0),X.id!==y&&(y=X.id,Dn=!0),io||x!==S){wt.buffers.depth.getReversed()?(vt.copy(S.projectionMatrix),qg(vt),Yg(vt),De.setValue(D,"projectionMatrix",vt)):De.setValue(D,"projectionMatrix",S.projectionMatrix),De.setValue(D,"viewMatrix",S.matrixWorldInverse);const Ki=De.map.cameraPosition;Ki!==void 0&&Ki.setValue(D,te.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&De.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Dn=!0,dr=!0)}if(z.isSkinnedMesh){De.setOptional(D,z,"bindMatrix"),De.setOptional(D,z,"bindMatrixInverse");const $n=z.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),De.setValue(D,"boneTexture",$n.boneTexture,C))}z.isBatchedMesh&&(De.setOptional(D,z,"batchingTexture"),De.setValue(D,"batchingTexture",z._matricesTexture,C),De.setOptional(D,z,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",z._indirectTexture,C),De.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",z._colorsTexture,C));const hr=G.morphAttributes;if((hr.position!==void 0||hr.normal!==void 0||hr.color!==void 0)&&q.update(z,G,Zn),(Dn||qt.receiveShadow!==z.receiveShadow)&&(qt.receiveShadow=z.receiveShadow,De.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(di.envMap.value=Ht,di.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(di.envMapIntensity.value=F.environmentIntensity),Dn&&(De.setValue(D,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Ut(di,dr),ft&&X.fog===!0&&bt.refreshFogUniforms(di,ft),bt.refreshMaterialUniforms(di,X,W,j,p.state.transmissionRenderTarget[S.id]),Xa.upload(D,Mt(qt),di,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xa.upload(D,Mt(qt),di,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&De.setValue(D,"center",z.center),De.setValue(D,"modelViewMatrix",z.modelViewMatrix),De.setValue(D,"normalMatrix",z.normalMatrix),De.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const $n=X.uniformsGroups;for(let Ki=0,Zi=$n.length;Ki<Zi;Ki++){const Ph=$n[Ki];P.update(Ph,Zn),P.bind(Ph,Zn)}}return Zn}function Ut(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function re(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,F,G){It.get(S.texture).__webglTexture=F,It.get(S.depthTexture).__webglTexture=G;const X=It.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const G=It.get(S);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,G=0){I=S,E=F,A=G;let X=!0,z=null,ft=!1,At=!1;if(S){const Ht=It.get(S);if(Ht.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Ht.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(Ht.__hasExternalTextures)C.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pt=S.depthTexture;if(Ht.__boundDepthTexture!==Pt){if(Pt!==null&&It.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}const Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(At=!0);const Ot=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?z=Ot[F][G]:z=Ot[F],ft=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?z=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[G]:z=Ot,T.copy(S.viewport),U.copy(S.scissor),N=S.scissorTest}else T.copy(Et).multiplyScalar(W).floor(),U.copy(kt).multiplyScalar(W).floor(),N=oe;if(wt.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&wt.drawBuffers(S,z),wt.viewport(T),wt.scissor(U),wt.setScissorTest(N),ft){const Ht=It.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ht.__webglTexture,G)}else if(At){const Ht=It.get(S.texture),Rt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,G||0,Rt)}y=-1},this.readRenderTargetPixels=function(S,F,G,X,z,ft,At){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Bt=Bt[At]),Bt){wt.bindFramebuffer(D.FRAMEBUFFER,Bt);try{const Ht=S.texture,Rt=Ht.format,Ot=Ht.type;if(!Nt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&G>=0&&G<=S.height-z&&D.readPixels(F,G,X,z,et.convert(Rt),et.convert(Ot),ft)}finally{const Ht=I!==null?It.get(I).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(S,F,G,X,z,ft,At){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Bt=Bt[At]),Bt){const Ht=S.texture,Rt=Ht.format,Ot=Ht.type;if(!Nt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-X&&G>=0&&G<=S.height-z){wt.bindFramebuffer(D.FRAMEBUFFER,Bt);const Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(F,G,X,z,et.convert(Rt),et.convert(Ot),0);const Kt=I!==null?It.get(I).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Kt);const Ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xg(D,Ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.deleteBuffer(Pt),D.deleteSync(Ee),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,G=0){S.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const X=Math.pow(2,-G),z=Math.floor(S.image.width*X),ft=Math.floor(S.image.height*X),At=F!==null?F.x:0,Bt=F!==null?F.y:0;C.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,At,Bt,z,ft),wt.unbindTexture()},this.copyTextureToTexture=function(S,F,G=null,X=null,z=0){S.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],F=arguments[2],z=arguments[3]||0,G=null);let ft,At,Bt,Ht,Rt,Ot,Pt,Kt,Ee;const Ce=S.isCompressedTexture?S.mipmaps[z]:S.image;G!==null?(ft=G.max.x-G.min.x,At=G.max.y-G.min.y,Bt=G.isBox3?G.max.z-G.min.z:1,Ht=G.min.x,Rt=G.min.y,Ot=G.isBox3?G.min.z:0):(ft=Ce.width,At=Ce.height,Bt=Ce.depth||1,Ht=0,Rt=0,Ot=0),X!==null?(Pt=X.x,Kt=X.y,Ee=X.z):(Pt=0,Kt=0,Ee=0);const Mn=et.convert(F.format),Te=et.convert(F.type);let qt;F.isData3DTexture?(C.setTexture3D(F,0),qt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),qt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),qt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const Ci=D.getParameter(D.UNPACK_ROW_LENGTH),Ae=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zn=D.getParameter(D.UNPACK_SKIP_PIXELS),io=D.getParameter(D.UNPACK_SKIP_ROWS),Dn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ce.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);const dr=S.isDataArrayTexture||S.isData3DTexture,De=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const di=It.get(S),hr=It.get(F),$n=It.get(di.__renderTarget),Ki=It.get(hr.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,$n.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Zi=0;Zi<Bt;Zi++)dr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(S).__webglTexture,z,Ot+Zi),S.isDepthTexture?(De&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(F).__webglTexture,z,Ee+Zi),D.blitFramebuffer(Ht,Rt,ft,At,Pt,Kt,ft,At,D.DEPTH_BUFFER_BIT,D.NEAREST)):De?D.copyTexSubImage3D(qt,z,Pt,Kt,Ee+Zi,Ht,Rt,ft,At):D.copyTexSubImage2D(qt,z,Pt,Kt,Ee+Zi,Ht,Rt,ft,At);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else De?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(qt,z,Pt,Kt,Ee,ft,At,Bt,Mn,Te,Ce.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(qt,z,Pt,Kt,Ee,ft,At,Bt,Mn,Ce.data):D.texSubImage3D(qt,z,Pt,Kt,Ee,ft,At,Bt,Mn,Te,Ce):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Pt,Kt,ft,At,Mn,Te,Ce.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Pt,Kt,Ce.width,Ce.height,Mn,Ce.data):D.texSubImage2D(D.TEXTURE_2D,z,Pt,Kt,ft,At,Mn,Te,Ce);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ci),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zn),D.pixelStorei(D.UNPACK_SKIP_ROWS,io),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dn),z===0&&F.generateMipmaps&&D.generateMipmap(qt),wt.unbindTexture()},this.copyTextureToTexture3D=function(S,F,G=null,X=null,z=0){return S.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,S=arguments[2],F=arguments[3],z=arguments[4]||0),Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,G,X,z)},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,wt.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}class ch{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=i}clone(){return new ch(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sM extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class oM extends pn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=zn,d=zn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zu extends ci{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Mo=new fe,Hu=new fe,Ta=[],$u=new Ss,rM=new fe,vr=new jt,xr=new ea;class fc extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mo),$u.copy(t.boundingBox).applyMatrix4(Mo),this.boundingBox.union($u)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ea),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mo),xr.copy(t.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),t.ray.intersectsSphere(xr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Mo),Hu.multiplyMatrices(i,Mo),vr.matrixWorld=Hu,vr.raycast(t,Ta);for(let r=0,a=Ta.length;r<a;r++){const l=Ta[r];l.instanceId=o,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oM(new Float32Array(s*this.count),s,this.count,eh,vi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ei extends pn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const d=i[s],u=i[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new _t:new O);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new O,s=[],o=[],r=[],a=new O,l=new fe;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new O)}o[0]=new O,r[0]=new O;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(dn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(dn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let m=1;m<=t;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dh extends Ri{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class aM extends dh{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function hh(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let u=(r-o)/c-(a-o)/(c+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+h)+(l-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Aa=new O,pc=new hh,mc=new hh,gc=new hh;class lM extends Ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%o]:(Aa.subVectors(s[0],s[1]).add(s[0]),c=Aa);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Aa.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),pc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,m,_,g),mc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,m,_,g),gc.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,m,_,g)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),mc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),gc.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(pc.calc(l),mc.calc(l),gc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gu(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function cM(n,t){const e=1-n;return e*e*t}function dM(n,t){return 2*(1-n)*n*t}function hM(n,t){return n*n*t}function Pr(n,t,e,i){return cM(n,t)+dM(n,e)+hM(n,i)}function uM(n,t){const e=1-n;return e*e*e*t}function fM(n,t){const e=1-n;return 3*e*e*n*t}function pM(n,t){return 3*(1-n)*n*n*t}function mM(n,t){return n*n*n*t}function Dr(n,t,e,i,s){return uM(n,t)+fM(n,e)+pM(n,i)+mM(n,s)}class Sp extends Ri{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Dr(t,s.x,o.x,r.x,a.x),Dr(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gM extends Ri{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Dr(t,s.x,o.x,r.x,a.x),Dr(t,s.y,o.y,r.y,a.y),Dr(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ep extends Ri{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _M extends Ri{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends Ri{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Pr(t,s.x,o.x,r.x),Pr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vM extends Ri{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Pr(t,s.x,o.x,r.x),Pr(t,s.y,o.y,r.y),Pr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(Gu(a,l.x,c.x,d.x,h.x),Gu(a,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var md=Object.freeze({__proto__:null,ArcCurve:aM,CatmullRomCurve3:lM,CubicBezierCurve:Sp,CubicBezierCurve3:gM,EllipseCurve:dh,LineCurve:Ep,LineCurve3:_M,QuadraticBezierCurve:Tp,QuadraticBezierCurve3:vM,SplineCurve:Ap});class xM extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new md[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new md[s.type]().fromJSON(s))}return this}}class gd extends xM{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ep(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Tp(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Sp(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Ap(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new dh(t,e,i,s,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uh extends gn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new O,d=new _t;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Os extends gn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let m=0;const _=[],g=i/2;let p=0;M(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function M(){const v=new O,R=new O;let E=0;const A=(e-t)/i;for(let I=0;I<=o;I++){const y=[],x=I/o,T=x*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,k=N*l+a,L=Math.sin(k),B=Math.cos(k);R.x=T*L,R.y=-x*i+g,R.z=T*B,h.push(R.x,R.y,R.z),v.set(L,A,B).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-x),y.push(m++)}_.push(y)}for(let I=0;I<s;I++)for(let y=0;y<o;y++){const x=_[y][I],T=_[y+1][I],U=_[y+1][I+1],N=_[y][I+1];(t>0||y!==0)&&(d.push(x,T,N),E+=3),(e>0||y!==o-1)&&(d.push(T,U,N),E+=3)}c.addGroup(p,E,0),p+=E}function w(v){const R=m,E=new _t,A=new O;let I=0;const y=v===!0?t:e,x=v===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*x,0),u.push(0,x,0),f.push(.5,.5),m++;const T=m;for(let U=0;U<=s;U++){const k=U/s*l+a,L=Math.cos(k),B=Math.sin(k);A.x=y*B,A.y=g*x,A.z=y*L,h.push(A.x,A.y,A.z),u.push(0,x,0),E.x=L*.5+.5,E.y=B*.5*x+.5,f.push(E.x,E.y),m++}for(let U=0;U<s;U++){const N=R+U,k=T+U;v===!0?d.push(k,k+1,N):d.push(k+1,k,N),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cl extends gd{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new gd().fromJSON(s))}return this}}const wM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Rp(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,d,h,u,f;if(i&&(o=EM(n,t,o,e)),n.length>80*e){a=c=n[0],l=d=n[1];for(let m=e;m<s;m+=e)h=n[m],u=n[m+1],h<a&&(a=h),u<l&&(l=u),h>c&&(c=h),u>d&&(d=u);f=Math.max(c-a,d-l),f=f!==0?32767/f:0}return kr(o,r,e,a,l,f,0),r}};function Rp(n,t,e,i,s){let o,r;if(s===OM(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Vu(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Vu(o,n[o],n[o+1],r);return r&&Il(r,r.next)&&(zr(r),r=r.next),r}function Ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Il(e,e.next)||qe(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function kr(n,t,e,i,s,o,r){if(!n)return;!r&&o&&IM(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?yM(n,i,s,o):MM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),zr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=bM(Ys(n),t,e),kr(n,t,e,i,s,o,2)):r===2&&SM(n,t,e,i,s,o):kr(Ys(n),t,e,i,s,o,1);break}}}function MM(n){const t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,d=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=d&&m.x<=u&&m.y>=h&&m.y<=f&&Ao(s,a,o,l,r,c,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yM(n,t,e,i){const s=n.prev,o=n,r=n.next;if(qe(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,d=s.y,h=o.y,u=r.y,f=a<l?a<c?a:c:l<c?l:c,m=d<h?d<u?d:u:h<u?h:u,_=a>l?a>c?a:c:l>c?l:c,g=d>h?d>u?d:u:h>u?h:u,p=_d(f,m,t,e,i),M=_d(_,g,t,e,i);let w=n.prevZ,v=n.nextZ;for(;w&&w.z>=p&&v&&v.z<=M;){if(w.x>=f&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==r&&Ao(a,d,l,h,c,u,w.x,w.y)&&qe(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&Ao(a,d,l,h,c,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==r&&Ao(a,d,l,h,c,u,w.x,w.y)&&qe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&Ao(a,d,l,h,c,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function bM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!Il(s,o)&&Cp(s,i,i.next,o)&&Br(s,o)&&Br(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),zr(i),zr(i.next),i=n=o),i=i.next}while(i!==n);return Ys(i)}function SM(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&DM(r,a)){let l=Ip(r,a);r=Ys(r,r.next),l=Ys(l,l.next),kr(r,t,e,i,s,o,0),kr(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function EM(n,t,e,i){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=Rp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(PM(c));for(s.sort(TM),o=0;o<s.length;o++)e=AM(s[o],e);return e}function TM(n,t){return n.x-t.x}function AM(n,t){const e=RM(n,t);if(!e)return t;const i=Ip(e,n);return Ys(i,i.next),Ys(e,e.next)}function RM(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Ao(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),Br(e,n)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&CM(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function CM(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function IM(n,t,e,i){let s=n;do s.z===0&&(s.z=_d(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,LM(s)}function LM(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function _d(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function PM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ao(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function DM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!UM(n,t)&&(Br(n,t)&&Br(t,n)&&NM(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||Il(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Il(n,t){return n.x===t.x&&n.y===t.y}function Cp(n,t,e,i){const s=Ca(qe(n,t,e)),o=Ca(qe(n,t,i)),r=Ca(qe(e,i,n)),a=Ca(qe(e,i,t));return!!(s!==o&&r!==a||s===0&&Ra(n,e,t)||o===0&&Ra(n,i,t)||r===0&&Ra(e,n,i)||a===0&&Ra(e,t,i))}function Ra(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ca(n){return n>0?1:n<0?-1:0}function UM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Cp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Br(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function NM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ip(n,t){const e=new vd(n.i,n.x,n.y),i=new vd(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Vu(n,t,e,i){const s=new vd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vd(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function OM(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class vs{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return vs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Wu(t),Xu(i,t);let r=t.length;e.forEach(Wu);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Xu(i,e[l]);const a=wM.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Wu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ur extends gn{constructor(t=new Cl([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:FM;let w,v=!1,R,E,A,I;p&&(w=p.getSpacedPoints(d),v=!0,u=!1,R=p.computeFrenetFrames(d,!1),E=new O,A=new O,I=new O),u||(g=0,f=0,m=0,_=0);const y=a.extractPoints(c);let x=y.shape;const T=y.holes;if(!vs.isClockWise(x)){x=x.reverse();for(let rt=0,at=T.length;rt<at;rt++){const D=T[rt];vs.isClockWise(D)&&(T[rt]=D.reverse())}}const N=vs.triangulateShape(x,T),k=x;for(let rt=0,at=T.length;rt<at;rt++){const D=T[rt];x=x.concat(D)}function L(rt,at,D){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(at,D)}const B=x.length,j=N.length;function W(rt,at,D){let Gt,dt,Nt;const wt=rt.x-at.x,Zt=rt.y-at.y,It=D.x-rt.x,C=D.y-rt.y,b=wt*wt+Zt*Zt,V=wt*C-Zt*It;if(Math.abs(V)>Number.EPSILON){const Z=Math.sqrt(b),lt=Math.sqrt(It*It+C*C),tt=at.x-Zt/Z,zt=at.y+wt/Z,bt=D.x-C/lt,Lt=D.y+It/lt,de=((bt-tt)*C-(Lt-zt)*It)/(wt*C-Zt*It);Gt=tt+wt*de-rt.x,dt=zt+Zt*de-rt.y;const mt=Gt*Gt+dt*dt;if(mt<=2)return new _t(Gt,dt);Nt=Math.sqrt(mt/2)}else{let Z=!1;wt>Number.EPSILON?It>Number.EPSILON&&(Z=!0):wt<-Number.EPSILON?It<-Number.EPSILON&&(Z=!0):Math.sign(Zt)===Math.sign(C)&&(Z=!0),Z?(Gt=-Zt,dt=wt,Nt=Math.sqrt(b)):(Gt=wt,dt=Zt,Nt=Math.sqrt(b/2))}return new _t(Gt/Nt,dt/Nt)}const ct=[];for(let rt=0,at=k.length,D=at-1,Gt=rt+1;rt<at;rt++,D++,Gt++)D===at&&(D=0),Gt===at&&(Gt=0),ct[rt]=W(k[rt],k[D],k[Gt]);const yt=[];let Et,kt=ct.concat();for(let rt=0,at=T.length;rt<at;rt++){const D=T[rt];Et=[];for(let Gt=0,dt=D.length,Nt=dt-1,wt=Gt+1;Gt<dt;Gt++,Nt++,wt++)Nt===dt&&(Nt=0),wt===dt&&(wt=0),Et[Gt]=W(D[Gt],D[Nt],D[wt]);yt.push(Et),kt=kt.concat(Et)}for(let rt=0;rt<g;rt++){const at=rt/g,D=f*Math.cos(at*Math.PI/2),Gt=m*Math.sin(at*Math.PI/2)+_;for(let dt=0,Nt=k.length;dt<Nt;dt++){const wt=L(k[dt],ct[dt],Gt);vt(wt.x,wt.y,-D)}for(let dt=0,Nt=T.length;dt<Nt;dt++){const wt=T[dt];Et=yt[dt];for(let Zt=0,It=wt.length;Zt<It;Zt++){const C=L(wt[Zt],Et[Zt],Gt);vt(C.x,C.y,-D)}}}const oe=m+_;for(let rt=0;rt<B;rt++){const at=u?L(x[rt],kt[rt],oe):x[rt];v?(A.copy(R.normals[0]).multiplyScalar(at.x),E.copy(R.binormals[0]).multiplyScalar(at.y),I.copy(w[0]).add(A).add(E),vt(I.x,I.y,I.z)):vt(at.x,at.y,0)}for(let rt=1;rt<=d;rt++)for(let at=0;at<B;at++){const D=u?L(x[at],kt[at],oe):x[at];v?(A.copy(R.normals[rt]).multiplyScalar(D.x),E.copy(R.binormals[rt]).multiplyScalar(D.y),I.copy(w[rt]).add(A).add(E),vt(I.x,I.y,I.z)):vt(D.x,D.y,h/d*rt)}for(let rt=g-1;rt>=0;rt--){const at=rt/g,D=f*Math.cos(at*Math.PI/2),Gt=m*Math.sin(at*Math.PI/2)+_;for(let dt=0,Nt=k.length;dt<Nt;dt++){const wt=L(k[dt],ct[dt],Gt);vt(wt.x,wt.y,h+D)}for(let dt=0,Nt=T.length;dt<Nt;dt++){const wt=T[dt];Et=yt[dt];for(let Zt=0,It=wt.length;Zt<It;Zt++){const C=L(wt[Zt],Et[Zt],Gt);v?vt(C.x,C.y+w[d-1].y,w[d-1].x+D):vt(C.x,C.y,h+D)}}}Q(),ut();function Q(){const rt=s.length/3;if(u){let at=0,D=B*at;for(let Gt=0;Gt<j;Gt++){const dt=N[Gt];Wt(dt[2]+D,dt[1]+D,dt[0]+D)}at=d+g*2,D=B*at;for(let Gt=0;Gt<j;Gt++){const dt=N[Gt];Wt(dt[0]+D,dt[1]+D,dt[2]+D)}}else{for(let at=0;at<j;at++){const D=N[at];Wt(D[2],D[1],D[0])}for(let at=0;at<j;at++){const D=N[at];Wt(D[0]+B*d,D[1]+B*d,D[2]+B*d)}}i.addGroup(rt,s.length/3-rt,0)}function ut(){const rt=s.length/3;let at=0;Ct(k,at),at+=k.length;for(let D=0,Gt=T.length;D<Gt;D++){const dt=T[D];Ct(dt,at),at+=dt.length}i.addGroup(rt,s.length/3-rt,1)}function Ct(rt,at){let D=rt.length;for(;--D>=0;){const Gt=D;let dt=D-1;dt<0&&(dt=rt.length-1);for(let Nt=0,wt=d+g*2;Nt<wt;Nt++){const Zt=B*Nt,It=B*(Nt+1),C=at+Gt+Zt,b=at+dt+Zt,V=at+dt+It,Z=at+Gt+It;te(C,b,V,Z)}}}function vt(rt,at,D){l.push(rt),l.push(at),l.push(D)}function Wt(rt,at,D){Jt(rt),Jt(at),Jt(D);const Gt=s.length/3,dt=M.generateTopUV(i,s,Gt-3,Gt-2,Gt-1);me(dt[0]),me(dt[1]),me(dt[2])}function te(rt,at,D,Gt){Jt(rt),Jt(at),Jt(Gt),Jt(at),Jt(D),Jt(Gt);const dt=s.length/3,Nt=M.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);me(Nt[0]),me(Nt[1]),me(Nt[3]),me(Nt[1]),me(Nt[2]),me(Nt[3])}function Jt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function me(rt){o.push(rt.x),o.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return kM(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new md[s.type]().fromJSON(s)),new Ur(i,t.options)}}const FM={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new _t(o,r),new _t(a,l),new _t(c,d)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(a-d)<Math.abs(r-c)?[new _t(r,1-l),new _t(c,1-h),new _t(u,1-m),new _t(_,1-p)]:[new _t(a,1-l),new _t(d,1-h),new _t(f,1-m),new _t(g,1-p)]}};function kM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fh extends gn{constructor(t=new Cl([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(r,2));function c(d){const h=s.length/3,u=d.extractPoints(e);let f=u.shape;const m=u.holes;vs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];vs.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=vs.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){const M=f[g];s.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){const M=_[g],w=M[0]+h,v=M[1]+h,R=M[2]+h;i.push(w,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return BM(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new fh(i,t.curveSegments)}}function BM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ro extends gn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new O,u=new O,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const M=[],w=p/i;let v=0;p===0&&r===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const E=R/e;h.x=-t*Math.cos(s+E*o)*Math.sin(r+w*a),h.y=t*Math.cos(r+w*a),h.z=t*Math.sin(s+E*o)*Math.sin(r+w*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(E+v,1-w),M.push(c++)}d.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const w=d[p][M+1],v=d[p][M],R=d[p+1][M],E=d[p+1][M+1];(p!==0||r>0)&&f.push(w,v,E),(p!==i-1||l<Math.PI)&&f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ph extends gn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],d=new O,h=new O,u=new O;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){const _=m/s*o,g=f/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;r.push(_,g,M),r.push(g,p,M)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ph(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class le extends na{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rp,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lp extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zM extends Lp{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _c=new fe,qu=new O,Yu=new O;class HM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yu),e.updateMatrixWorld(),_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class $M extends HM{constructor(){super(new vp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pp extends Lp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new $M}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ju=new fe;class GM{constructor(t,e,i=0,s=1/0){this.ray=new oh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new rh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(t,e=!0,i=[]){return xd(t,this,i,e),i.sort(Ku),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)xd(t[s],this,i,e);return i.sort(Ku),i}}function Ku(n,t){return n.distance-t.distance}function xd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)xd(o[r],t,e,!0)}}class Zu{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(dn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class VM extends to{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zd);const Ju={type:"change"},mh={type:"start"},Dp={type:"end"},Ia=new oh,Qu=new ii,WM=Math.cos(70*Vg.DEG2RAD),tn=new O,bn=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vc=1e-6;class XM extends VM{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oo.ROTATE,MIDDLE:Oo.DOLLY,RIGHT:Oo.PAN},this.touches={ONE:Eo.ROTATE,TWO:Eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new qs,this._lastTargetPosition=new O,this._quat=new qs().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zu,this._sphericalDelta=new Zu,this._scale=1,this._panOffset=new O,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new O,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=YM.bind(this),this._onPointerDown=qM.bind(this),this._onPointerUp=jM.bind(this),this._onContextMenu=ny.bind(this),this._onMouseWheel=JM.bind(this),this._onKeyDown=QM.bind(this),this._onTouchStart=ty.bind(this),this._onTouchMove=ey.bind(this),this._onMouseDown=KM.bind(this),this._onMouseMove=ZM.bind(this),this._interceptControlDown=iy.bind(this),this._interceptControlUp=sy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ju),this.update(),this.state=Le.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=tn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ia.origin.copy(this.object.position),Ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ia.direction))<WM?this.object.lookAt(this.target):(Qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ia.intersectPlane(Qu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>vc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vc||this._lastTargetPosition.distanceToSquared(this.target)>vc?(this.dispatchEvent(Ju),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;tn.copy(s).sub(this.target);let o=tn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function qM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function YM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dp),this.state=Le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function KM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Le.DOLLY;break;case Oo.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}break;case Oo.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(mh)}function ZM(n){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function JM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(n.preventDefault(),this.dispatchEvent(mh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Dp))}function QM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function ty(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Eo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Le.TOUCH_ROTATE;break;case Eo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case Eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Le.TOUCH_DOLLY_PAN;break;case Eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(mh)}function ey(n){switch(this._trackPointer(n),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Le.NONE}}function ny(n){this.enabled!==!1&&n.preventDefault()}function iy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class oy extends cn{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new _t(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const yo=new O,tf=new fe,ef=new fe,nf=new O,sf=new O;class ry{constructor(t={}){const e=this;let i,s,o,r;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(m,_){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),tf.copy(_.matrixWorldInverse),ef.multiplyMatrices(_.projectionMatrix,tf),d(m,m,_),f(m)},this.setSize=function(m,_){i=m,s=_,o=i/2,r=s/2,l.style.width=m+"px",l.style.height=_+"px"};function c(m){m.isCSS2DObject&&(m.element.style.display="none");for(let _=0,g=m.children.length;_<g;_++)c(m.children[_])}function d(m,_,g){if(m.visible===!1){c(m);return}if(m.isCSS2DObject){yo.setFromMatrixPosition(m.matrixWorld),yo.applyMatrix4(ef);const p=yo.z>=-1&&yo.z<=1&&m.layers.test(g.layers)===!0,M=m.element;M.style.display=p===!0?"":"none",p===!0&&(m.onBeforeRender(e,_,g),M.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(yo.x*o+o)+"px,"+(-yo.y*r+r)+"px)",M.parentNode!==l&&l.appendChild(M),m.onAfterRender(e,_,g));const w={distanceToCameraSquared:h(g,m)};a.objects.set(m,w)}for(let p=0,M=m.children.length;p<M;p++)d(m.children[p],_,g)}function h(m,_){return nf.setFromMatrixPosition(m.matrixWorld),sf.setFromMatrixPosition(_.matrixWorld),nf.distanceToSquared(sf)}function u(m){const _=[];return m.traverseVisible(function(g){g.isCSS2DObject&&_.push(g)}),_}function f(m){const _=u(m).sort(function(p,M){if(p.renderOrder!==M.renderOrder)return M.renderOrder-p.renderOrder;const w=a.objects.get(p).distanceToCameraSquared,v=a.objects.get(M).distanceToCameraSquared;return w-v}),g=_.length;for(let p=0,M=_.length;p<M;p++)_[p].element.style.zIndex=g-p}}}const Ke=1/25.4,Qe=n=>Math.round(n*100)/100,Hr=150*Ke,il=["Hartwell","Foxton","Kilworth","Brampton","Harrington"],xi={loglap:{label:"22mm Loglap",note:"Horizontal boards, hand painted",record:"22mm Loglap",colours:"paint"},heavy:{label:"15mm Heavy Duty",note:"Vertical boards, hand painted",record:"Heavy Duty T&G",colours:"paint"},cedar:{label:"Cedar",note:"Vertical boards, UV clear coat",record:"Western Red Cedar",colours:null},composite:{label:"Composite",note:"Vertical boards, colour through",record:"Composite",colours:"composite"}},Hi={essential:{label:"Essential",laminate:!1,includes:n=>["Fully insulated walls, roof and floor","EPDM rubber roof",...n==="composite"?[]:[n==="cedar"?"UV protective clear coat applied":"Hand painted finish"],"Timber lined inside"]},plus:{label:"Plus",laminate:!0,includes:()=>["Everything in Essential","Wall mounted electrical package","Laminate flooring"]},ultimate:{label:"Ultimate",laminate:!0,includes:()=>["Everything in Essential","Spotlight electrical package","Laminate flooring","Plasterboard internals, decorated, with skirting and architrave"]}},sl={"Portland Oak":10192751,"Terra Oak":9799023,"Everest Oak":11370578,"Nordic Oak":12434098},wd={Stone:"#7d858c",Granite:"#3e4247",Oak:"#857d73","Silver Birch":"#c4b8ac",Walnut:"#8a6236"},ol={Anthracite:"#343643","Battleship Grey":"#515662",Black:"#1e191b","Forest Green":"#5a685c","French Grey":"#c8c8ab",Gardenia:"#fffbe8","Light Grey":"#c4c3c8","Sage Green":"#97a58c"},Up={model:"Hartwell",length:14,depth:8,clad:"loglap",colour:"Anthracite",pack:"essential",floor:"Portland Oak",base:!1,metres:!1},rl={Hartwell:[14,8],Foxton:[12,8],Kilworth:[12,8],Brampton:[8,8],Harrington:[8,8]},al={full:"Fully glazed",half:"Half glazed",solid:"Solid"},zo=n=>n.glass??"full",Md=1930,xc=(n,t,e={})=>({kind:"door",type:t>1e3?"upvc_french_door":"upvc_door",label:n,widthIn:Qe(t*Ke),heightIn:Qe(Md*Ke),fromLeftIn:0,hinges:"R",...e}),La=(n,t,e,i={})=>({kind:"window",type:"upvc_window",label:n,widthIn:Qe(t*Ke),heightIn:Qe(e*Ke),fromLeftIn:0,opening:!1,hinges:"R",...i}),an={win1000:{label:"Full height window",size:"1000 × 1930mm",from:"Hartwell and Kilworth",make:()=>La("Full height window",1e3,Md)},win600:{label:"Slim opening window",size:"600 × 1930mm",from:"Foxton",make:()=>La("Slim opening window",600,Md,{opening:!0})},winLeaded:{label:"Leaded window",size:"1200 × 1000mm",from:"Harrington",make:()=>La("Leaded window",1200,1e3,{opening:!0,casement:!0,leaded:!0,sillIn:Qe(930*Ke)})},corner:{label:"Corner window",size:"1200 + 600mm",from:"Brampton",make:()=>La("Corner window",1200,1e3,{opening:!0,sillIn:Qe(930*Ke),lightIn:Qe(620*Ke)})},doorDouble:{label:"Double doors",size:"1500 × 1930mm",from:"Hartwell, Foxton and Kilworth",make:()=>xc("Double doors",1500)},doorLeaded:{label:"Leaded double doors",size:"1500 × 1930mm",from:"Harrington",make:()=>xc("Leaded double doors",1500,{leaded:!0,glass:"half"})},doorSingle:{label:"Single door",size:"762 × 1930mm",from:"Brampton",make:()=>xc("Single door",762)}};function gh(n,t,e){const i=n.walls.front.frameLengthIn,s=n.walls[t].frameLengthIn,o=t==="right",r={...an.corner.make(),corner:o?"R":"L",id:e},a={...an.corner.make(),widthIn:Qe(600*Ke),opening:!1,corner:o?"L":"R",id:e};delete a.lightIn,r.fromLeftIn=o?Qe(i-r.widthIn):0,a.fromLeftIn=o?0:Qe(s-a.widthIn),n.walls.front.openings.push(r),n.walls[t].openings.push(a)}function ay(n){const t=n.length*12,e=n.depth*12,i=h=>({frameLengthIn:Qe(h),openings:[]}),s=n.model==="Harrington",o=n.model==="Foxton"?{front:24,back:4,left:0,right:0}:s?{front:24,back:1,left:4,right:4}:{front:6,back:4,left:6,right:6},r={roof:s?"apex":"pent",eavesMm:2019,ridgeMm:s?2310:2223,covering:"EPDM rubber",studio:{model:n.model,overhangIn:o},walls:{front:i(t),back:i(t),left:i(e),right:i(e)}},a=(h,u,f,m)=>{u.fromLeftIn=Qe(f-u.widthIn/2),u.id=m,r.walls[h].openings.push(u)},l=Hr,c=1e3*Ke,d=1500*Ke;if(n.model==="Hartwell"||n.model==="Foxton"){const h=n.model==="Foxton"?"win600":"win1000",u=(t-d)/2;a("front",an[h].make(),u/2,"s1"),a("front",an.doorDouble.make(),t/2,"s0"),a("front",an[h].make(),t-u/2,"s2")}else if(n.model==="Kilworth"){const h=t-l-c/2;a("front",an.doorDouble.make(),Math.min(t/2,h-c/2-l-d/2),"s0"),a("front",an.win1000.make(),h,"s1"),a("right",an.win1000.make(),l+c/2,"s2")}else n.model==="Brampton"?(a("front",an.doorSingle.make(),(t-1200*Ke)/2,"s0"),gh(r,"right","s1")):(a("front",an.doorLeaded.make(),t/2,"s0"),a("left",an.winLeaded.make(),e/2,"s1"));return Np(r,n)}function Np(n,t){const e=n.studio,i=xi[t.clad];return n.cladding=i.record,n.treatment=i.colours?t.colour:"UV protective clear coat",e.boards=t.clad==="loglap"?"horizontal":"vertical",e.pack=t.pack,e.floor=Hi[t.pack].laminate?t.floor:"Timber boards",e.groundScrews=t.base,e.units=t.metres?"m":"ft",e.soldFt=[t.length,t.depth],n}function Op(n,t=Object.keys(ol),e=Object.keys(wd)){const i=xi[n.clad].colours==="paint"?t:xi[n.clad].colours?e:[];i.length&&!i.includes(n.colour)&&(n.colour=i[0])}function $r(n){var o;const t=JSON.parse(JSON.stringify(n)),e={L:"R",R:"L"},i=r=>r==="left"?"right":r==="right"?"left":r,s=r=>({frameLengthIn:t.walls[r].frameLengthIn,openings:t.walls[r].openings.map(a=>({...a,fromLeftIn:Qe(t.walls[r].frameLengthIn-a.fromLeftIn-a.widthIn),hinges:e[a.hinges??""]??a.hinges,...a.corner?{corner:e[a.corner]}:{}}))});return t.walls={front:s("front"),back:s("back"),left:s("right"),right:s("left")},(o=t.studio)!=null&&o.outside&&(t.studio.outside=t.studio.outside.map(r=>({...r,wall:i(r.wall),atIn:Qe(t.walls[i(r.wall)].frameLengthIn-r.atIn)}))),t}const of=n=>{var t;return ie.map(e=>n.walls[e].openings.map(i=>`${i.label}@${Math.round(i.fromLeftIn*5)}`).sort().join()).join("|")+(((t=n.studio)==null?void 0:t.outside)??[]).map(e=>`${e.kind}${e.wall}${Math.round(e.atIn*5)}`).sort().join()},rf=n=>of($r(n))!==of(n),In=n=>({ok:!1,why:n}),js={ok:!0},Ln={light:{label:"Up/down light",note:"Outside wall light",widthIn:90*Ke,clear:50*Ke,most:12},ac:{label:"Air conditioning",note:"Unit outside and unit inside",widthIn:900*Ke,clear:Hr,most:1}},Gr={front:"front",back:"back",left:"left side",right:"right side"};function Ks(n,t,e,i,s=Hr,o=!1){var d;const r=n.walls[t].frameLengthIn,a=[[-1,0],[r,r+1]];for(const h of n.walls[t].openings)h!==i&&a.push([h.fromLeftIn,h.fromLeftIn+h.widthIn]);if(o){for(const h of((d=n.studio)==null?void 0:d.outside)??[])if(h!==i&&h.wall===t){const u=Ln[h.kind].widthIn/2;a.push([h.atIn-u,h.atIn+u])}}a.sort((h,u)=>h[0]-u[0]);const l=[];let c=a[0][1];for(const[h,u]of a.slice(1)){const f=c+s,m=h-s-e;m>=f-.05&&l.push([f,Math.max(f,m)]),c=Math.max(c,u)}return l}const Vr=(n,t)=>n.map(([e,i])=>Math.min(Math.max(t,e),i)).sort((e,i)=>Math.abs(e-t)-Math.abs(i-t))[0]??null,ll=n=>{const t=[...n].sort((e,i)=>i[1]-i[0]-(e[1]-e[0]))[0];return t?(t[0]+t[1])/2:null},eo=(n,t)=>{for(const e of ie){const i=n.walls[e].openings.findIndex(s=>s.id===t);if(i>=0)return{wall:e,i,o:n.walls[e].openings[i]}}return null};function Fp(n,t,e,i){var l,c;const s=(c=(l=n.studio)==null?void 0:l.outside)==null?void 0:c.find(d=>d.id===t);if(s){const d=Ln[s.kind],h=Ks(n,e,d.widthIn,s,d.clear,!0),u=i===null?ll(h):Vr(h,i);return u===null?In("There's no room on that wall, so it stays where it is."):(s.wall=e,s.atIn=Qe(u+d.widthIn/2),js)}const o=eo(n,t);if(!o)return In("That's no longer there.");if(o.o.corner)return In("A corner window stays on its corner.");const r=Ks(n,e,o.o.widthIn,o.o),a=i===null?ll(r):Vr(r,i);return a===null?In("There's no room on that wall, so it stays where it is."):(n.walls[o.wall].openings.splice(o.i,1),o.o.fromLeftIn=Qe(a),n.walls[e].openings.push(o.o),Jo(n),js)}function Jo(n){var t;for(const e of[...((t=n.studio)==null?void 0:t.outside)??[]]){const i=Ln[e.kind],s=Vr(Ks(n,e.wall,i.widthIn,e,i.clear,!0),e.atIn-i.widthIn/2);s!==null?e.atIn=Qe(s+i.widthIn/2):n.studio.outside.splice(n.studio.outside.indexOf(e),1)}}const cl=(n,t)=>{if(ie.some(a=>n.walls[a].openings.some(l=>l.corner)))return!1;const e=n.walls.front.frameLengthIn,i=n.walls[t].frameLengthIn,s=1200*Ke+Hr,o=600*Ke+Hr,r=t==="right";return!n.walls.front.openings.some(a=>r?a.fromLeftIn+a.widthIn>e-s+.05:a.fromLeftIn<s-.05)&&!n.walls[t].openings.some(a=>r?a.fromLeftIn<o-.05:a.fromLeftIn+a.widthIn>i-o+.05)};function ly(n,t,e,i){var r;const s=["front","right","back","left"],o=s.map((a,l)=>s[(s.indexOf(e)+l)%4]);if(t==="light"||t==="ac"){const a=Ln[t],l=(r=n.studio).outside??(r.outside=[]);if(l.filter(c=>c.kind===t).length>=a.most)return In(t==="ac"?"Air conditioning is already on this design.":"That's as many lights as we can show. Tell us about any more when you ask for a quote.");for(const c of t==="ac"&&e==="front"?["back","left","right","front"]:o){const d=Ks(n,c,a.widthIn,null,a.clear,!0);if(!d.length)continue;let h=null;if(t==="light")for(const u of n.walls[c].openings.filter(f=>f.kind==="door"))for(const f of[u.fromLeftIn+u.widthIn+500*Ke,u.fromLeftIn-500*Ke]){const m=Vr(d,f-a.widthIn/2);h===null&&m!==null&&Math.abs(m+a.widthIn/2-f)<450*Ke&&!l.some(_=>_.kind==="light"&&_.wall===c&&Math.abs(_.atIn-m)<700*Ke)&&(h=m)}if(h??(h=ll(d)),h!==null)return l.push({kind:t,wall:c,atIn:Qe(h+a.widthIn/2),id:i}),{ok:!0,wall:c}}return In("There's no clear wall left for that. Move or take something off first.")}if(t==="corner"){const a=["right","left"].filter(l=>cl(n,l)).sort((l,c)=>e==="left"?l==="left"?-1:1:l==="right"?-1:c==="right"?1:0)[0];return a?(gh(n,a,i),Jo(n),{ok:!0,wall:"front"}):In("A corner window needs a clear front corner, and a studio can have one. Move or take something off first.")}for(const a of o){const l=an[t].make(),c=ll(Ks(n,a,l.widthIn,null));if(c!==null)return l.fromLeftIn=Qe(c),l.id=i,n.walls[a].openings.push(l),Jo(n),{ok:!0,wall:a}}return In("There's no clear wall left for that. Move or take something off first.")}const cy=(n,t)=>t==="corner"?cl(n,"left")||cl(n,"right"):ie.some(e=>Ks(n,e,an[t].make().widthIn,null).length);function dy(n,t){var s,o;const e=((o=(s=n.studio)==null?void 0:s.outside)==null?void 0:o.findIndex(r=>r.id===t))??-1;if(e>=0)return n.studio.outside.splice(e,1),js;const i=eo(n,t);if(!i)return In("That's no longer there.");if(i.o.kind==="door"&&ie.reduce((r,a)=>r+n.walls[a].openings.filter(l=>l.kind==="door").length,0)<2)return In("A studio needs at least one door, so this one stays.");for(const r of ie)n.walls[r].openings=n.walls[r].openings.filter(a=>a.id!==t);return js}function hy(n,t,e){const i=eo(t,e);if(!i)return In("That's no longer there.");if(i.o.corner){const o=["left","right"].find(r=>t.walls[r].openings.some(a=>a.corner));return cl(n,o)?(gh(n,o,e),Jo(n),js):In("That corner isn't clear. Move or take something off first.")}const s=Vr(Ks(n,i.wall,i.o.widthIn,null),i.o.fromLeftIn);return s===null?In("There's no room to put that back. Move or take something off first."):(n.walls[i.wall].openings.push({...i.o,fromLeftIn:Qe(s)}),Jo(n),js)}function uy(n,t,e){const i=eo(n,t);return!i||i.o.kind!=="door"?In("That's not a door."):(i.o.glass=e,js)}const kp=n=>new Map(ie.flatMap(t=>n.walls[t].openings.map(e=>[e.id,{wall:t,o:e}])).reverse()),Vi=n=>ie.flatMap(t=>[...n.walls[t].openings].sort((e,i)=>e.fromLeftIn-i.fromLeftIn).map(e=>({wall:t,o:e,id:e.id}))).filter((t,e,i)=>i.findIndex(s=>s.id===t.id)===e),_h=(n,t)=>Vi(n).filter(e=>!kp(t).has(e.id));function fy(n,t){var s;const e=kp(n),i=[];for(const o of Vi(t)){const r=e.get(o.id);r?!!r.o.opening!=!!o.o.opening&&i.push(`${o.o.opening?"Opening":"Fixed"} window`):i.push(`${o.o.label} added`)}for(const o of _h(n,t))i.push(`${o.o.label} taken out`);for(const o of((s=t.studio)==null?void 0:s.outside)??[])i.push(Ln[o.kind].label);return i}const af=9,py=.02;function my(n,t,e,i,s,o){const r=[],a=[],l=[],c=Math.max(...t.flatMap(u=>[u.h0,u.h1])),d=(u,f,m)=>{const _=i/2,g=Math.max(-1,Math.min(1,(f-m*i-_)/_)),p=Math.sqrt(Math.max(0,1-g*g));r.push(u,f,py+s*p);const M=g*.8/_,w=Math.max(.35,p)/s,v=Math.hypot(M,w);a.push(0,M/v,w/v),l.push((u+m*17.3)/o.w,f/o.h)};for(let u=0;u*i<c;u++){const f=u*i,m=f+i,_=[f,m,...e.flatMap(p=>[p.v0,p.v1]).filter(p=>p>f+.01&&p<m-.01)].sort((p,M)=>p-M),g=Array.from({length:af+1},(p,M)=>f+i/2*(1-Math.cos(Math.PI*M/af)));for(let p=0;p<_.length-1;p++){const M=_[p],w=_[p+1],v=(M+w)/2,R=[M,...g.filter(y=>y>M+.01&&y<w-.01),w],E=e.filter(y=>v>y.v0&&v<y.v1).sort((y,x)=>y.u0-x.u0),A=[];let I=0;for(const y of E)y.u0>I&&A.push([I,y.u0]),I=Math.max(I,y.u1);I<n&&A.push([I,n]);for(const[y,x]of A)for(const T of t){const U=Math.max(y,T.u0),N=Math.min(x,T.u1);if(N-U<.01)continue;const k=(T.h1-T.h0)/(T.u1-T.u0),L=j=>T.h0+k*(j-T.u0),B=[U,N,...k?R.map(j=>T.u0+(j-T.h0)/k).filter(j=>j>U+.01&&j<N-.01):[]].sort((j,W)=>j-W);for(let j=0;j<B.length-1;j++){const W=B[j],ct=B[j+1],yt=L(W),Et=L(ct);for(let kt=0;kt<R.length-1;kt++){const oe=Math.min(R[kt],yt),Q=Math.min(R[kt+1],yt),ut=Math.min(R[kt],Et),Ct=Math.min(R[kt+1],Et);Q-oe<1e-4&&Ct-ut<1e-4||(d(W,oe,u),d(ct,ut,u),d(ct,Ct,u),d(W,oe,u),d(ct,Ct,u),d(W,Q,u))}}}}}const h=new gn;return h.setAttribute("position",new ye(r,3)),h.setAttribute("normal",new ye(a,3)),h.setAttribute("uv",new ye(l,2)),h}function wc(n,t){const e=Math.max(2,Math.round((t-n)/22)+1);return Array.from({length:e},(i,s)=>n+(t-n)*s/(e-1))}const yd=16,bd=120,Mc=5.625,lf=96,qa=1.2;class kn{constructor(t=1){this.seed=t,this.pos=[],this.nor=[],this.uv=[]}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}jog(){return{board:Math.floor(this.rnd()*yd),at:this.rnd()*bd,up:this.rnd()}}tri(t,e,i,s,o,r,a){this.pos.push(...t,...e,...i),this.nor.push(...s,...s,...s),this.uv.push(...o,...r,...a)}quad(t,e,i,s,o=!1,r=this.jog(),a=0){const l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],d=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],h=Math.hypot(...d)||1,u=d.map(R=>R/h),f=R=>o?R[1]:R[0],m=R=>(o?R[0]:R[1]+a*R[0])+R[2],_=Math.min(m(t),m(e),m(i),m(s)),g=Math.max(m(t),m(e),m(i),m(s))-_,p=Mc-.5,M=Math.max(1,g/p),w=r.board*Mc+.25+r.up*Math.max(0,p-g/M),v=R=>[(f(R)/M+r.at)/bd,(w+(m(R)-_)/M)/(yd*Mc)];this.tri(t,e,i,u,v(t),v(e),v(i)),this.tri(t,i,s,u,v(t),v(i),v(s))}board(t,e,i,s,o,r,a=!1){if(e-t<.01||s-i<.01)return;const l=this.jog();this.quad([t,i,r],[e,i,r],[e,s,r],[t,s,r],a,l),this.quad([t,i,o],[t,i,r],[t,s,r],[t,s,o],a,l),this.quad([e,i,r],[e,i,o],[e,s,o],[e,s,r],a,l),this.quad([t,s,r],[e,s,r],[e,s,o],[t,s,o],a,l),this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],a,l)}slope(t,e,i,s,o,r,a){const l=o,c=[[t,i],[e,i],[e,s],[t,s]],d=[[t+l,i+l],[e-l,i+l],[e-l,s-l],[t+l,s-l]];for(let h=0;h<4;h++){const u=(h+1)%4;this.quad([...c[h],r],[...c[u],r],[...d[u],a],[...d[h],a],h%2===1)}}face(t,e,i,s,o,r=!1){this.quad([t,i,o],[e,i,o],[e,s,o],[t,s,o],r)}mitred(t,e,i,s,o,r,a,l,c,d){const h=[[t-o,i-a],[e+r,i-a],[e+r,s+l],[t-o,s+l]],u=[[t,i],[e,i],[e,s],[t,s]],f=[a,r,l,o];for(let m=0;m<4;m++){if(f[m]<.05)continue;const _=(m+1)%4,g=m%2===1;this.quad([...h[m],d],[...h[_],d],[...u[_],d],[...u[m],d],g),this.quad([...h[m],c],[...h[_],c],[...h[_],d],[...h[m],d],g),this.quad([...u[_],c],[...u[m],c],[...u[m],d],[...u[_],d],g)}}disc(t,e,i,s,o,r=12){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2,d=[t+i*Math.cos(l),e+i*Math.sin(l)],h=[t+i*Math.cos(c),e+i*Math.sin(c)];this.tri([t,e,o],[...d,o],[...h,o],[0,0,1],[0,0],[0,0],[0,0]),this.quad([...d,s],[...h,s],[...h,o],[...d,o])}}poly(t,e,i){for(let s=1;s<t.length-1;s++)this.tri([...t[0],i],[...t[s],i],[...t[s+1],i],[0,0,1],[0,0],[0,0],[0,0]);t.forEach((s,o)=>{const r=t[(o+1)%t.length];this.quad([...s,e],[...r,e],[...r,i],[...s,i])})}get empty(){return!this.pos.length}geometry(){const t=new gn;return t.setAttribute("position",new ye(this.pos,3)),t.setAttribute("normal",new ye(this.nor,3)),t.setAttribute("uv",new ye(this.uv,2)),t}}const yc=(n=1)=>({timber:new kn(n),glass:new kn,iron:new kn,stud:new kn,dark:new kn}),gy={d_elkington:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_welford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_kelmarsh:{stile:3.2,top:3.1,bottom:5.5,glassFrom:5.5,rows:5,cols:2,mid:0,panel:"none",hinges:["strap","butterfly","strap"],hingeAt:[.04,.47,.962]},d_dodd:{stile:3.4,top:3.1,bottom:5.3,glassFrom:33.5,rows:2,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.445,.955]},d_stamford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:30.5,rows:3,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.4,.955]}},_y={w_elkington:{rows:1,cols:1},w_welford:{rows:1,cols:1},w_kelmarsh:{rows:3,cols:2},w_stamford:{rows:2,cols:2},w_dodd:{rows:2,cols:2}},os=.85,Wr=.32;function Bp(n,t,e,i,s,o,r,a){const l=(e-t-os*(r-1))/r,c=(s-i-os*(o-1))/o,d=a-.62;for(let f=1;f<r;f++)n.timber.board(t+f*l+(f-1)*os,t+f*(l+os),i,s,d-.3,a-.06,!0);for(let f=1;f<o;f++)n.timber.board(t,e,i+f*c+(f-1)*os,i+f*(c+os),d-.3,a-.06);for(let f=0;f<r;f++)for(let m=0;m<o;m++){const _=t+f*(l+os),g=i+m*(c+os);n.timber.slope(_,_+l,g,g+c,r>1||o>1?.3:.5,a-(r>1||o>1?.06:0),d)}const h=d-.02,u=(f,m)=>[(f-t)/(e-t),(m-i)/(s-i)];n.glass.tri([t,i,h],[e,i,h],[e,s,h],[0,0,1],u(t,i),u(e,i),u(e,s)),n.glass.tri([t,i,h],[e,s,h],[t,s,h],[0,0,1],u(t,i),u(e,s),u(t,s))}function vy(n,t,e,i,s){const o=Wr,r=n.iron,a=o-.02,l=o+.16,c=(u,f,m,_=l)=>r.board(Math.min(t+i*u,t+i*f),Math.max(t+i*u,t+i*f),e-m,e+m,a-.2,_);c(-1.05,-.12,1.2);for(const u of[-1,1])r.disc(t-i*.58,e+u*1.42,.42,a-.2,l),r.disc(t-i*.58,e+u*1.95,.24,a-.2,l);c(-.16,.16,1.05,l+.16),c(.1,1.5,.62);for(const u of[-1,1])r.disc(t+i*.7,e+u*.85,.46,a,l),r.disc(t+i*1.5,e+u*.62,.4,a,l);for(const[u,f]of[[-.58,.6],[-.58,-.6],[.75,.5],[.75,-.5]])n.stud.disc(t+i*u,e+f,.13,l,l+.07,8);if(!s)return;const d=9.2,h=[[t+i*1.4,e-.34],[t+i*d,e-.24],[t+i*d,e+.24],[t+i*1.4,e+.34]];r.poly(i>0?h:h.reverse(),a,l),r.disc(t+i*(d+.1),e+.42,.36,a,l),r.disc(t+i*(d+.1),e-.42,.36,a,l),r.disc(t+i*(d+.55),e,.34,a,l);for(const u of[2.6,6])n.stud.disc(t+i*u,e,.13,l,l+.07,8)}function Sd(n,t,e,i){const s=n.iron,o=Wr-.05,r=Wr+.18;s.board(t-.52,t+.52,e-2.1,e+2.1,o,r);for(const l of[-1,1])s.disc(t,e+l*2.2,.74,o,r),s.disc(t-.55,e+l*2.75,.36,o,r),s.disc(t+.55,e+l*2.75,.36,o,r),s.poly(l>0?[[t-.4,e+2.8],[t+.4,e+2.8],[t,e+4]]:[[t+.4,e-2.8],[t-.4,e-2.8],[t,e-4]],o,r);s.disc(t,e+.55,.5,r,r+.9);const a=[[t-i*.3,e+.25],[t+i*2.2,e+.42],[t+i*3.5,e+.1],[t+i*3.7,e+.45],[t+i*2.3,e+.9],[t-i*.3,e+.85]];s.poly(i>0?a:a.reverse(),r+.75,r+1.1)}function xy(n,t,e,i,s,o){const r=n.timber,a=Wr,l=-1.3,c=e+t.stile,d=i-t.stile,h=s+t.glassFrom,u=o-t.top;if(r.board(e,c,s,o,l,a,!0),r.board(d,i,s,o,l,a,!0),r.board(c,d,u,o,l,a-.015),r.board(c,d,s,s+t.bottom,l,a-.015),Bp(n,c,d,h,u,t.rows,t.cols,a),t.panel==="none")return;const f=s+t.bottom,m=h-t.mid;if(r.board(c,d,m,h,l,a-.015),t.panel==="raised"){const _=a-.62;r.slope(c,d,f,m,.45,a-.015,_),r.slope(c+.45,d-.45,f+.45,m-.45,1.35,_,a-.12),r.face(c+1.8,d-1.8,f+1.8,m-1.8,a-.12)}else{const _=a-.5,g=Math.max(2,Math.round((d-c)/3.7)),p=(d-c)/g;n.dark.face(c,d,f,m,_-.25);for(let M=0;M<g;M++)r.board(c+M*p+.05,c+(M+1)*p-.05,f,m,_-.25,_,!0);r.slope(c,d,f,m,.32,a-.015,_+.02)}}function wy(n,t,e,i,s){const o=gy[t],r=e.u1-e.u0>36,a=s.left,l=s.right,c=.12;n.timber.board(e.u0-a,e.u0,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u1,e.u1+l,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u0,e.u1,e.v1,e.v1+.9,-.7,.42),n.timber.board(e.u0,e.u1,e.v0-.5,e.v0,-.9,.5),n.timber.board(e.u0-a,e.u1+l,e.v1+.9,e.v1+1.6,-.2,1);const d=(e.u0+e.u1)/2,h=e.v1-e.v0,u=r?[[e.u0+c,d-c/2,!0],[d+c/2,e.u1-c,!1]]:[[e.u0+c,e.u1-c,(i??"R")==="L"]];for(const[f,m,_]of u)xy(n,o,f,m,e.v0+c,e.v1-c),o.hinges.forEach((g,p)=>vy(n,_?f:m,e.v0+h*o.hingeAt[p],_?1:-1,g==="strap"));if(r)Sd(n,u[1][0]+o.stile/2,e.v0+38.5,1);else{const f=u[0][2];Sd(n,f?u[0][1]-o.stile/2:u[0][0]+o.stile/2,e.v0+38.5,f?-1:1)}}function My(n,t,e,i,s,o=!1){const r=_y[t],a=n.timber,l=.14,c=1.85;a.mitred(e.u0,e.u1,e.v0,e.v1,s.left,s.right,1.5,1.5,-.7,.5),a.board(e.u0-s.left,e.u1+s.right,e.v0-1.5,e.v0-.75,.4,.95);const d=e.u0+l,h=e.u1-l,u=e.v0+l,f=e.v1-l-(i?.25:0),m=Wr+(i?.12:0),_=-1;i&&!o&&n.dark.face(e.u0,e.u1,e.v1-.6,e.v1,_-.02);const g=[a.pos.length,n.glass.pos.length];if(a.board(d,d+c,u,f,_,m,!0),a.board(h-c,h,u,f,_,m,!0),a.board(d+c,h-c,f-c,f,_,m-.015),a.board(d+c,h-c,u,u+c,_,m-.015),Bp(n,d+c,h-c,u+c,f-c,r.rows,r.cols,m),i&&o&&(pi(a,g[0],f,14),pi(n.glass,g[1],f,14)),i)for(const p of[.22,.78]){const M=d+(h-d)*p;n.stud.board(M-1.1,M+1.1,f-.05,f+.42,m-.3,m+.14)}}function pi(n,t,e,i){const s=Math.tan(i*Math.PI/180);for(let o=t;o<n.pos.length;o+=3)n.pos[o+2]+=Math.max(0,e-n.pos[o+1])*s}function yy(n,t,e,i){const s=i*Math.PI/180,o=Math.cos(s),r=Math.sin(s);for(let a=t;a<n.pos.length;a+=3){const l=n.pos[a]-e,c=n.pos[a+2],d=n.nor[a],h=n.nor[a+2];n.pos[a]=e+l*o-c*r,n.pos[a+2]=c*o+l*r,n.nor[a]=d*o-h*r,n.nor[a+2]=h*o+d*r}}function by(n,t,e){const i=n.timber,s=-.5,o=.62;i.mitred(t.u0,t.u1,t.v0,t.v1,Math.min(.75,e.left),Math.min(.75,e.right),.9,.75,-.6,.2),i.mitred(t.u0+o,t.u1-o,t.v0+o,t.v1-o,o,o,o,o,-.6,.06),dl(n,t.u0+o,t.u1-o,t.v0+o,t.v1-o,s)}function dl(n,t,e,i,s,o){n.glass.tri([t,i,o],[e,i,o],[e,s,o],[0,0,1],[0,0],[1,0],[1,1]),n.glass.tri([t,i,o],[e,s,o],[t,s,o],[0,0,1],[0,0],[1,1],[0,1])}const Sy=n=>n===3?1:n===4?2:0;function Ey(n,t,e,i,s,o=!1){const r=n.timber,a=Math.min(1.1,s.left),l=Math.min(1.1,s.right),c=1.25,d=.34,h=1.7;r.mitred(t.u0+c,t.u1-c,t.v0+c,t.v1-c,c+a,c+l,c+.4,c+.4,-1,d),r.board(t.u0-a-.5,t.u1+l+.5,t.v0-1.1,t.v0-.25,-.5,1.25);const u=t.u0+c,f=t.u1-c,m=t.v0+c,_=t.v1-c,g=(f-u-h*(e-1))/e;for(let p=1;p<e;p++)r.board(u+p*g+(p-1)*h,u+p*(g+h),m,_,-1,d,!0);for(let p=0;p<e;p++){const M=u+p*(g+h),w=M+g;if(!i||p!==Sy(e)){r.slope(M,w,m,_,.35,d,d-.55),dl(n,M,w,m,_,d-.6);continue}const v=1.75,R=.75,E=M-R,A=w+R,I=m-R,y=_+R*.7,x=d+.75,T=x-.6,U=[r.pos.length,n.glass.pos.length];r.board(E,E+v,I,y,d,x,!0),r.board(A-v,A,I,y,d,x,!0),r.board(E+v,A-v,y-v,y,d,x-.015),r.board(E+v,A-v,I,I+v,d,x-.015),r.slope(E+v,A-v,I+v,y-v,.4,x,T),dl(n,E+v,A-v,I+v,y-v,T-.02),o&&(pi(r,U[0],y,16),pi(n.glass,U[1],y,16));for(const N of[.22,.78]){const k=E+(A-E)*N;n.stud.board(k-1.1,k+1.1,y-.05,y+.4,x-.4,x+.08)}}}function Ty(n,t,e,i,s,o){const r=n.stud,a=s>12?1.2:1,l=d=>t+i*d;r.board(Math.min(l(-.95),l(-.05)),Math.max(l(-.95),l(-.05)),e-2.1*a,e+2.1*a,o-.1,o+.14),r.board(Math.min(l(-.12),l(.3)),Math.max(l(-.12),l(.3)),e-.95*a,e+.95*a,o,o+.3);const c=[[l(.2),e-.95*a],[l(s-.3),e-.34],[l(s),e-.16],[l(s),e+.16],[l(s-.3),e+.34],[l(.2),e+.95*a]];r.poly(i>0?c:c.reverse(),o-.05,o+.13);for(const[d,h]of[[s*.96,0],[s*.52,0],[s*.2,.4],[s*.2,-.4],[-.5,1.4*a],[-.5,-1.4*a]])n.iron.disc(l(d),e+h,.13,o+.1,o+.17,7)}function Ay(n,t,e,i,s,o){const r=n.stud,a=c=>t+i*c,l=(c,d,h,u,f)=>r.board(Math.min(a(c),a(d)),Math.max(a(c),a(d)),h,u,o-.1,f);l(-1.35,.15,e-1.9,e+1.9,o+.12);for(const c of[-1,1])r.disc(a(-.6),e+c*2.2,.75,o-.1,o+.12),r.disc(a(-.6),e+c*1.55,.55,o,o+.75),l(-1,-.2,e+c*1.55-.4,e+c*1.55+.4,o+.6);l(-1,1.2,e-.95,e+.95,o+.62),l(.2,s-.5,e-.95,e+.95,o+.26),r.disc(a(s-.5),e,.95,o-.05,o+.26);for(const c of[2.6,s*.36,s*.68,s-.9])n.iron.disc(a(c),e,c<3?.3:.16,o+.24,o+(c<3?.42:.3),8)}function Ry(n,t,e,i){const s=n.timber,o=.22,r=.16,a=(t.u0+t.u1)/2,l=t.v1-t.v0,c=e.ironwork==="tee9"?3.6:4.4;n.dark.face(t.u0,t.u1,t.v0,t.v1,-.72);const d=e.pair?[[t.u0+r,a-r*.6,!0],[a+r*.6,t.u1-r,!1]]:[[t.u0+r,t.u1-r,e.hinges==="L"]],h=1.45,u=v=>v?s.board(t.u0-Math.min(h,i.left),t.u0,t.v0-.4,t.v1+.3,-.5,.24,!0):s.board(t.u1,t.u1+Math.min(h,i.right),t.v0-.4,t.v1+.3,-.5,.24,!0);for(const[v,R,E]of d){e.strips&&u(E);const A=e.stable?[[t.v0+r,t.v0+l*.52],[t.v0+l*.52+.3,t.v1-r]]:[[t.v0+r,t.v1-r]];for(const[T,U]of A)for(let N=0;N<R-v-.05;N+=c){const k=E?v+N:Math.max(v,R-N-c),L=E?Math.min(R,v+N+c):R-N;L-k>.3&&(s.board(k+.05,L-.05,T,U,-.6,o,!0),s.quad([k+.05,T,o],[k+.05,U,o],[k-.02,U,o-.12],[k-.02,T,o-.12],!0))}const I=E?v:R,y=E?1:-1,x=R-v;if(e.ironwork==="band")for(const T of[.06,.94])Ay(n,I,t.v0+l*T,y,Math.min(22,x*.76),o);else for(const T of e.stable?[.1,.42,.62,.9]:[.13,.5,.88])Ty(n,I,t.v0+l*T,y,Math.min(e.ironwork==="tee15"?14:9,x*.62),o)}const f=d[d.length-1],m=e.pair?a:f[2]?f[1]:f[0],_=e.pair?1:f[2]?-1:1;if(e.ironwork==="band"){Sd(n,m+_*1.9,t.v0+38.5,_);return}const g=n.stud,p=o,M=(v,R,E,A,I)=>g.board(Math.min(m+_*v,m+_*R),Math.max(m+_*v,m+_*R),E,A,p-.1,I),w=t.v0+36;M(.7,3.4,w-.62,w+.62,p+.12),M(-1.3,.8,w-.5,w+.5,p+.2),M(-1.7,-.5,w-.95,w+.95,p+.1),g.disc(m-_*1.05,w,.32,p+.1,p+.7);for(const v of[.1,.9]){const R=t.v0+l*v;M(-1.5,.9,R-.34,R+.34,p+.24),g.disc(m-_*.9,R,.24,p+.2,p+.34,8)}}function Pa(n,t,e,i,s){for(const o of e)n.timber.board(Math.min(t-i*.5,t+i*3.4),Math.max(t-i*.5,t+i*3.4),o-1.05,o+1.05,s-.1,s+.55),n.timber.disc(t+i*3.4,o,1.05,s-.1,s+.55,14),n.timber.board(t-.42,t+.42,o-1.6,o+1.6,s-.1,s+.95)}function rs(n,t,e,i,s,o){n.timber.slope(t,e,i,s,.6,o,o-.45),n.dark.mitred(t+.85,e-.85,i+.85,s-.85,.25,.25,.25,.25,o-.8,o-.44),dl(n,t+.6,e-.6,i+.6,s-.6,o-.55)}function Cy(n,t,e,i=!1){const s=n.timber,o=-.1,r=.5,a=1.25,l=t.v0+a,c=-2.8;s.board(t.u0-(e.corner==="L"?1.9:.5),t.u1+(e.corner==="R"?1.9:.5),t.v0,l,c,1.9);const d=(E,A,I,y,x)=>{if(!e.leaded)return;const T=Math.max(2,Math.round((A-E)/6)),U=Math.max(2,Math.round((y-I)/6.6)),N=.13,k=x-.55,L=x-.44;for(let B=1;B<T;B++){const j=E+(A-E)*B/T;n.stud.board(j-N,j+N,I,y,k,L,!0)}for(let B=1;B<U;B++){const j=I+(y-I)*B/U;n.stud.board(E,A,j-N,j+N,k,L)}},h=e.door?1.3:2;s.mitred(t.u0+h,t.u1-h,l+h,t.v1-h,h,h,h,h,c,o);const u=(E,A,I,y,x,T=x)=>{const U=E+x,N=A-x;s.mitred(U,N,I+T,y-x,x,x,T,x,o-.6,r),rs(n,U,N,I+T,y-x,r),d(U+.9,N-.9,I+T+.9,y-x-.9,r)},f=(E,A,I,y,x,T)=>{const U=E+x,N=A-x,k=I+T,L=y-x,B=t.v0+36;s.mitred(U,N,k,L,x,x,T,x,o-.6,r);const j=(W,ct)=>{s.slope(U,N,W,ct,.6,r,r-.45);const yt=U+.6,Et=N-.6,kt=Math.max(2,Math.round((Et-yt)/3.6));for(let oe=0;oe<kt;oe++)s.board(yt+(Et-yt)*oe/kt+.07,yt+(Et-yt)*(oe+1)/kt-.07,W+.6,ct-.6,o-.6,r-.45,!0);n.dark.board(yt,Et,W+.6,ct-.6,o-.7,r-.62)};if(e.glass==="solid"){j(k,L);return}s.board(U,N,B-1.9,B+1.9,o-.6,r),j(k,B-1.9),rs(n,U,N,B+1.9,L,r),d(U+.9,N-.9,B+2.8,L-.9,r)},m=(E,A,I,y,x,T)=>(e.glass&&e.glass!=="full"?f:u)(E,A,I,y,x,T),_=()=>[s,n.glass,n.dark,n.stud],g=()=>_().map(E=>E.pos.length),p=(E,A,I)=>{e.ajar&&_().forEach((y,x)=>yy(y,E[x],A,I))},M=(E,A,I)=>{n.stud.board(E-.55,E+.55,A-5.6,A+3.4,r-.05,r+.35),n.stud.board(E-.4,E+.4,A-.4,A+.4,r+.3,r+1.5),n.stud.board(Math.min(E-I*.35,E+I*4.6),Math.max(E-I*.35,E+I*4.6),A-.38,A+.38,r+1.25,r+1.75)};if(e.door&&e.midrailIn){const E=l+1.1,A=t.v1-1.1,I=e.hinge??1,y=3.7,x=t.v0+e.midrailIn,T=t.u0+1.1,U=t.u1-1.1;s.mitred(T+y,U-y,E+4.4,A-y,y,y,4.4,y,o-.6,r),s.board(T+y,U-y,x-1.9,x+1.9,o-.6,r),rs(n,T+y,U-y,x+1.9,A-y,r),s.slope(T+y,U-y,E+4.4,x-1.9,.6,r,r-.45),s.board(T+y+.6,U-y-.6,E+5,x-2.5,o-.6,r-.45),Pa(n,I>0?t.u0+1:t.u1-1,[9.4,37.4,65.1].map(N=>t.v1-N),I,r-.2),M(I>0?U-1.75:T+1.75,t.v0+41.5,-I);return}if(e.corner){const A=e.corner==="R",I=A?t.u1:t.u0,y=A?t.u0+2:t.u0+4.7,x=A?t.u1-4.7:t.u1-2;if(s.board(A?I-4.7:I-.9,A?I+.9:I+4.7,l,t.v1,c,.9,!0),e.lightIn){const T=A?t.u0+e.lightIn:t.u1-e.lightIn;s.board(T-1.1,T+1.1,l+2,t.v1-2,c,o,!0),rs(n,A?T+1.1:y,A?x:T-1.1,l+2,t.v1-2,o),u(A?t.u0+1:T-.4,A?T+.4:t.u1-1,l+1,t.v1-1,2.7)}else rs(n,y,x,l+2,t.v1-2,o);return}if(e.casement){const E=(t.u0+t.u1)/2;s.board(E-1.3,E+1.3,l+h,t.v1-h,c,o),u(t.u0+1,E-.5,l+1,t.v1-1,2.7),u(E+.5,t.u1-1,l+1,t.v1-1,2.7);return}if(e.topHung){const E=[s.pos.length,n.glass.pos.length,n.dark.pos.length],A=t.v1-1;u(t.u0+1,t.u1-1,l+1,A,2.7),i&&(pi(s,E[0],A,14),pi(n.glass,E[1],A,14),pi(n.dark,E[2],A,14));return}if(e.door){const E=(t.u0+t.u1)/2,A=l+1.1,I=t.v1-1.1,y=[9.4,37.4,65.1].map(x=>t.v1-x).filter(x=>x>l+4);if(t.u1-t.u0<45){const x=e.hinge??1,T=g();m(t.u0+1.1,t.u1-1.1,A,I,3.7,4.4),M(x>0?t.u1-2.85:t.u0+2.85,t.v0+41.5,-x),p(T,x>0?t.u0+1.1:t.u1-1.1,x*78),Pa(n,x>0?t.u0+1:t.u1-1,y,x,r-.2);return}for(const x of[-1,1]){const T=g();m(x<0?t.u0+1.1:E+.06,x<0?E-.06:t.u1-1.1,A,I,3.7,4.4),M(E+x*1.75,t.v0+41.5,x),p(T,x<0?t.u0+1.1:t.u1-1.1,-x*78)}e.ajar||(Pa(n,t.u0+1,y,1,r-.2),Pa(n,t.u1-1,y,-1,r-.2));return}const w=e.opening||e.transomIn?t.v0+(e.transomIn??(t.v1-t.v0)/2):null;if(w===null){rs(n,t.u0+h,t.u1-h,l+h,t.v1-h,o);return}if(s.board(t.u0+h,t.u1-h,w-1.2,w+1.2,c,o),rs(n,t.u0+h,t.u1-h,l+h,w-1.2,o),!e.opening){rs(n,t.u0+h,t.u1-h,w+1.2,t.v1-h,o);return}const v=[s.pos.length,n.glass.pos.length,n.dark.pos.length],R=t.v1-.9;u(t.u0+1,t.u1-1,w-.2,R,3.2),i&&(pi(s,v[0],R,14),pi(n.glass,v[1],R,14),pi(n.dark,v[2],R,14))}const Iy=""+new URL("timber-D3LakhHl.webp",import.meta.url).href;let zs=null;const Ly=new Promise(n=>{if(typeof Image>"u")return n();const t=new Image;t.onload=()=>{zs=t,n()},t.onerror=()=>n(),t.src=Iy}),Re=1/25.4,wr=.75,Py=3,cf=4,zp=1.5,ze=1.2,df=68.5,Mr=.5,us=new O(0,1,0);function Dy(){hl.clear(),ul.clear()}const Uy=()=>[...[...hl.values()].map(n=>n.tex),...ul.values(),...Ed.values(),...[Rr,fs].filter(n=>!!n)],Ny=[[/anthracite/i,3816778],[/battleship/i,5528167],[/black/i,2433060],[/forest/i,5991009],[/french/i,13159339],[/gardenia|cream/i,16776168],[/light grey|light gray/i,12895692],[/sage/i,9741453],[/green/i,5991009],[/grey|gray/i,9080207]],hf=[[/silver birch/i,12892332],[/walnut/i,9069110],[/granite/i,4080199],[/oak/i,8748403],[/stone/i,8226188]],Oy=[[/silver birch/i,11049870],[/walnut/i,7294506],[/granite/i,3093303],[/oak/i,7235422],[/stone/i,6581363]],Fy={Anthracite:3685954,White:15921645,Black:1513498},ky=11893066,Da={Anthracite:2500651,White:15658214,Black:1382170},By=14268810,zy=12748122;function Hy(n){const t=n.treatment??"";if(kd(n)){for(const[e,i]of hf)if(e.test(`${t} ${n.cladding}`))return{colour:i,painted:!0};return{colour:hf[4][1],painted:!0}}for(const[e,i]of Ny)if(e.test(t))return{colour:i,painted:!0};return Hp(n)?{colour:ky,painted:!1}:/golden|complete/i.test(t)?{colour:zy,painted:!1}:{colour:By,painted:!1}}function $y(n){const t=Bd(n).toLowerCase();return t.includes("green")?5661775:t.includes("epdm")?2500650:3882303}const Hp=n=>/cedar/i.test(n.cladding??"");function Gy(n){const t=n.cladding??"";return kd(n)?"composite":Hp(n)?"cedar":/weather|feather/i.test(t)?"weatherboard":/super|loglap/i.test(t)?"loglap":/heavy/i.test(t)?"tg":"shiplap"}const Ll={shiplap:4.5,weatherboard:4.5,tg:4.5,loglap:4.5,composite:150*Re,cedar:3.5},as=.5,uf={weatherboard:[38,19],shiplap:[31,12],tg:[34,15],loglap:[62,22]};function lr(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Zs=n=>`#${n.getHexString()}`,hl=new Map;function ls(n,t,e,i=!1){const s=[n,t,e,i].join("|");let o=hl.get(s);o||hl.set(s,o=Xy(n,t,e,i));const r=o.tex.clone();return r.version++,{...o,tex:r}}function $p(n,t,e,i){const s=new se(i),o=a=>Math.min(255,Math.round(a*255*qa)),r={r:0,g:0,b:0};s.getRGB(r,Xe),n.globalCompositeOperation="multiply",n.fillStyle=`rgb(${o(r.r)},${o(r.g)},${o(r.b)})`,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over"}const Gp=`rgb(${Math.round(255/qa)},${Math.round(255/qa)},${Math.round(255/qa)})`,Vp=n=>n==="cedar"?.85:1;function Vy(n,t,e,i){const s=yd,o=2048,r=77,a=s*r,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),d=lr(t.length*131+(i?991:0));c.fillStyle=Gp,c.fillRect(0,0,o,a),c.globalAlpha=Vp(t);for(let u=0;u<s;u++){const f=(u*7+3)%s,m=Math.round(d()*o),_=d()>.5;c.save(),_?(c.translate(o,u*r),c.scale(-1,1)):c.translate(0,u*r);for(const g of[m-o,m])c.drawImage(zs,0,f*lf+(lf-r)/2,o,r,g,0,o,r);c.restore()}if(c.globalAlpha=1,t==="cedar")for(let u=0;u<s;u++){const f=d();c.fillStyle=f>.5?`rgba(70,32,14,${(f-.5)*.55})`:`rgba(255,226,190,${(.5-f)*.34})`,c.fillRect(0,u*r,o,r)}$p(c,o,a,n);for(let u=0;u<s;u++)vh(c,t,e,u*r,r,o);const h=new Ei(l);return h.wrapS=h.wrapT=qn,h.colorSpace=Xe,h.anisotropy=8,i&&(h.rotation=Math.PI/2,h.center.set(0,0)),{tex:h,tileW:bd,tileH:s*Ll[t]}}function vh(n,t,e,i,s,o){let r;if(t==="weatherboard")r=n.createLinearGradient(0,i,0,i+s),r.addColorStop(0,"rgba(0,0,0,0.38)"),r.addColorStop(.14,"rgba(0,0,0,0.16)"),r.addColorStop(.5,"rgba(0,0,0,0.02)"),r.addColorStop(.95,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.06)"),n.fillStyle=r,n.fillRect(0,i,o,s),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,i+s-3,o,3);else if(t==="shiplap"){const a=s*.2;r=n.createLinearGradient(0,i,0,i+a),r.addColorStop(0,"rgba(0,0,0,0.34)"),r.addColorStop(.55,"rgba(0,0,0,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.07)"),n.fillStyle=r,n.fillRect(0,i,o,a),n.fillStyle="rgba(0,0,0,0.34)",n.fillRect(0,i+s-3,o,2),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,i+s-1,o,1)}else if(t==="loglap"){r=n.createLinearGradient(0,i,0,i+s);const a=[[0,.62],[.035,.4],[.1,.14],[.2,.02],[.8,.02],[.9,.12],[.965,.36],[1,.62]];for(const[l,c]of a)r.addColorStop(l,`rgba(0,0,0,${e?c*.72:c})`);n.fillStyle=r,n.fillRect(0,i,o,s)}else n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(0,i+s-6,o,2),n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(0,i+s-4,o,3),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,i+s-1,o,1),n.fillRect(0,i,o,2)}function Wy(n,t,e){const r=document.createElement("canvas");r.width=16,r.height=8*77;const a=r.getContext("2d");a.fillStyle=Zs(new se(n)),a.fillRect(0,0,16,8*77);for(let c=0;c<8;c++)vh(a,t,!0,c*77,77,16);const l=new Ei(r);return l.wrapS=l.wrapT=qn,l.colorSpace=Xe,l.anisotropy=8,e&&(l.rotation=Math.PI/2,l.center.set(0,0)),{tex:l,tileW:60,tileH:8*Ll[t]}}function Xy(n,t,e,i){if(e&&t!=="composite")return Wy(n,t,i);if(zs&&t!=="composite")return Vy(n,t,e,i);const s=10,o=1024,r=o/s,a=document.createElement("canvas");a.width=a.height=o;const l=a.getContext("2d"),c=lr(n^(e?77:3)^(i?991:0)^t.length*131),d=new se(n),h=e?.05:.11;for(let _=0;_<s;_++){const g=Math.round(_*r),p=1+(c()-.5)*(e?.05:t==="cedar"?.34:.14),M=(c()-.5)*(e?0:.035),w=d.clone().multiplyScalar(p);w.r=Math.min(1,w.r+M),w.b=Math.max(0,w.b-M),l.fillStyle=Zs(w),l.fillRect(0,g,o,r+1);for(let v=0;v<46;v++){const R=g+4+c()*(r-8),E=c()*o,A=160+c()*700,I=h*(.3+c()*.9);l.fillStyle=c()>.3?`rgba(60,36,14,${I})`:`rgba(255,244,220,${I*.8})`;const y=c()>.85?2:1;l.fillRect(E,R,A,y),E+A>o&&l.fillRect(E-o,R,A,y)}if(!e&&t!=="cedar"&&c()<.3){const v=40+c()*(o-80),R=g+r*(.3+c()*.4),E=5+c()*7,A=l.createRadialGradient(v,R,0,v,R,E*2.2);A.addColorStop(0,"rgba(70,40,15,0.55)"),A.addColorStop(.45,"rgba(80,48,20,0.25)"),A.addColorStop(1,"rgba(80,48,20,0)"),l.fillStyle=A,l.beginPath(),l.ellipse(v,R,E*2.6,E*1.5,0,0,Math.PI*2),l.fill()}vh(l,t,e,g,r,o)}const u=new Ei(a);u.wrapS=u.wrapT=qn,u.colorSpace=Xe,u.anisotropy=8;const f=60,m=s*Ll[t];return i&&(u.rotation=Math.PI/2,u.center.set(0,0)),{tex:u,tileW:f,tileH:m}}const ul=new Map;function qy(n,t){const e=`${n}|${t}`;let i=ul.get(e);return i||ul.set(e,i=Yy(n,t)),i=i.clone(),i.version++,i}function Yy(n,t){if(t){const c=document.createElement("canvas");c.width=c.height=8;const d=c.getContext("2d");d.fillStyle=Zs(new se(n)),d.fillRect(0,0,8,8);const h=new Ei(c);return h.wrapS=h.wrapT=qn,h.colorSpace=Xe,h}if(zs){const c=document.createElement("canvas");c.width=zs.width,c.height=zs.height;const d=c.getContext("2d");d.fillStyle=Gp,d.fillRect(0,0,c.width,c.height),d.globalAlpha=Vp(null),d.drawImage(zs,0,0),d.globalAlpha=1,$p(d,c.width,c.height,n);const h=new Ei(c);return h.wrapS=h.wrapT=qn,h.colorSpace=Xe,h.anisotropy=8,h}const e=1024,i=document.createElement("canvas");i.width=e,i.height=e/2;const s=i.getContext("2d"),o=lr(n^4242),r=i.height,a=t?.035:.12;s.fillStyle=Zs(new se(n)),s.fillRect(0,0,e,r);for(let c=0;c<26&&!t;c++)s.fillStyle=o()>.5?`rgba(120,66,20,${.05*o()})`:`rgba(255,236,200,${.08*o()})`,s.fillRect(0,o()*r,e,8+o()*40);for(let c=0;c<900;c++){const d=o()*r,h=o()*e,u=120+o()*640,f=a*(.25+o());s.fillStyle=o()>.32?`rgba(88,46,14,${f})`:`rgba(255,240,212,${f*.8})`,s.fillRect(h,d,u,o()>.9?2:1),h+u>e&&s.fillRect(h-e,d,u,1)}if(!t)for(let c=0;c<7;c++){const d=o()*e,h=o()*r,u=5+o()*5,f=s.createRadialGradient(d,h,0,d,h,u*2);f.addColorStop(0,"rgba(84,42,12,0.6)"),f.addColorStop(.5,"rgba(96,52,18,0.26)"),f.addColorStop(1,"rgba(96,52,18,0)"),s.fillStyle=f,s.beginPath(),s.ellipse(d,h,u*2.4,u*1.4,0,0,Math.PI*2),s.fill()}const l=new Ei(i);return l.wrapS=l.wrapT=qn,l.colorSpace=Xe,l.anisotropy=8,l}let Rr=null;function jy(){if(!Rr){const t=document.createElement("canvas");t.width=4,t.height=128;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(112,126,134,0.5)"),i.addColorStop(.35,"rgba(58,66,70,0.44)"),i.addColorStop(1,"rgba(26,28,28,0.42)"),e.fillStyle=i,e.fillRect(0,0,4,128),Rr=new Ei(t),Rr.colorSpace=Xe}const n=Rr.clone();return n.version++,n}let fs=null;function Ky(){if(!fs){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=lr(909),o=512/4;for(let r=0;r<4;r++){const a=new se(10259047).multiplyScalar(.94+s()*.12);i.fillStyle=Zs(a),i.fillRect(0,r*o,512,o);for(let l=0;l<90;l++)i.fillStyle=`rgba(${s()>.5?"60,48,28":"240,226,196"},${.03+s()*.07})`,i.fillRect(s()*512,r*o+s()*o,60+s()*260,1);for(let l=9;l<o-8;l+=9)i.fillStyle="rgba(38,28,14,0.3)",i.fillRect(0,r*o+l,512,3),i.fillStyle="rgba(255,246,222,0.13)",i.fillRect(0,r*o+l+3,512,2);i.fillStyle="rgba(22,16,8,0.8)",i.fillRect(0,r*o+o-5,512,5)}fs=new Ei(e),fs.wrapS=fs.wrapT=qn,fs.colorSpace=Xe,fs.anisotropy=8}const n=fs.clone();return n.version++,n}function Zy(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=lr(n),o=512/4;for(let a=0;a<4;a++)for(let l=0;l<2;l++){const c=(a*.37+l*.5)%1*512,d=Zs(new se(n).multiplyScalar(.93+s()*.14));for(const h of[c,c-512])i.fillStyle=d,i.fillRect(h,a*o,512/2,o);for(let h=0;h<60;h++){const u=a*o+s()*o,f=60+s()*180,m=c+s()*(512/2-f);i.fillStyle=`rgba(${s()>.4?"60,42,26":"255,246,226"},${.03+s()*.06})`;for(const _ of[m,m-512])i.fillRect(_,u,f,1+s())}i.fillStyle="rgba(40,28,18,0.35)";for(const h of[c,c-512])i.fillRect(h,a*o,1.5,o);i.fillRect(0,a*o,512,1.5)}const r=new Ei(e);return r.wrapS=r.wrapT=qn,r.colorSpace=Xe,r.anisotropy=8,r}const Ed=new Map;function Jy(n){let t=Ed.get(n);return t||Ed.set(n,t=Qy(n)),t}function Qy(n){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=lr(n);i.fillStyle=Zs(new se(n)),i.fillRect(0,0,256,256);for(let r=0;r<5200;r++)i.fillStyle=s()>.5?`rgba(255,255,255,${.03+s()*.07})`:`rgba(0,0,0,${.04+s()*.1})`,i.fillRect(s()*256,s()*256,1+s(),1+s());const o=new Ei(e);return o.wrapS=o.wrapT=qn,o.colorSpace=Xe,o}function si(n,t,e,i,s,o){if(Ue(n)){if(t==="front")return o;if(t==="back")return s;const r=e/i;return t==="left"?s+r*(o-s):o-r*(o-s)}return t==="left"||t==="right"?s:e<=i/2?s+e/(i/2)*(o-s):s+(i-e)/(i/2)*(o-s)}function Wp(n,t,e,i,s){return!Ue(n)&&(t==="front"||t==="back")?[{u0:0,u1:e/2,h0:i,h1:s},{u0:e/2,u1:e,h0:s,h1:i}]:[{u0:0,u1:e,h0:si(n,t,0,e,i,s),h1:si(n,t,e,e,i,s)}]}function t1(n,t,e,i,s,o=0){const r=new Cl,a=o,l=e-o,c=d=>si(n,t,d,e,i,s);return r.moveTo(a,0),r.lineTo(l,0),r.lineTo(l,c(l)),!Ue(n)&&(t==="front"||t==="back")&&r.lineTo(e/2,s),r.lineTo(a,c(a)),r.lineTo(a,0),r}function Td(n,t=!1,e=null){if(e){const s=Mr+Em(e);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:s+n.heightIn}}if(t&&(n.kind==="door"||Ml(n))){const s=Mr+(n.sillIn??0);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:n.heightIn+s}}if(n.kind==="door")return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:Mr,v1:Math.min(n.heightIn,df)+Mr};const i=df+Mr;return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:i-n.heightIn,v1:i}}function e1(n,t,e){const i={front:{o:new O(-t/2,0,e/2),u:new O(1,0,0),n:new O(0,0,1)},back:{o:new O(t/2,0,-e/2),u:new O(-1,0,0),n:new O(0,0,-1)},left:{o:new O(-t/2,0,-e/2),u:new O(0,0,1),n:new O(-1,0,0)},right:{o:new O(t/2,0,e/2),u:new O(0,0,-1),n:new O(1,0,0)}}[n],s=new fe().makeBasis(i.u,us,i.n.clone().negate());return s.setPosition(i.o),{...i,m:s}}function n1(n,t="lbl"){const e=document.createElement("div");return e.className=t,e.textContent=n,new oy(e)}function i1(n,t,e=!1){var zt,bt,Lt,de,mt,Ft,Qt;const i=new fi,s=[],o=nn(n)?0:zp,r=n.walls.front.frameLengthIn+(Ue(n)?o*2:0),a=n.walls.left.frameLengthIn+(Ue(n)?0:o*2),l=(n.eavesMm??1880)*Re,c=(n.ridgeMm??2184)*Re,d=Gy(n),h=d==="tg"||d==="loglap",{colour:u,painted:f}=Hy(n),m=new se(u),_=q=>m.clone().multiplyScalar(q),g=f?.7:.86,p=ls(u,d,f,((zt=n.studio)==null?void 0:zt.boards)==="vertical");p.tex.repeat.set(1/p.tileW,1/p.tileH);const M=d==="loglap",w=M?new le({color:_(.42),roughness:1}):new le({map:p.tex,roughness:g}),v=new le({map:p.tex,roughness:g}),R=new le({color:_(.72),roughness:.95}),E=new le({color:2893859,roughness:1}),A=new le({color:13225168,roughness:.38,metalness:.55}),I=new le({color:Fy[No(n)],roughness:.45,side:e?Cn:qi}),y=nn(n),x=!!n.summer,T=(q,J,ot,et)=>{const st=Td(q,y,x?Tc(q,n):null);if(st.u0+=et,st.u1+=et,y||x||q.kind==="door")return st;const P=Math.max(0,st.v1-(Math.min(si(n,J,st.u0,ot,l,c),si(n,J,st.u1,ot,l,c))-1.2));return{...st,v0:st.v0-P,v1:st.v1-P}},U=M?as+.1:.12,N=x?Tm(n):U,k=(bt=n.summer)!=null&&bt.verandahFt?n.summer.verandahFt*12:0,L=qy(_(f?1:1.03).getHex(),f),B=new le({map:L,roughness:f?.62:.74,side:Cn}),j=new le({color:1776153,roughness:.48,metalness:.35}),W=new le({map:jy(),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.2,side:Cn}),ct=ls(13081187,"tg",!1);ct.tex.repeat.set(1/ct.tileW,1/ct.tileH);const Et=!nn(n)||!!n.studio.pack&&n.studio.pack!=="ultimate"?new le({map:ct.tex,color:11577500,roughness:.95,side:Cn}):new le({color:n.studio.pack?14210509:12170926,roughness:1,side:Cn}),kt=d==="composite",oe=((Lt=Oy.find(([q])=>q.test(`${n.treatment??""} ${n.cladding??""}`)))==null?void 0:Lt[1])??6581363,Q=new le({color:kt?oe:_(d==="cedar"?.9:1),roughness:g}),ut=50*Re,Ct=M?as+.08:14*Re,vt=M?100*Re:50*Re,Wt=M?19*Re:14*Re,te=[],Jt={},me=!!((de=n.studio)!=null&&de.pack),rt=110*Re,at=(q,J=!0)=>(q.castShadow=J,q.receiveShadow=!0,i.add(q),q);for(const q of ie){let J=function(ht){const Mt=P(ht),he=Mt.u1-Mt.u0,Yt=Mt.v1-Mt.v0;Mt.u0+he/2,Mt.v0+Yt/2;const Ut=ot.openings.filter(Rt=>Rt!==ht).map(P),re=(Rt,Ot,Pt)=>{const Kt=Math.min(1e9,...Rt.filter(Ee=>Ee>-.01));return Kt<Ot?Kt<Pt?Kt/2:1.5:Ot<3?Ot:1.5},S=Rt=>Math.min(1e9,...we.map(Rt).filter(Ot=>Ot>-.01)),F=et?uf[d][0]*Re:0,G=Rt=>({left:Math.min(re(Ut.map(Ot=>Mt.u0-Ot.u1),Mt.u0-F,Rt),S(Ot=>Mt.u0-Ot[1])),right:Math.min(re(Ut.map(Ot=>Ot.u0-Mt.u1),st-Mt.u1-F,Rt),S(Ot=>Ot[0]-Mt.u1))}),X=Rt=>{const Ot=M?as-.1:0;for(const[Pt,Kt]of[[Rt.dark,E],[Rt.timber,B],[Rt.glass,W],[Rt.iron,j],[Rt.stud,A]])Pt.empty||Tt(Pt.geometry(),Kt,Ot)},z=11+ie.indexOf(q)*977+ot.openings.indexOf(ht)*131,ft=!!t&&ht.id===t,At=x?Tc(ht,n):null;if(At){const Rt=yc(z),Ot=G(5.2);ht.kind==="door"?wy(Rt,At,Mt,ht.hinges,Ot):My(Rt,At,Mt,!!ht.opening,Ot,ft),X(Rt);return}if(y){const Rt=(Kt,Ee)=>Math.max(.3,Math.min(ut,Ee-vt,...Kt.filter(Ce=>Ce>=0).map(Ce=>Ce/2))),Ot=ht.corner==="L"?0:Rt(Ut.map(Kt=>Mt.u0-Kt.u1),Mt.u0),Pt=ht.corner==="R"?0:Rt(Ut.map(Kt=>Kt.u0-Mt.u1),st-Mt.u1);{const Kt=new kn(90+K*7+ot.openings.indexOf(ht));Kt.mitred(Mt.u0,Mt.u1,Mt.v0,Mt.v1,Ot,Pt,ht.sillIn?ut:0,ut,0,Ct),Tt(Kt.geometry(),kt?Q:B)}if(kt){for(const Kt of wc(Mt.v0+6,Mt.v1-4))Ot>1&&Vt(Mt.u0-Ot/2,Kt,Ct),Pt>1&&Vt(Mt.u1+Pt/2,Kt,Ct);for(const Kt of wc(Mt.u0+4,Mt.u1-4))Vt(Kt,Mt.v1+ut/2,Ct),ht.sillIn&&Vt(Kt,Mt.v0-ut/2,Ct)}}if(Ml(ht)){const Rt=yc();Cy(Rt,Mt,{door:ht.kind==="door",opening:!!ht.opening,transomIn:ht.transomIn,casement:ht.casement,topHung:ht.topHung,midrailIn:ht.midrailIn,hinge:ht.hinges==="L"?1:-1,glass:ht.glass,leaded:ht.leaded,corner:ht.corner,lightIn:ht.lightIn,ajar:e},ft);for(const[Ot,Pt]of[[Rt.timber,I],[Rt.glass,W],[Rt.dark,E],[Rt.stud,No(n)==="White"?I:A]])Ot.empty||Tt(Ot.geometry(),Pt);return}const Bt=yc(z),Ht=G(3.2);ht.kind==="door"?Ry(Bt,Mt,{pair:he>40,hinges:ht.hinges,strips:!y,stable:/stable/i.test(`${ht.type} ${ht.label}`),ironwork:M||/sd/i.test(ht.type??"")?"band":d==="tg"?"tee15":"tee9"},Ht):h||ht.panes||ht.opening?Ey(Bt,Mt,ht.panes??1,!!ht.opening,Ht,ft):by(Bt,Mt,Ht),X(Bt)};const ot=n.walls[q],et=(q==="front"||q==="back")===Ue(n)?o:0,st=ot.frameLengthIn+et*2,P=ht=>T(ht,q,st,et),Y=ht=>{const Mt=t1(n,q,st,l,c,ht);for(const he of ot.openings){const Yt=P(he),Ut=new gd;he.corner&&(Yt.u0=Math.max(ht+.03,Yt.u0),Yt.u1=Math.min(st-ht-.03,Yt.u1)),Ut.moveTo(Yt.u0,Yt.v0),Ut.lineTo(Yt.u1,Yt.v0),Ut.lineTo(Yt.u1,Yt.v1),Ut.lineTo(Yt.u0,Yt.v1),Ut.lineTo(Yt.u0,Yt.v0),Mt.holes.push(Ut)}return Mt},$=Y(0),H=new Ur($,{depth:wr,bevelEnabled:!1}),K=ie.indexOf(q),nt=ht=>{var he;const Mt=ht.clone();if(ht.map){Mt.map=ht.map.clone(),Mt.map.version++;const Yt=((he=n.studio)==null?void 0:he.boards)==="vertical",Ut=K*.29,re=K*5/16;Mt.map.offset.set(Yt?re:Ut,Yt?Ut:re)}return Mt},xt=new jt(H,[nt(w),R]),it=e1(q,r,a);Jt[q]={o:it.o.clone().addScaledVector(it.u,et),u:it.u.clone(),n:it.n.clone()},xt.applyMatrix4(it.m),at(xt);const $t=new jt(me?new Ur(Y(wr+.1),{depth:rt-wr,bevelEnabled:!1}):new fh($),Et);$t.applyMatrix4(new fe().makeTranslation(0,0,wr+.05)),$t.applyMatrix4(it.m),at($t);const gt=(ht,Mt,he,Yt,Ut,re,S,F=!0)=>{const G=new jt(new ue(ht,Mt,he),Yt);return G.applyMatrix4(new fe().makeBasis(it.u,us,it.n)),G.position.copy(it.o).addScaledVector(it.u,Ut).addScaledVector(us,re).addScaledVector(it.n,S),at(G,F)},Tt=(ht,Mt,he=0)=>{const Yt=new jt(ht,Mt);return Yt.applyMatrix4(new fe().makeBasis(it.u,us,it.n)),Yt.position.copy(it.o).addScaledVector(it.n,he),at(Yt,Mt!==W)},Vt=(ht,Mt,he)=>te.push(it.o.clone().addScaledVector(it.u,ht).addScaledVector(us,Mt).addScaledVector(it.n,he));M&&Tt(my(st,Wp(n,q,st,l,c),ot.openings.map(ht=>P(ht)),Ll.loglap,as,{w:1,h:1}),nt(v));const ee=q==="front"||q==="back";for(const ht of[0,1]){const Mt=si(n,q,ht*st,st,l,c),he=Yt=>ht?st-Yt:Yt;if(y){const Yt=ee?Wt:0,Ut=vt-(ee?0:Wt),re=new kn(60+K*7+ht),S=ht?st-Ut+Yt:-Yt,F=ot.openings.find(z=>z.corner===(ht?"R":"L")),G=F&&P(F),X=G?[[0,G.v0],[G.v1,Mt]]:[[0,Mt]];for(const[z,ft]of X)re.board(S,S+Ut,z,ft,0,Wt,!0);if(Tt(re.geometry(),kt?Q:B),kt)for(const z of wc(7,Mt-9))(!G||z<G.v0-1||z>G.v1+1)&&Vt(he(vt*.42),z,Wt)}else if(ee===Ue(n)){const[Yt,Ut]=uf[d].map(F=>F*Re),re=M?as+.05:.1,S=new kn(60+K*7+ht);S.board(ht?st-Yt:-re,ht?st+re:Yt,0,Mt,-Ut,re,!0),Tt(S.geometry(),B),gt(.12,Mt,.06,R,he(Yt+.05),Mt/2,(M?as*.6:0)+.03,!1)}}const we=bm(n,q).map(ht=>[et+ht-Fa.w/2,et+ht+Fa.w/2]);we.forEach(([ht,Mt],he)=>{const Yt=new kn(90+K*7+he),Ut=Math.min(si(n,q,ht,st,l,c),si(n,q,Mt,st,l,c));Yt.board(ht,Mt,0,Ut,0,Fa.d+(M?as:0),!0),Tt(Yt.geometry(),B)}),ot.openings.forEach((ht,Mt)=>{const he=i.children.length;J(ht);for(let Yt=he;Yt<i.children.length;Yt++)i.children[Yt].userData.opening={wall:q,idx:Mt}});const pe=Ue(n)?{front:"Front · high side",back:"Back · low side",left:"Left end",right:"Right end"}[q]:q[0].toUpperCase()+q.slice(1),Pe=15+(q==="front"?k:0),_e=new nl({color:5989458}),Xt=new fi,ge=(ht,Mt,he,Yt)=>{const Ut=new jt(new ue(ht,.12,Mt),_e);Ut.position.set(he,0,Yt),Xt.add(Ut)};ge(st,.7,0,0),ge(.7,9,-st/2,0),ge(.7,9,st/2,0),Xt.applyMatrix4(new fe().makeBasis(it.u,us,it.n)),Xt.position.copy(it.o).addScaledVector(it.u,st/2).addScaledVector(it.n,Pe).setY(-3.3),Xt.userData.normal=it.n.clone(),i.add(Xt);const ve=n1(`${pe} · ${ri(n,q)}${(mt=n.studio)!=null&&mt.onSite&&(q==="front"||q==="back")?` · ${n.studio.onSite}`:""}`);ve.position.copy(it.o).addScaledVector(it.u,st/2).addScaledVector(it.n,Pe+9).setY(-3.3),ve.userData.normal=it.n.clone(),i.add(ve)}if(te.length){const q=new fc(new Ro(.14,8,6),new le({color:new se(oe).multiplyScalar(.6),roughness:.6}),te.length);te.forEach((J,ot)=>q.setMatrixAt(ot,new fe().makeTranslation(J))),i.add(q)}const D=new le({color:8219216,roughness:1}),Gt=at(new jt(new ue(r+.6,1.1,a+.6),new le({color:_(.7),roughness:1})));Gt.position.y=-.55;const dt=sl[((Ft=n.studio)==null?void 0:Ft.floor)??""],Nt=dt?(()=>{const q=Zy(dt);return q.repeat.set(r/48,a/32),new le({map:q,roughness:.75})})():Et,wt=at(new jt(new ue(r-1.6,.06,a-1.6),Nt),!1);wt.position.y=.04;{const q=x?2.4:.4,J=r/2-.85,ot=a/2-.85,et=[],st=[],P=$=>{for(const H of[0,1,2,0,2,3])et.push(...$[H]),st.push($[H][0],$[H][2])};if(Ue(n))P([[-J,l-q,-ot],[J,l-q,-ot],[J,c-q,ot],[-J,c-q,ot]]);else for(const $ of[-1,1])P([[0,c-q,-ot],[0,c-q,ot],[$*J,l-q,ot],[$*J,l-q,-ot]]);const Y=new gn;Y.setAttribute("position",new ye(et,3)),Y.setAttribute("uv",new ye(st,2)),Y.computeVertexNormals(),s.push(at(new jt(Y,Et),!1))}if(y&&tt(),y){const q=new le({color:9077848,roughness:.95}),J=45*Re,ot=45*Re,et=-1.1-J/2,st=[];for(let P=0;P<a-ot-.5;P+=12)st.push(P);st.push(a-ot);for(const P of st)at(new jt(new ue(r-ot*2,J,ot),q)).position.set(0,et,-a/2+ot/2+P);for(const P of[-1,1])at(new jt(new ue(ot,J,a),q)).position.set(P*(r/2-ot/2),et,0)}else{const q=Ue(n),J=q?r:a,ot=q?a:r,et=Math.max(3,Math.round(ot/12)+1);for(let st=0;st<et;st++){const P=at(new jt(q?new ue(J+.2,2.4,1.6):new ue(1.6,2.4,J+.2),D)),Y=-ot/2+1+st*(ot-2)/(et-1);q?P.position.set(0,-2.3,Y):P.position.set(Y,-2.3,0)}}let Zt=400;const It=(q,J,ot)=>{const et=new kn(++Zt),st=q>=ot,P=st?q:ot,Y=st?ot:q;et.board(-P/2,P/2,-J/2,J/2,-Y/2,Y/2),et.quad([P/2,-J/2,-Y/2],[-P/2,-J/2,-Y/2],[-P/2,J/2,-Y/2],[P/2,J/2,-Y/2]);const $=new jt(et.geometry(),B);return st||($.rotation.y=Math.PI/2),$},C=Jy($y(n)),b=(q,J)=>{const ot=C.clone();return ot.version++,ot.repeat.set(q/26,J/26),new le({map:ot,roughness:.97})},V=.4,Z=125*Re;if(Ue(n)&&y){const q={front:24,back:4,left:0,right:0,...((Qt=n.studio)==null?void 0:Qt.overhangIn)??{}},J=c-l,ot=a,et=Math.atan2(J,ot),st=Math.cos(et),P=190*Re,Y=Math.sqrt(J*J+ot*ot)+(q.front+q.back)/st,$=r+q.left+q.right,H=new le({color:2434858,roughness:.82}),K=Uo(n),nt=new le({color:_(f?.95:.8),roughness:g}),xt=K==="Match cladding"?nt:new le({color:Da[K],roughness:.55}),it=new fi;it.add(new jt(new ue($,ze,Y),H));const $t=Ut=>{const re=ls(u,"tg",!1);return re.tex.repeat.set(Ut/re.tileW,.25),re.tex.offset.y=Ut%7/8,new le({map:re.tex,roughness:g})},gt=(Ut,re,S,F)=>{const G=new jt(new ue(Ut,P,re),d==="cedar"&&K==="Match cladding"?$t(Math.max(Ut,re)):xt);G.position.set(S,-P/2+ze/2+.4,F),it.add(G)};gt($+1.6,.8,0,Y/2+.4),gt($+1.6,.8,0,-Y/2-.4),gt(.8,Y+1.6,-$/2-.4,0),gt(.8,Y+1.6,$/2+.4,0);const Tt=ze/2+.4-P;if(kt&&K!=="Match cladding"){const Ut=ze/2+.4-P/2,re=[];for(const G of[-1,1])for(const X of[-1,1]){const z=new jt(new ue(2.4,P+.1,2.4),xt);z.position.set(G*($/2-.3),Ut,X*(Y/2-.3)),it.add(z)}const S=G=>Array.from({length:Math.max(2,Math.round(G/30))},(X,z,ft=Math.max(2,Math.round(G/30)))=>-G/2+7+z*(G-14)/(ft-1));for(const G of[-.7,.7]){for(const X of S($))for(const z of[-1,1])re.push(new O(X,Ut+G,z*(Y/2+.82)));for(const X of S(Y))for(const z of[-1,1])re.push(new O(z*($/2+.82),Ut+G,X))}const F=new fc(new Ro(.24,10,6),xt,re.length);re.forEach((G,X)=>F.setMatrixAt(X,new fe().makeTranslation(G))),it.add(F)}const Vt=new le({color:kt&&K!=="Match cladding"?Da[K]:Da.Anthracite,roughness:.55}),ee=38*Re,we=28*Re,pe=-Y/2-.8,Pe=new jt(new ue($+1.6,ee,we),Vt);Pe.position.set(0,Tt+ee/2,pe-we/2),it.add(Pe);const _e=new jt(new ue($+1.6,we,32*Re),Vt);_e.rotation.x=Math.PI/5,_e.position.set(0,Tt+.24,pe-we/2-.6),it.add(_e);const Xt=kt&&K!=="Match cladding",ge=(Ut,re,S=!1)=>{const F=ls(u,"tg",f,S);return F.tex.repeat.set((S?re:Ut)/F.tileW,(S?Ut:re)/F.tileH),new jt(new ue(Ut,.7,re),Xt?xt:new le({map:F.tex,roughness:g}))},ve=q.front/st,ht=q.back/st,Mt=Y-ve-ht;for(const[Ut,re]of[[q.left,-1],[q.right,1]])if(Ut>0){const S=ge(Ut,Mt,!0);S.position.set(re*($/2-Ut/2),Tt+.35,(ht-ve)/2),it.add(S)}if(ve>0){const Ut=ge($,ve);Ut.position.set(0,Tt+.35,Y/2-ve/2),it.add(Ut)}if(ht>0){const Ut=ge($,ht);Ut.position.set(0,Tt+.35,-Y/2+ht/2),it.add(Ut)}it.rotation.x=-et;const he=.4,Yt=new O((q.right-q.left)/2,(c+l)/2-he-Tt/st,0).add(new O(0,Math.sin(et),Math.cos(et)).multiplyScalar((q.front-q.back)/st/2));it.position.copy(Yt),it.traverse(Ut=>{Ut.isMesh&&(Ut.castShadow=!0,Ut.receiveShadow=!0)}),i.add(it),s.push(it)}else if(y)lt();else if(Ue(n)){const q=c-l,J=a,ot=Math.atan2(q,J),et=(N-cf)/2,st=(J+N+cf)/Math.cos(ot),P=r+U*2,Y=.8,$=new fi,H=(gt,Tt,Vt,ee)=>{gt.position.set(Tt,Vt,ee),$.add(gt)};H(new jt(new ue(P,ze,st),b(P,st)),0,0,0),H(It(P+Y*2,Z,Y),0,ze/2+V-Z/2,st/2+Y/2);for(const gt of[-1,1])H(It(Y,Z,st+1.4),gt*(P/2+Y/2),ze/2+V-Z/2,-.7);H(new jt(new ue(P,3.7,.4),b(P,3.7)),0,ze/2-1.8,-st/2-.2);const K=P,nt=st+.4,xt=-.2;H(new jt(new ue(K,.1,nt),b(K,nt)),0,ze/2+.05,xt),H(new jt(new ue(K,.1,nt/2),b(K,nt/2)),0,ze/2+.14,xt+nt/4),$.rotation.x=-ot;const it=1;if($.position.set(0,(c+l)/2+it+ze/(2*Math.cos(ot))+Math.tan(ot)*et,et),x){const gt=ls(u,"tg",f);gt.tex.repeat.set(P/gt.tileW,st/gt.tileH);const Tt=new jt(new ue(P-.9,.3,st-.9),new le({map:gt.tex,roughness:g}));Tt.position.y=-ze/2-.15,$.add(Tt);const Vt=N/Math.cos(ot)+.6,ee=ls(u,"tg",f);ee.tex.repeat.set(P/ee.tileW,Vt/ee.tileH);const we=new jt(new ue(P,.5,Vt),new le({map:ee.tex,roughness:g}));we.position.set(0,ze/2-Z+.35,st/2-Vt/2),$.add(we)}const $t=new le({color:_(.78),roughness:.95});for(const[gt,Tt]of[[a/2-.75,c],[-a/2+.75,l]])at(new jt(new ue(r,it,1.5),$t)).position.set(0,Tt+it/2,gt);for(const gt of[-r/2+.75,r/2-.75]){const Tt=at(new jt(new ue(1.5,it,Math.hypot(q,J)),$t));Tt.rotation.x=-ot,Tt.position.set(gt,(c+l)/2+it/2,0)}$.traverse(gt=>{gt.isMesh&&(gt.castShadow=!0,gt.receiveShadow=!0)}),i.add($)}else{const q=c-l,J=r/2,ot=Math.atan2(q,J),et=Math.sqrt(q*q+J*J)+Py,st=U,P=N,Y=a+st+P,$=(P-st)/2,H=.8,K=Y,nt=x?ls(u,"tg",f):null;nt&&nt.tex.repeat.set(et/nt.tileW,Y/nt.tileH);const xt=nt?new le({map:nt.tex,roughness:g}):null,it=new le({color:_(f?.9:.8),roughness:.9}),$t=[];for(const gt of[-1,1]){const Tt=new fi;Tt.add(new jt(new ue(et,ze,Y),b(et,Y)));const Vt=new jt(new ue(.35,3.8,Y),b(3.8,Y));Vt.position.set(gt*(et/2+.15),ze/2-1.85,0),Vt.rotation.z=gt*ot,Tt.add(Vt);const ee=Math.cos(ot),we=Math.sin(ot),pe=ee*et+.4,Pe=c-we*et+ze/2-1.6;for(let Xt=-Y/2+3;Xt<Y/2;Xt+=6)$t.push(new O(gt*pe,Pe,Xt+$));if(x){const Xt=new jt(new ue(et-.6,.5,Y-1),xt);Xt.position.set(0,-ze/2-.2,0),Tt.add(Xt);for(const ge of[.06,.36,.68,.95]){const ve=new jt(new ue(1.75,1.75,Y-1.6),it);ve.position.set(gt*et*(ge-.5),-ze/2-1.3,0),Tt.add(ve)}}const _e=(Xt,ge,ve)=>{const ht=Math.tan(ot)*(ze/2+ve+.1),Mt=ge+ht,he=new jt(new ue(Mt,.1,K),b(Mt,K));he.position.set(gt*(-et/2+Xt-ht+Mt/2),ze/2+ve,0),Tt.add(he)};_e(0,et+.3,.05),_e(0,Math.min(19.7,et*.48),.14),Tt.rotation.z=-gt*ot,Tt.position.set(gt*Math.cos(ot)*(et/2),c-Math.sin(ot)*(et/2)+ze/2+.2,$),Tt.traverse(Xt=>{Xt.isMesh&&(Xt.castShadow=!0,Xt.receiveShadow=!0)}),i.add(Tt)}{const gt=Math.tan(ot),Tt=Math.cos(ot)*et+.4+1,Vt=c+ze/2+.2+(ze/2+V)/Math.cos(ot),ee=(x?5.3:Z)/Math.cos(ot);for(const we of[1,-1])for(const pe of[-1,1]){const Pe=new kn(++Zt),_e=(Mt,he,Yt)=>[Mt,Vt-Math.abs(Mt)*gt-(he?ee:0),Yt],[Xt,ge]=pe<0?[-Tt,-.02]:[.02,Tt],ve=pe<0?Xt:ge;Pe.quad(_e(Xt,!0,H),_e(ge,!0,H),_e(ge,!1,H),_e(Xt,!1,H),!1,void 0,gt*pe),Pe.quad(_e(Xt,!0,0),_e(Xt,!1,0),_e(ge,!1,0),_e(ge,!0,0),!1,void 0,gt*pe),Pe.quad(_e(Xt,!1,H),_e(ge,!1,H),_e(ge,!1,0),_e(Xt,!1,0),!1,void 0,gt*pe),Pe.quad(_e(Xt,!0,0),_e(ge,!0,0),_e(ge,!0,H),_e(Xt,!0,H),!1,void 0,gt*pe),Pe.quad(_e(ve,!0,0),_e(ve,!0,H),_e(ve,!1,H),_e(ve,!1,0),!0);const ht=at(new jt(Pe.geometry(),B));ht.position.z=we*(Y/2)+$,we<0&&(ht.rotation.y=Math.PI)}}if(d!=="weatherboard")for(const gt of[1,-1]){const Tt=new kn(++Zt),Vt=[[0,-5.2],[2.1,0],[0,5.2],[-2.1,0]],ee=.6;Tt.quad([...Vt[0],ee],[...Vt[1],ee],[...Vt[2],ee],[...Vt[3],ee],!0);for(let pe=0;pe<4;pe++){const Pe=(pe+1)%4;Tt.quad([...Vt[pe],0],[...Vt[Pe],0],[...Vt[Pe],ee],[...Vt[pe],ee],!0)}const we=at(new jt(Tt.geometry(),B));we.position.set(0,c-1.2,gt*(Y/2+H)+$),gt<0&&(we.rotation.y=Math.PI)}if($t.length){const gt=new fc(new Ro(.2,6,4),new le({color:12172477,roughness:.5,metalness:.4}),$t.length);$t.forEach((Tt,Vt)=>gt.setMatrixAt(Vt,new fe().makeTranslation(Tt))),i.add(gt)}}if(k){const q=a/2+.2,J=-.15,ot=n.summer.model!=="Kelmarsh",et=Ky();ot?(et.rotation=Math.PI/2,et.repeat.set(k/40,Math.round(r/4.9)/4)):et.repeat.set(r/40,Math.round(k/4.9)/4);const st=new le({color:9732703,roughness:.95});at(new jt(new ue(r,1.1,k),[st,st,new le({map:et,roughness:.92}),st,st,st])).position.set(0,J-.55,q+k/2);for(const[Y,$,H,K]of[[r,1.7,0,k-.85],[r,1.7,0,k/2],[1.7,k,-r/2+.85,k/2],[1.7,k,r/2-.85,k/2]])at(new jt(new ue(Y,2.2,$),st)).position.set(H,J-2.2,q+K);{const $=(xt,it,$t,gt,Tt,Vt,ee=!1)=>{const we=new kn;we.board(-$t/2,$t/2,-it/2,it/2,-xt/2,xt/2,ee),we.quad([-$t/2,it/2,-xt/2],[$t/2,it/2,-xt/2],[$t/2,-it/2,-xt/2],[-$t/2,-it/2,-xt/2],ee);const pe=new jt(we.geometry(),B);return pe.rotation.y=Math.PI/2,pe.position.set(gt,Tt,Vt),at(pe)},H=(c-l)/a,K=xt=>c+1+(xt-a/2)*H+(ze-Z+.1)*Math.hypot(1,H),nt=xt=>Ue(n)?K(q+k-2.75/2)+.15:l+(c-l)*(1-Math.abs(xt)/(r/2))-.3;for(const xt of[-1,1]){const it=xt*(r/2-1.375),$t=q+k-2.75/2,gt=nt(it)-J;$(2.75,gt,2.75,it,J+gt/2,$t,!0);const Tt=k-2.75,Vt=q+Tt/2,ee=29;$(2.75,1.9,Tt,it,J+ee,Vt),$(2.75,1.9,Tt,it,J+1,Vt);const we=Math.max(1,Math.round(Tt/9)-1);for(let pe=0;pe<=we;pe++)$(1.9,ee-2.8,1.9,it,J+1.9+(ee-2.8)/2,q+.95+(Tt-1.9)*pe/(we+1),!0)}}}function lt(){var _e;const q={front:24,back:1,left:4,right:4,...((_e=n.studio)==null?void 0:_e.overhangIn)??{}},J=190*Re,ot=.4,et=.8,st=r/2,P=(c-l)/st,Y=Math.cos(Math.atan(P)),$=J/Y,H=a/2+q.front,K=-a/2-q.back,nt=H-K,xt=(H+K)/2,it=st+q.left,$t=st+q.right,gt=Xt=>c-Math.abs(Xt)*P-ot,Tt=new fi,Vt=Uo(n),ee=Vt==="Match cladding",we=new le({color:ee?_(f?.95:.8):Da[Vt],roughness:ee?g:.55}),pe=new le({color:2434858,roughness:.82}),Pe=(Xt,ge,ve,ht,Mt,he,Yt)=>{const Ut=new Cl;Ut.moveTo(-ve,Xt(ve)),Ut.lineTo(0,Xt(0)),Ut.lineTo(ht,Xt(ht)),Ut.lineTo(ht,ge(ht)),Ut.lineTo(0,ge(0)),Ut.lineTo(-ve,ge(ve)),Ut.closePath();const re=new jt(new Ur(Ut,{depth:he,bevelEnabled:!1}),Yt);re.position.z=Mt,Tt.add(re)};Pe(gt,Xt=>gt(Xt)+$,it+et,$t+et,H,et,we),Pe(gt,Xt=>gt(Xt)+$,it+et,$t+et,K-et,et,we),Pe(Xt=>gt(Xt)+$-1.6,Xt=>gt(Xt)+$-.35,it,$t,K,nt,pe);for(const[Xt,ge]of[[it,-1],[$t,1]]){const ve=new jt(new ue(et,$,nt),we);ve.position.set(ge*(Xt+et/2),gt(Xt)+$/2,xt),Tt.add(ve)}for(const[Xt,ge]of[[it,-1],[$t,1]]){const ve=Xt/Y,ht=-ge*Math.atan(P),Mt=(Yt,Ut,re,S)=>{const F=ls(u,"tg",f);F.tex.repeat.set(Yt/F.tileW,Ut/F.tileH);const G=new jt(new ue(Yt,.6,Ut),!ee&&kt?we:new le({map:F.tex,roughness:g}));G.rotation.z=ht,G.position.set(ge*re*Y,gt(re*Y)+.35,S),Tt.add(G)};Mt(ve,q.front,ve/2,a/2+q.front/2);const he=ge<0?q.left:q.right;he>0&&Mt(he/Y,a,ve-he/Y/2,0)}Tt.traverse(Xt=>{Xt.isMesh&&(Xt.castShadow=!0,Xt.receiveShadow=!0)}),i.add(Tt),s.push(Tt)}function tt(){const q=n.studio.pack,J=new le({color:15921644,roughness:.6}),ot=new nl({color:16774358}),et=(H,K,nt,xt,it,$t,gt,Tt)=>{const Vt=Jt[H],ee=new jt(Tt??new ue(...it),$t);return ee.applyMatrix4(new fe().makeBasis(Vt.u,us,Vt.n)),ee.position.copy(Vt.o).addScaledVector(Vt.u,K).addScaledVector(us,nt).addScaledVector(Vt.n,xt),gt&&(ee.userData.outside={wall:H,id:gt}),at(ee)},st=-((me?rt:wr)+.4),P=(H,K,nt,xt=9)=>!n.walls[H].openings.some(it=>{const $t=Td(it,!0);return K>$t.u0-xt&&K<$t.u1+xt&&nt>$t.v0-xt&&nt<$t.v1+xt});if(q==="plus"||q==="ultimate"){for(let H=0;H<4;H++){const K=r*(H+.5)/4;P("back",K,450*Re)&&et("back",K,450*Re,st,[5.8,3.4,.5],J)}if(P("back",r-600*Re,1600*Re)&&et("back",r-600*Re,1600*Re,st-1,[9,8,3],J),q==="plus")for(const H of["left","right"]){const K=a/2,nt=1750*Re;P(H,K,nt,5)&&(et(H,K,nt,st-.6,[4.5,4.5,1],J),et(H,K,nt+2.4,st-2.4,[3.6,3.6,3.6],ot,void 0,new Ro(2,16,12)))}else for(const H of[-r/3,0,r/3])for(const K of[-a/4,a/4]){const nt=Ue(n)?l+(K+a/2)/a*(c-l):c-Math.abs(H)/(r/2)*(c-l),xt=new jt(new Os(1.7,1.7,.4,20),ot);xt.position.set(H,nt-.7,K),i.add(xt),s.push(xt)}}if(q==="ultimate")for(const H of ie){let K=1;const nt=n.walls[H].frameLengthIn,xt=n.walls[H].openings.filter(it=>!it.sillIn).map(it=>[it.fromLeftIn,it.fromLeftIn+it.widthIn]).sort((it,$t)=>it[0]-$t[0]);for(const[it,$t]of[...xt,[nt-1,nt]])it-K>1&&et(H,(it+K)/2,2.4,st,[it-K,4.8,.7],J),K=$t}const Y=new le({color:15001059,roughness:.55}),$=d==="loglap"?as:.1;for(const H of n.studio.outside??[])if(H.kind==="light"){const K=1800*Re;et(H.wall,H.atIn,K,$+.3,[0,0,0],j,H.id,new Os(1.5,1.5,.6,20)).rotateX(Math.PI/2),et(H.wall,H.atIn,K,$+1,[.9,.9,1.6],j,H.id),et(H.wall,H.atIn,K,$+2.7,[0,0,0],j,H.id,new Os(1.45,1.45,6.6,24));for(const xt of[-1,1])et(H.wall,H.atIn,K+xt*3.32,$+2.7,[0,0,0],ot,H.id,new Os(1.1,1.1,.06,20))}else{const $t=$+4+5.75;et(H.wall,H.atIn,9.6,$t,[32,22,11.5],Y,H.id),et(H.wall,H.atIn-5,9.6,$t+11.5/2+.05,[0,0,0],E,H.id,new Os(8.6,8.6,.3,32)).rotateX(Math.PI/2);for(let ee=0;ee<4;ee++)et(H.wall,H.atIn-5,9.6,$t+11.5/2+.3,[0,0,0],Y,H.id,new ph(2.2+ee*2.1,.13,6,36));for(const ee of[-1,1])et(H.wall,H.atIn+ee*11,-2.2,$t,[2,1.8,11.5+1],E,H.id);const Tt=n.walls[H.wall].frameLengthIn,Vt=si(n,H.wall,H.atIn,Tt,l,c)-11;et(H.wall,H.atIn,Vt,st-4,[33,11,8],J)}}return{group:i,width:r,depth:a,ridge:c,eaves:l,walls:Jt,porch:k,lid:s,low:x}}function s1(n,t){const e=nn(n),i=(t==="front"||t==="back")===Ue(n)&&!e?zp:0,s=n.walls[t].frameLengthIn+i*2,o=(n.eavesMm??1880)*Re,r=(n.ridgeMm??2184)*Re,a=Wp(n,t,s,o,r).flatMap(c=>[[c.u0,c.h0],[c.u1,c.h1]]),l=n.walls[t].openings.map(c=>{const d=Td(c,e,n.summer?Tc(c,n):null);d.u0+=i,d.u1+=i;const h=e||n.summer||c.kind==="door"?0:Math.max(0,d.v1-(Math.min(si(n,t,d.u0,s,o,r),si(n,t,d.u1,s,o,r))-1.2));return{o:c,u0:d.u0,u1:d.u1,v0:d.v0-h,v1:d.v1-h}});return{len:s,top:a,boxes:l}}const Hs=25.4,Wn=115,yr=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),hi="#243f34",bo="#5b6452",o1="#e6e7e1",ff="#cfe3ee",r1="#e05f24",a1="#f5c542",Fs={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function l1(n,t,e){const i=n.walls[t].frameLengthIn*Hs,s=e.fromLeftIn*Hs,o=s+e.widthIn*Hs;return t==="back"||t==="right"?[i-o,i-s]:[s,o]}function c1(n){var s,o,r,a,l,c,d;const t=h=>Number(h)||0,e=h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w),d:t(h.d)}),i=h=>[t(h[0]),t(h[1])];return{partitions:(s=n.partitions)==null?void 0:s.map(e),fittings:(o=n.fittings)==null?void 0:o.map(e),doors:(r=n.doors)==null?void 0:r.filter(h=>h.open in Fs&&h.shut in Fs).map(h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w)})),rooms:(a=n.rooms)==null?void 0:a.map(h=>({...h,x:t(h.x),y:t(h.y)})),sockets:(l=n.sockets)==null?void 0:l.map(i),spots:(c=n.spots)==null?void 0:c.map(i),switches:(d=n.switches)==null?void 0:d.map(i),consumer:n.consumer&&i(n.consumer)}}const d1={left:900,right:900,top:800,bottom:1150};function h1(n){var f,m;const t=n.walls.front.frameLengthIn*Hs,e=n.walls.left.frameLengthIn*Hs,i=c1(((f=n.studio)==null?void 0:f.plan)??{}),s=[],o=d1,r=(_,g,p,M,w,v="")=>s.push(`<rect x="${_}" y="${g}" width="${p}" height="${M}" fill="${w}" ${v}/>`),a=(_,g,p,M=105,w="")=>s.push(`<text x="${_}" y="${g}" font-size="${M}" text-anchor="middle" fill="${hi}" ${w}>${yr(p)}</text>`),l=(_,g="",p=hi)=>s.push(`<path d="${_}" fill="none" stroke="${p}" stroke-width="12" ${g}/>`);r(0,0,t,e,hi),r(Wn,Wn,t-2*Wn,e-2*Wn,"#fbf7ee");for(const _ of i.fittings??[]){const g=_.notIncluded?'stroke="#a3a69b" stroke-width="10" stroke-dasharray="46 34"':'stroke="#9a9d92" stroke-width="12"',p=_.notIncluded?"none":o1;if(_.kind==="wc"?(r(_.x+_.w*.08,_.y,_.w*.84,_.d*.3,p,`rx="25" ${g}`),s.push(`<ellipse cx="${_.x+_.w/2}" cy="${_.y+_.d*.64}" rx="${_.w*.4}" ry="${_.d*.36}" fill="${p}" ${g}/>`)):_.kind==="basin"?s.push(`<circle cx="${_.x+_.w/2}" cy="${_.y+_.d/2}" r="${_.w/2}" fill="${p}" ${g}/>`):r(_.x,_.y,_.w,_.d,p,g),_.kind==="shower"&&l(`M${_.x} ${_.y+_.d} L${_.x+_.w} ${_.y}`,_.notIncluded?'stroke-dasharray="46 34"':"","#a3a69b"),_.label){const M=_.x+_.w/2+35,w=_.y+_.d/2;s.push(`<text transform="translate(${M} ${w}) rotate(-90)" font-size="105" font-weight="700" text-anchor="middle" fill="${hi}">${yr(_.label)}</text>`,`<text transform="translate(${M+125} ${w}) rotate(-90)" font-size="88" text-anchor="middle" ${_.notIncluded?'font-weight="700" fill="#b3402a">NOT INCLUDED':`fill="${bo}">`}</text>`)}}for(const _ of i.partitions??[])r(_.x,_.y,_.w,_.d,bo);const c=(_,g,p,M,w)=>{const[v,R]=[_+M[0]*p,g+M[1]*p],[E,A]=[_+w[0]*p,g+w[1]*p];l(`M${_} ${g} L${v} ${R}`),l(`M${v} ${R} A${p} ${p} 0 0 ${M[0]*w[1]-M[1]*w[0]>0?1:0} ${E} ${A}`,'stroke-dasharray="40 30"')};for(const _ of i.doors??[])c(_.x,_.y,_.w,Fs[_.open],Fs[_.shut]);for(const _ of["front","back","left","right"])for(const g of n.walls[_].openings){const[p,M]=l1(n,_,g),w=_==="front"||_==="back",v=(p+M)/2,R=`${Math.round(g.widthIn*Hs)} x ${Math.round(g.heightIn*Hs)}`,E=_==="front"?e-Wn:_==="right"?t-Wn:0,A=(y,x="")=>w?r(p,E,M-p,Wn,y,x):r(E,p,Wn,M-p,y,x);if(g.kind==="door"){A("#fbf7ee");const y=g.hinges==="L";_==="front"&&c(y?p:M,e,M-p,Fs.down,y?Fs.right:Fs.left)}else A("#fff"),w?r(p,E+22,M-p,Wn-44,ff,`stroke="${hi}" stroke-width="10"`):r(E+22,p,Wn-44,M-p,ff,`stroke="${hi}" stroke-width="10"`),g.casement&&l(w?`M${v} ${E+22} v${Wn-44}`:`M${E+22} ${v} h${Wn-44}`);const I=_==="front"?e+(g.kind==="door"?M-p+130:150):-75;w?(a(v,I,R),g.kind==="door"&&a(v,I+115,`opens out, hinged ${g.hinges==="L"?"left":"right"}`,88,'fill-opacity="0.75"')):s.push(`<text transform="translate(${_==="left"?-70:t+150} ${v}) rotate(-90)" font-size="105" text-anchor="middle" fill="${hi}">${R}</text>`)}for(const[_,g]of i.spots??[])s.push(`<circle cx="${_}" cy="${g}" r="62" fill="${a1}" stroke="#8a6d00" stroke-width="10"/>`);(i.sockets??[]).forEach(([_,g],p)=>{r(_-68,g-68,136,136,r1,'rx="22"'),s.push(`<text x="${_}" y="${g+36}" font-size="100" font-weight="700" text-anchor="middle" fill="#fff">${p+1}</text>`)});for(const[_,g]of i.switches??[])s.push(`<circle cx="${_}" cy="${g}" r="58" fill="#fff" stroke="${hi}" stroke-width="14"/><text x="${_}" y="${g+30}" font-size="82" font-weight="700" text-anchor="middle" fill="${hi}">S</text>`);if(i.consumer){const[_,g]=i.consumer;r(_-95,g-66,190,132,bo,'rx="14"'),s.push(`<text x="${_}" y="${g+32}" font-size="86" font-weight="700" text-anchor="middle" fill="#fff">CU</text>`)}for(const _ of i.rooms??[]){if(_.x<0){s.push(`<text transform="translate(-70 ${_.y}) rotate(-90)" font-size="100" font-weight="700" text-anchor="middle" fill="${hi}">${yr(_.name)}</text>`),(_.lines??[]).forEach((g,p)=>s.push(`<text transform="translate(${-200-p*120} ${_.y}) rotate(-90)" font-size="82" text-anchor="middle" fill="${bo}">${yr(g)}</text>`));continue}a(_.x,_.y,_.name,150,'font-weight="700"'),(_.lines??[]).forEach((g,p)=>a(_.x,_.y+150+p*125,g,100,'fill-opacity="0.75"'))}const d=`stroke="${bo}" stroke-width="9"`,h=`fill="${bo}"`;s.push(`<path d="M0 -330 H${t} M0 -380 v100 M${t} -380 v100 M${t+420} 0 V${e} M${t+370} 0 h100 M${t+370} ${e} h100" fill="none" ${d}/>`);const u=_=>Math.round(_).toLocaleString("en-GB");return s.push(`<text x="${t/2}" y="-400" font-size="125" text-anchor="middle" ${h}>${u(t)}${(m=n.studio)!=null&&m.onSite?` (${yr(n.studio.onSite)})`:""}</text>`,`<text transform="translate(${t+580} ${e/2}) rotate(-90)" font-size="125" text-anchor="middle" ${h}>${u(e)}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 -800 ${t+o.left+o.right} ${e+o.top+o.bottom}" font-family="Inter, 'Segoe UI', Arial, sans-serif">${s.join("")}</svg>`}const xh={kind:"shed",model:"Kelmarsh",roof:"apex",clad:"shiplap",length:8,gable:6,extraIn:0,door:"single",treatment:"complete",paint:null,felt:"20kg",verandahFt:0,picks:{},metres:!1},cr={single:{type:"d_std",label:"Standard Shed Door",widthIn:25.98,button:"26 Inch"},stable:{type:"d_stable",label:"Stable Door (26in)",widthIn:25.98,button:"26 Inch Stable"},wide:{type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,button:"30 Inch"},double:{type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,button:"53 Inch Double"},sd2:{type:"d_sd_dbl",label:"Super Duty Double Door",widthIn:60.5,button:"60 Inch Double, standard"},sd:{type:"d_sd",label:"Super Duty Door",widthIn:30,button:"30 Inch Single"}},Qo={weatherboard:{button:"Weatherboard (Overlap)",record:"Weatherboard"},shiplap:{button:"Shiplap T&G",record:"Shiplap T&G"},heavy:{button:"Heavy Duty T&G (Flat)",record:"Heavy Duty T&G"},super:{button:"Super Duty 22mm Loglap",record:"22mm Loglap (Super Duty)"}},fl={pent:"Pent",rpent:"Reverse Pent",apex:"Apex",rapex:"Reverse Apex"},u1=[[0,"Standard Height"],[4,"+4in Extra Height"],[8,"+8in Extra Height"],[12,"+12in Extra Height"]],Co={Kelmarsh:{length:8,gable:8,roof:"apex"},Elkington:{length:8,gable:8,roof:"apex"},Welford:{length:12,gable:8,roof:"pent"},Stamford:{length:6,gable:8,roof:"apex"}},Xp=n=>n.roof==="apex"?n.gable:n.length,qp=n=>n.roof==="apex"?n.length:n.gable;function f1(n,t){n.roof==="apex"?n.gable=t:n.length=t}function p1(n,t){n.roof==="apex"?n.length=t:n.gable=t}const pf=n=>n.roof==="pent"||n.roof==="rpent",m1=n=>(n.roof==="apex"?$d(n.gable):Hd(n.length))-2*Dt,Ad=(n,t)=>cr[t].widthIn<=m1(n)+.01&&(t!=="double"||n.kind!=="potting"),Yp=n=>n.clad==="weatherboard"&&n.kind==="shed"&&n.gable<10&&n.extraIn<8;function ki(n){const t=[];if(n.kind==="summer"&&(n.clad!=="heavy"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),n.kind==="potting"&&(n.clad==="weatherboard"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),(n.roof==="rpent"||n.roof==="rapex")&&Yp(n)&&(n.roof=n.roof==="rpent"?"pent":"apex",t.push("The low side of a weatherboard shed is too low for a door, so the door has gone back on the high side. Add 8in of height to have it reversed.")),n.kind!=="summer"){const e=n.clad==="super"&&n.kind==="shed";if(e&&!/^sd/.test(n.door)?n.door="sd2":!e&&/^sd/.test(n.door)&&(n.door="single"),!Ad(n,n.door)){const i=(e?["sd","single"]:["wide","single"]).find(s=>Ad(n,s))??"single";i!==n.door&&(n.door=i,t.push("That door is too wide for this size, so it's gone back to a smaller one."))}}return n.kind==="shed"&&n.clad==="super"&&n.felt==="20kg"&&(n.felt="40kg"),(n.kind!=="summer"||n.model==="Stamford")&&(n.verandahFt=0),t}function Rd(n,t){n.cladding=t.kind==="summer"&&t.model==="Stamford"&&t.clad==="heavy"?"15mm Loglap":Qo[t.clad].record,n.treatment=t.paint??(t.treatment==="complete"||t.kind==="summer"?"Complete 'golden brown' treatment":t.treatment==="base"?"Base Only":"No"),n.covering=t.felt==="epdm"?"EPDM rubber":t.felt==="40kg"?"Black 40kg felt":"Green mineral felt",t.metres?n.metres=!0:delete n.metres,n.summer&&(t.verandahFt?n.summer.verandahFt=t.verandahFt:delete n.summer.verandahFt);const e=jp(t);return n.eavesMm=e.eavesMm+t.extraIn*25.4,n.ridgeMm=e.ridgeMm+t.extraIn*25.4,n}const g1=n=>({...n,extraIn:0});function jp(n){if(n.kind==="summer")return Uf({model:n.model,lengthFt:n.length,widthFt:n.gable,cladding:Qo[n.clad].record,roof:pf(n)?"pent":"apex"});const t=`${n.length} x ${n.gable}`,e=cr[n.door],i=a=>_1(Kd({size:t,roof:a,cladding:Qo[n.clad].record,door:e}));if(n.kind==="potting")return v1(n,i(pf(n)?"pent":"apex"));if(n.roof==="apex"||n.roof==="pent")return i(n.roof);const s=i("pent"),o=s.walls.front.openings;if(n.roof==="rpent")return s.roof="reverse pent",s.walls.front.openings=[],s.walls.back.openings=o,s;const r=i("apex");return r.walls.front.openings=[],r.walls.right.openings=o,r}function _1(n){for(const t of ie)for(let e=0;e<12&&n.walls[t].openings.some(i=>i.kind==="window")&&!(!zd(n).some(a=>a.startsWith(t))&&!Yd(n).some(a=>a.startsWith(t)));e++){const i=Kn(n);if(Xd(i,t,"left").ok){n.walls[t].openings=i.walls[t].openings;break}const s=n.walls[t].openings,o=s.filter(a=>a.kind==="window").sort((a,l)=>a.fromLeftIn-l.fromLeftIn).pop(),r=(o.panes??1)-1;r?Object.assign(o,{panes:r,widthIn:Math.round(xn[r]*100)/100,type:`joinery_window_${r}_pane`,label:`${r}-pane window`}):s.splice(s.indexOf(o),1)}return n}function v1(n,t){const e=n.roof==="pent"?"front":"left",i={kind:"door",...cr[n.door],heightIn:68.5,fromLeftIn:0,hinges:"R"};delete i.button,t.potting=!0;for(const c of ie)t.walls[c].openings=[];const s=n.roof==="pent"?"right":"front",o=n.roof==="pent"?"left":"back",r=Dt,a=t.walls[s].frameLengthIn,l=c=>({...Bf(!1),fromLeftIn:Math.round(c*100)/100});i.fromLeftIn=Math.round((a-r-i.widthIn)*100)/100,t.walls[s].openings=[...i.fromLeftIn-2*r>=ka?[l(r)]:[],i],a>=ka+2*r&&(t.walls[o].openings=[l(a-r-ka)]);for(let c=4;c>0&&(t.walls[e].openings=Array.from({length:c},(d,h)=>l(h*1e3)),!Xd(t,e,"middle").ok);c--)t.walls[e].openings=[];return t}const x1=n=>Gf(Rd(jp(g1(n)),n)),pl="https://insheds.co.uk/products/",w1={"weatherboard apex":"weatherboard-apex","weatherboard pent":"weatherboard-pent","shiplap apex":"shiplap-apex","shiplap pent":"shiplap-pent","heavy apex":"heavy-duty-apex","heavy pent":"heavy-duty-pent","super apex":"super-duty-apex","super pent":"super-duty-apex","potting apex":"potting-shed-apex-1","potting pent":"potting-shed-pent",Kelmarsh:"summerhouse-kelmarsh-summer-room-shiplap",Elkington:"summerhouse-elkington-summer-room",Welford:"welford-summerhouse",Stamford:"summerhouse-stamford"};function M1(n){const t=n.roof==="pent"||n.roof==="rpent"?"pent":"apex";return w1[n.kind==="summer"?n.model:n.kind==="potting"?`potting ${t}`:`${n.clad} ${t}`]??null}function y1(n,t){let e=t;const i=()=>{throw new Error(`can't read the options at ${e}`)},s=()=>{for(;;){for(;/\s/.test(n[e]??"");)e++;if(n.startsWith("//",e))for(;e<n.length&&n[e]!==`
`;)e++;else if(n.startsWith("/*",e)){const a=n.indexOf("*/",e);e=a<0?i():a+2}else return}},o=()=>{const a=n[e++];let l="";for(;;){e>=n.length&&i();const c=n[e++];if(c===a)return l;if(c!=="\\"){l+=c;continue}const d=n[e++];d==="u"?(l+=String.fromCharCode(parseInt(n.slice(e,e+4),16)),e+=4):d==="x"?(l+=String.fromCharCode(parseInt(n.slice(e,e+2),16)),e+=2):d!==`
`&&(l+={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"}[d]??d)}},r=()=>{s();const a=n[e];if(a==="["){const c=[];for(e++;;){if(s(),n[e]==="]")return e++,c;if(n[e]===","){e++;continue}c.push(r()),s(),n[e]!==","&&n[e]!=="]"&&i()}}if(a==="{"){const c=Object.create(null);for(e++;;){if(s(),n[e]==="}")return e++,c;if(n[e]===","){e++;continue}let d;if(n[e]==='"'||n[e]==="'")d=o();else{const h=/^[\w$-]+/.exec(n.slice(e,e+80));h||i(),d=h[0],e+=d.length}s(),n[e++]!==":"&&i(),c[d]=r(),s(),n[e]!==","&&n[e]!=="}"&&i()}}if(a==='"'||a==="'"||a==="`")return o();const l=/^-?[\w.+$]+/.exec(n.slice(e,e+60));return l||i(),e+=l[0].length,{true:!0,false:!1,null:null,undefined:void 0}[l[0]]??(isNaN(Number(l[0]))?null:/^(true|false|null|undefined)$/.test(l[0])?!1:Number(l[0]))};return r()}const mf=n=>{try{return JSON.parse(String(n??""))}catch{return null}};function Kp(n,t,e){var s,o,r,a;const i="option_sets_searchable";for(let l=n.indexOf(i);l>=0;l=n.indexOf(i,l+i.length)){const c=n.indexOf("=",l+i.length);if(c<0||c-l-i.length>9)continue;const d=n.indexOf("[",c);let h;try{h=y1(n,d)}catch{continue}const u=(s=h.find(g=>{var p,M,w;return(w=(M=(p=g==null?void 0:g.conditions)==null?void 0:p.option_set_products)==null?void 0:M.some)==null?void 0:w.call(M,v=>(v==null?void 0:v.product_id)===`gid://shopify/Product/${t}`)}))==null?void 0:s.data;if(!Array.isArray(u==null?void 0:u.options))continue;const f=g=>Array.isArray(g==null?void 0:g.option_types)&&g.option_types.length>0,m=g=>{const p=String(g.title??"").replace(/balcony/gi,"Verandah"),M=g.option_types.length===1,w=g.type==="checkbox"||+g.multi_select==1||!+g.is_required&&M&&!/paint/i.test(p);return{title:p,multi:w,values:g.option_types.filter(v=>!(w&&/opening window/i.test(v.label??""))).map(v=>{var R;return{label:String(v.label??"").replace(/balcony/gi,"Verandah"),price:+v.additional_price||0,def:!!v.is_default,colour:(R=/#[0-9a-f]{6}/i.exec(String(v.color_code??v.colour_code??"")))==null?void 0:R[0]}})}},_={};for(const g of u.options){if(g.type!=="group")continue;const p=(r=(((o=mf(g.conditions_serialized))==null?void 0:o.conditionOptions)??[]).find(w=>w.id==="variant"))==null?void 0:r.value;if(!p)continue;const M=((a=mf(g.metadata))==null?void 0:a.childOptions)??[];_[p]=M.map(w=>u.options.find(v=>v.id===w)).filter(f).map(m)}if(!Object.keys(_).length&&!u.options.some(g=>g.type==="group"))for(const g of e)_[g]=u.options.filter(p=>p.is_active_option!==0&&f(p)).map(m);return _}return null}const Ua={};function b1(n){return Ua[n]??(Ua[n]=(async()=>{const t=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[e,i]=await Promise.all([t(`${pl}${n}.js`).then(r=>r.json()),t(`${pl}${n}`).then(r=>r.text())]),s=(e.variants??[]).flatMap(r=>{const a=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(r.title??"");return a?[{title:r.title,a:Math.max(+a[1],+a[2]),b:Math.min(+a[1],+a[2]),pounds:r.price/100}]:[]}),o=Kp(i,e.id,s.map(r=>r.title));if(!s.length||!o)throw new Error("no prices on the page");return{variants:s,groups:o}})().catch(t=>{throw delete Ua[n],t}))}function wh(n,t){const e=Math.max(t.length,t.gable),i=Math.min(t.length,t.gable);return n.variants.find(s=>s.a===e&&s.b===i)??n.variants.filter(s=>s.a>=e&&s.b>=i).sort((s,o)=>s.a*s.b-o.a*o.b||s.pounds-o.pounds)[0]??null}function ia(n,t){const e=wh(n,t),i=t.length*t.gable;if(e)return n.groups[e.title]??[];const s=[...n.variants].sort((o,r)=>Math.abs(o.a*o.b-i)-Math.abs(r.a*r.b-i))[0];return(n.groups[s==null?void 0:s.title]??[]).map(o=>({...o,values:o.values.map(r=>({...r,price:0}))}))}const Sn=(n,t)=>t.test(n.title.trim()),Io=(n,t)=>n.find(e=>Sn(e,t)),We={treatment:/^treatment/i,paint:/paint/i,door:/^door$/i,felt:/roof(ing)? felt/i,roof:/^roof ?type$/i,opening:/opening window/i,verandah:/verandah|veranda/i,cladding:/^(cladding|type)$/i},Mh=n=>/stable/i.test(n)?"stable":/53|double/i.test(n)?"double":/\b30\b/.test(n)?"wide":/\b26\b/.test(n)?"single":null,ml=n=>/epdm|rubber/i.test(n)?"epdm":/40|heavy/i.test(n)?"40kg":"20kg",gl=n=>/15\s*mm\s*heavy\s*duty/i.test(n.label),Zp=(n,t)=>t.values.find(e=>n.clad==="heavy"?/heavy|15\s*mm\s*loglap/i.test(e.label):n.clad==="super"?/super|loglap/i.test(e.label):/shiplap/i.test(e.label)),S1={"4x3":[1,0],"4x4":[1,1],"5x5":[2,1],"6x4":[2,2],"7x5":[3,2],"6x6":[2,1],"8x5":[4,2],"8x6":[4,3],"7x7":[3,2],"9x7":[4,3],"10x6":[4,3],"8x8":[4,3],"10x8":[4,3],"12x8":[6,4],"12x5":[4,4],"14x8":[6,5]},Jp=n=>/toughened/i.test(n.label);function Qp(n,t,e){var s;const i=t?(s=S1[`${t.a}x${t.b}`])==null?void 0:s[e.roof==="pent"||e.roof==="rpent"?1:0]:0;return i&&n.price?Math.round(n.price/i*100)/100:n.price?8:0}const gf=n=>ie.reduce((t,e)=>t+n.walls[e].openings.reduce((i,s)=>i+(s.kind==="window"?s.panes??1:0),0),0),E1=n=>ie.some(t=>n.walls[t].openings.some(e=>e.kind==="window"&&e.opening));function yh(n,t){const e=ia(n,t),i=[],s=Io(e,We.paint),o=Io(e,We.door),r=Io(e,We.felt),a=Io(e,We.verandah);return e.length&&(t.paint&&!(s!=null&&s.values.some(l=>l.label===t.paint))&&(t.paint=null,i.push("We don't hand paint this one, so the paint has come off.")),o&&!/^sd/.test(t.door)&&!o.values.some(l=>Mh(l.label)===t.door)&&(t.door="single",i.push("That door isn't offered at this size, so it's gone back to the 26 inch one.")),r&&!r.values.some(l=>ml(l.label)===t.felt)&&(t.felt=ml(r.values[0].label),i.push("That roof covering isn't offered on this one, so it's gone back to the standard felt.")),t.verandahFt&&!(a!=null&&a.values.some(l=>parseInt(l.label,10)===t.verandahFt))&&(t.verandahFt=0,i.push("There's no verandah on this one."))),i}function tm(n,t,e,i){var f;const s=wh(n,t);if(!s)return{total:null,lines:[],why:"This is bigger than our standard sizes. We'll quote for your complete design."};const o=ia(n,t),r=t.kind==="summer"?`${t.model} summer house`:t.kind==="potting"?"Potting shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy duty",super:"Super Duty"}[t.clad]} shed`,a=`${Math.max(t.length,t.gable)} x ${Math.min(t.length,t.gable)}`,l=s.a===Math.max(t.length,t.gable)&&s.b===Math.min(t.length,t.gable),c=[{label:`${r}, ${a}${l?"":", made to size"}`,price:s.pounds}],d=(m,_)=>{_>0&&c.push({label:m,price:Math.round(_*100)/100})};t.extraIn&&d(`${t.extraIn}in extra height`,s.pounds*.05*(t.extraIn/4));let h;for(const m of o){let _;if(!Sn(m,We.roof)){if(Sn(m,We.opening)){t.kind==="summer"&&t.model==="Stamford"&&E1(i)&&d("Opening windows",((f=m.values.find(g=>/^yes/i.test(g.label)))==null?void 0:f.price)??0);continue}if(Sn(m,We.paint))_=t.paint?m.values.find(g=>g.label===t.paint):void 0;else if(Sn(m,We.treatment))_=t.paint?void 0:m.values.find(g=>(t.treatment==="complete"?/complete/i:t.treatment==="base"?/base/i:/^no\b/i).test(g.label));else if(Sn(m,We.door))_=m.values.find(g=>Mh(g.label)===t.door);else if(Sn(m,We.felt))_=m.values.find(g=>ml(g.label)===t.felt);else if(Sn(m,We.verandah))_=t.verandahFt?m.values.find(g=>parseInt(g.label,10)===t.verandahFt):void 0;else if(Sn(m,We.cladding))_=Zp(t,m);else{const g=t.picks[m.title]??(m.multi?[]:m.values.filter(p=>p.def).map(p=>p.label));for(const p of m.values)g.includes(p.label)&&(Jp(p)?d(`Toughened glass, ${gf(i)} panes`,Qp(p,s,t)*gf(i)):d(m.multi||/delivery/i.test(m.title)?p.label:`${m.title}: ${p.label}`,p.price));if(t.kind==="summer"&&t.clad==="heavy"){const p=m.values.find(gl);p&&d("15mm heavy duty cladding",p.price)}continue}_&&d(Sn(m,We.paint)?`Hand painted ${_.label}`:Sn(m,We.felt)?t.felt==="epdm"?"EPDM rubber roof":`${_.label} felt`:Sn(m,We.door)?`${_.label} door`:_.label,_.price)}}t.kind==="summer"&&t.model!=="Stamford"&&t.clad==="heavy"&&!o.some(m=>m.values.some(gl))&&(h="Heavy duty on this summer house is priced by the office.");const u=jd(e,i,{openers:!(t.kind==="summer"&&t.model==="Stamford")});for(const m of u.priced??[])c.push(m);return h?{total:null,lines:[],why:h}:{total:Math.round(c.reduce((m,_)=>m+_.price,0)*100)/100,lines:c}}const tr=n=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`,T1=n=>/loglap/i.test(n)?"loglap":/heavy/i.test(n)?"heavy":/cedar/i.test(n)?"cedar":/composite/i.test(n)?"composite":null,Na={};function A1(n){const t=`${n.toLowerCase()}-studio`;return Na[t]??(Na[t]=(async()=>{const e=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[i,s]=await Promise.all([e(`${pl}${t}.js`).then(r=>r.json()),e(`${pl}${t}`).then(r=>r.text())]),o=R1(i);if(!o.length)throw new Error("no sizes");return{variants:o,groups:Kp(s,i.id,[...new Set(o.map(r=>`${r.length}x${r.depth}`))])??{}}})().catch(e=>{throw delete Na[t],e}))}function R1(n){return(n.variants??[]).flatMap(t=>{var o;const e=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(t.option1??""),i=T1(t.option2??""),s=(o=/^\s*(essential|plus|ultimate)/i.exec(t.option3??""))==null?void 0:o[1].toLowerCase();return e&&i&&s&&t.available!==!1?[{length:+e[1],depth:+e[2],clad:i,pack:s,pounds:+t.price/100,was:(+t.compare_at_price||0)/100}]:[]})}const bh=(n,t,e=t.pack)=>n.variants.find(i=>i.length===t.length&&i.depth===t.depth&&i.clad===t.clad&&i.pack===e)??null,Pl=(n,t)=>!n||n.variants.some(e=>e.length===t.length&&e.depth===t.depth);function em(n,t){const e=[...n.variants].sort((i,s)=>Math.abs(i.length-t.length)+Math.abs(i.depth-t.depth)-Math.abs(s.length-t.length)-Math.abs(s.depth-t.depth))[0];return e?n.groups[`${e.length}x${e.depth}`]??[]:[]}const Sh=(n,t)=>em(n,t).flatMap(e=>e.values).find(e=>/ground\s*screw/i.test(e.label))??null,Ya=(n,t,e)=>{var i;return n?((i=em(n,t).find(s=>e.test(s.title)))==null?void 0:i.values)??[]:[]},Lo=n=>`£${n.toLocaleString("en-GB",Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2})}`,On=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),je=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${On(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,Rn=(n,t="")=>`<div class="optrow${t}">${n}</div>`,Bn=n=>`<div class="plbl">${On(n)}</div>`,er=n=>`<div class="tip">${n}</div>`,So=n=>n>0?` <span class="pr">+${tr(n)}</span>`:"",br=(n,t,e,i)=>`<details class="acc" ${n.open.has(t)?"open":""} data-sec="${t}"><summary>${e}</summary><div class="accbody">${i}</div></details>`;function nm(n){return`<div class="topchoice">${Bn("Building type")}${Rn(je("kind","shed","Shed",n==="shed")+je("kind","summer","Summer House",n==="summer")+je("kind","potting","Potting Shed",n==="potting"))}
    ${Rn(je("kind","garden","Garden Rooms",n==="garden"))}</div>`}function C1(n,t,e){if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!n.product)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const i=tm(n.product,n.c,t,n.rec);return i.total===null?`<b class="big-price">Contact us for a quote</b><small>${On(i.why)}</small>`:`<b class="big-price">${tr(i.total)}</b><button type="button" class="link" data-c="summary" aria-expanded="${e}">${e?"Hide what's included ▴":"See what's included ▾"}</button>
    ${e?`<div class="sum">${i.lines.map(s=>`<div><span>${On(s.label)}</span><span>${tr(s.price)}</span></div>`).join("")}</div>`:""}`}function I1(n){const{c:t}=n,e=t.metres,i=o=>e?(o*.3048).toFixed(2):String(Math.round(o*100)/100),s=(o,r,a)=>`<label class="field"><span>${r} (${e?"m":"ft"})</span><input type="number" name="${o}" value="${i(a)}" min="${e?.9:3}" max="${e?12:40}" step="${e?.1:1}" inputmode="decimal"></label>`;return Rn(je("unit","ft","Feet",!e)+je("unit","m","Metres",e))+`<div class="fields">${s("width","Width",Xp(t))}${s("depth","Depth",qp(t))}</div>`}function L1(n){const{rec:t,c:e}=n,i=Bm(t),s=zm(t),o=Qr(t)&&!t.summer&&!t.potting,r=(c,d,h,u)=>Rn(`${je(c,"-1","−",!1,` aria-label="${h}"`)}<span class="optbtn sel count" aria-live="polite">${d}</span>${je(c,"1","+",!1,` aria-label="${u}"`)}`);let a=Bn("Windows")+r("windows",`${i} window${i===1?"":"s"}`,"One fewer window","One more window")+er(o?"Windows side by side are made as one frame of up to four. Drag a window along its wall to move it.":"Use + and − to change how many, then drag them along the walls to where you want them.");const l=ie.filter(c=>t.walls[c].openings.some(d=>d.kind==="window"));if(l.length){const c=d=>Ue(t)&&(d==="left"||d==="right")?`${d==="left"?"Left":"Right"} end`:`${d[0].toUpperCase()}${d.slice(1)} wall`;a+=`<div class="aligns">${Bn("Position windows")}${l.map(d=>{const h=t.walls[d].openings.reduce((f,m)=>f+(m.kind==="window"?o?m.panes??1:1:0),0),u=d==="left"?[["right","Towards front"],["middle","Centre"],["left","Towards back"]]:d==="right"?[["left","Towards front"],["middle","Centre"],["right","Towards back"]]:[["left","Towards left"],["middle","Centre"],["right","Towards right"]];return`<div class="atitle">${c(d)} · ${h} window${h===1?"":"s"}</div>${Rn(u.map(([f,m])=>je("align",`${d}:${f}`,m)).join(""))}`}).join("")}</div>`,a+=Bn("Opening windows")+r("openers",`${s} of ${t.summer||t.potting||!o?i:ie.reduce((d,h)=>d+t.walls[h].openings.filter(u=>u.kind==="window").length,0)} opening`,"One fewer opening window","One more opening window")+er(`Click any window on the building to choose which ones open.${e.kind==="shed"&&!o?" Standard windows are fixed, so an opening one is made as a joinery window.":""}`)}return a}const P1={No:"None"};function D1(n){var u;const{c:t,product:e}=n,i=e?ia(e,t):U1(t),s=e?wh(e,t):null;let o=L1(n);const r=f=>Io(i,f),a=f=>f>4?" wrap":"",l=r(We.treatment),c=r(We.paint);if(t.kind==="summer"?o+=Bn("Treatment")+er("Every summer house is treated before it leaves us, so there's nothing to add."):l&&(o+=Bn(l.title)+(t.paint?Rn('<span class="optbtn sel">Full treatment, included with paint</span>'):Rn(l.values.map(f=>{const m=/complete/i.test(f.label)?"complete":/base/i.test(f.label)?"base":"no";return je("treatment",m,On(f.label)+So(f.price),t.treatment===m)}).join("")))),c){const f=((u=c.values[0])==null?void 0:u.price)??0;o+=Bn(c.title)+Rn(je("paint","","None",!t.paint))+`<div class="swatches">${c.values.map(m=>`<button type="button" class="sw${t.paint===m.label?" sel":""}" data-c="paint" data-v="${On(m.label)}" style="background:${m.colour??"#ccc"}" title="${On(m.label)}" aria-label="${On(m.label)}"${t.paint===m.label?' aria-pressed="true"':""}></button>`).join("")}</div>`+er(`${t.paint?`<b>${On(t.paint)}.</b> `:""}${t.kind==="summer"||t.paint||t.treatment!=="complete"?"":"Treated golden brown to start with; choose No to leave it untreated. "}${f?`Hand painting is +${tr(f)} at this size${t.kind==="summer"?"":", and includes full treatment"}.`:""}`)}if(t.kind!=="summer"){const f=r(We.door),m=t.clad==="super"&&t.kind==="shed"?["sd2","sd"]:["single","stable","wide","double"],_=f&&!/^sd/.test(m[0])?f.values.flatMap(g=>{const p=Mh(g.label);return p?[{k:p,label:g.label,price:g.price}]:[]}):m.map(g=>({k:g,label:cr[g].button,price:0}));o+=Bn("Door")+Rn(_.filter(g=>Ad(t,g.k)).map(g=>je("door",g.k,On(g.label)+So(g.price),t.door===g.k)).join(""))}const d=r(We.verandah);d&&t.kind==="summer"&&t.model!=="Stamford"&&(o+=Bn(d.title)+Rn(d.values.map(f=>{const m=parseInt(f.label,10)||0;return je("verandah",String(m),On(m?`${m}ft`:"None")+So(f.price),t.verandahFt===m)}).join("")));const h=r(We.felt);h&&(o+=Bn(h.title)+Rn(h.values.map(f=>{const m=ml(f.label);return je("felt",m,On(f.label.replace(/ upgrade$/i,""))+So(f.price),t.felt===m)}).join("")));for(const f of i){if(Object.values(We).some(g=>Sn(f,g)))continue;const m=f.values.filter(g=>!gl(g));if(!m.length)continue;const _=t.picks[f.title]??[];o+=Bn(f.title)+Rn(m.map(g=>{const p=f.multi||_.length?_.includes(g.label):g.def||!m.some(w=>w.def)&&g===m[0],M=Jp(g)?g.price?` <span class="pr">+${tr(Qp(g,s,t))} per window</span>`:"":So(g.price);return je("pick",`${f.multi?"m":"s"}:${f.title}:${g.label}`,On(P1[g.label]??g.label)+M,p)}).join(""),a(m.length))}return o}const U1=n=>{const t=(s,o,...r)=>({title:s,multi:o,values:r.map((a,l)=>({label:a,price:0,def:!o&&l===0}))}),e={title:"Hand Painted",multi:!1,values:[["Anthracite","#343643"],["Battleship Grey","#515662"],["Black","#1e191b"],["Forest Green","#5a685c"],["French Grey","#c8c8ab"],["Gardenia","#fffbe8"],["Light Grey","#c4c3c8"],["Sage Green","#97a58c"]].map(([s,o])=>({label:s,price:0,def:!1,colour:o}))},i=[t("Delivery and Assembly",!1,"Delivery Only","Delivery & Assembly"),t("Groundworks",!0,"Groundscrew Base")];return n.kind==="summer"?[e,t("Verandah",!1,"No Verandah","2' Verandah","3' Verandah","4' Verandah"),t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),...i]:[t("Treatment",!1,"No","Base Only","Complete 'golden brown' treatment"),e,t("Roofing Felt",!1,...n.clad==="super"?[]:["20kg"],"40kg","EPDM Rubber roof upgrade"),t("Full Length Shelf",!1,"No","1","2"),t("Add-ons",!0,"3×3 Treated Bearers","Internal Breathable Lining","Toughened Glass"),...i]};function N1(n){const{c:t}=n,e=d=>`<div class="optstack">${d}</div>`,i=Yp(t),s=t.kind==="shed"?["pent","rpent","apex","rapex"]:["pent","apex"],o=n.product?ia(n.product,t):[],r=Io(o,We.cladding),a=o.flatMap(d=>d.values).find(gl),l=d=>{var h;return So(r&&((h=Zp({...t,clad:d},r))==null?void 0:h.price)||(t.kind==="summer"&&d==="heavy"?(a==null?void 0:a.price)??0:0))};let c=nm(t.kind)+br(n,"size","Size",I1(n))+br(n,"height","Height",e(u1.map(([d,h])=>je("height",String(d),h,t.extraIn===d)).join(""))+er("Extra height adds 5% of the building price for every 4in."))+br(n,"roof","Roof type",e(s.map(d=>je("roof",d,fl[d],t.roof===d,i&&/^r/.test(d)?" disabled":"")).join(""))+(t.kind==="shed"?er(i?"The low side of a weatherboard shed is 5ft 6in, too low for a door. Add 8in of height to have the roof reversed.":"Reverse Pent has the door on the low side. Reverse Apex has it on the long side, under the eaves."):""));return t.kind==="summer"?c+=`<div class="topchoice">${Bn("Summer house")}${Rn(["Kelmarsh","Elkington","Welford","Stamford"].map(d=>je("model",d,d,t.model===d)).join(""))}
      ${Bn("Cladding")}${Rn(je("clad","shiplap","Shiplap 12mm",t.clad!=="heavy")+je("clad","heavy",(t.model==="Stamford"?"Loglap 15mm":"Heavy Duty 15mm")+l("heavy"),t.clad==="heavy"))}</div>`:c+=br(n,"clad","Cladding",e((t.kind==="potting"?["shiplap","heavy","super"]:["weatherboard","shiplap","heavy","super"]).map(d=>je("clad",d,Qo[d].button+l(d),t.clad===d)).join(""))),c+br(n,"options","Options &amp; extras",D1(n))}const An=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),cs=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${An(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,ds=n=>`<div class="plbl">${An(n)}</div>`,_f=n=>`<div class="tip">${n}</div>`,ja=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},Ka=n=>`${(n*.3048).toFixed(2)}m`,Cd=n=>{const t=n.metres?Ka:ja;return`${t(n.length)} x ${t(n.depth)}`},Eh=n=>[...Pl(n.product,n.c)?[]:["Your own size"],...fy(n.standard,n.rec)];function O1(n){const{c:t,product:e}=n,i=Eh(n);if(i.length)return`<b class="big-price">Contact us for a quote</b><small>We price these ourselves: ${An([...new Set(i)].join(", ").toLowerCase())}. Carry on until it's how you want it, then press the button at the bottom, or call us on <a href="tel:01858575618">01858 575618</a>, and we'll quote for the lot.</small>`;if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!e)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const s=bh(e,t),o=t.base?Sh(e,t):null;return s?`<b class="big-price">${Lo(s.pounds+((o==null?void 0:o.price)??0))}</b><small>${t.model} Studio ${Cd(t)}, ${xi[t.clad].label}, ${Hi[t.pack].label}${o?` (${Lo(s.pounds)} + ${An(o.label.toLowerCase())} ${Lo(o.price)})`:""}.${s.was>s.pounds?` Was ${Lo(s.was+((o==null?void 0:o.price)??0))}.`:""} Includes VAT.</small>`:`<b class="big-price">Contact us for a price</b><small>We don't have a price for this combination. Try another cladding or package.</small>`}const Ni=n=>`<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 8h64v48H0z" fill="#e4e5df"/><path d="M0 16h64M0 24h64M0 32h64M0 40h64M0 48h64" stroke="#cfd1c8"/><path d="M0 0h64v8H0z" fill="#5b6452"/>${n}</svg>`,Ls=(n,t,e,i,s="")=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" fill="#a9bcc0" stroke="#2f3639" stroke-width="2.6"/>${s}`,hs=(n,t=2.2)=>`<path d="${n}" stroke="#2f3639" stroke-width="${t}" fill="none"/>`,Oa=(n,t,e,i)=>{let s="";for(let o=1;o<3;o++)s+=`M${n+e*o/3} ${t}v${i}`;for(let o=1;o<3;o++)s+=`M${n} ${t+i*o/3}h${e}`;return`<path d="${s}" stroke="#eef1ef" stroke-width=".8"/>`},F1={win1000:Ni(Ls(21,14,22,41)),win600:Ni(Ls(25,14,14,41,hs("M25 34h14"))),winLeaded:Ni(Ls(17,17,30,22,Oa(19,19,12,18)+Oa(33,19,12,18)+hs("M32 17v22"))),corner:Ni(`<path d="M44 8h20v48H44z" fill="#d3d5cd"/>${Ls(14,18,30,21,hs("M29 18v21"))}<path d="M44 18l14 2v17l-14 2z" fill="#8fa3a8" stroke="#2f3639" stroke-width="2.4"/>${hs("M44 17v23",4)}`),doorDouble:Ni(Ls(16,14,32,41,hs("M32 14v41",4)+hs("M29 35v4M35 35v4",1.6))),doorLeaded:Ni(Ls(16,14,32,41,Oa(18,16,12,17)+Oa(34,16,12,17)+'<path d="M16 35h32v20H16z" fill="#3c4447"/>'+hs("M32 14v41",3))),doorSingle:Ni(Ls(23,14,18,41,hs("M38 35v4",1.8))),light:Ni('<path d="M29 24h6v14h-6z" fill="#1c1b1a"/><path d="M29 24l-5-11h16l-5 11zM29 38l-6 14h18l-6-14z" fill="#fff0c2" opacity=".85"/>'),ac:Ni('<rect x="13" y="28" width="38" height="24" rx="2" fill="#f3f4f2" stroke="#9aa09c"/><circle cx="26" cy="40" r="9" fill="#3a3d3c"/><circle cx="26" cy="40" r="5.5" fill="none" stroke="#e8eae7"/><path d="M40 33h8M40 37h8M40 41h8" stroke="#b9beb9"/>')},Id=(n,t,e)=>e?`at the front ${e==="R"?"right":"left"} corner`:`on the ${Gr[t]}`;function k1(n){var k;const{c:t,product:e,rec:i}=n,s=(L,B,j)=>`<details class="acc" ${n.open.has(L)?"open":""} data-sec="${L}"><summary>${B}</summary><div class="accbody">${j}</div></details>`,o=xi[t.clad],r=Eh(n);let a=nm("garden")+`<div class="topchoice">${ds("Studio")}<div class="optgrid three">${il.map(L=>cs("studio",L,L,t.model===L)).join("")}</div></div>`;const l=L=>t.metres?`${Ka(L)}<small>${ja(L)}</small>`:`${ja(L)}<small>${Ka(L)}</small>`,c=(L,B)=>L-B,d=e?[...new Set(e.variants.map(L=>L.length))].sort(c):[t.length],h=e?[...new Set(e.variants.filter(L=>L.length===t.length||!d.includes(t.length)).map(L=>L.depth))].sort(c):[t.depth],u=Nr(e,t),f=L=>t.metres?(L*.3048).toFixed(2):String(Math.round(L*100)/100),m=t.metres?"m":"ft",_=t.metres?Ka:ja,g=(L,B,j)=>`<label class="field"><span>${B} (${m})</span><input type="number" name="${L}" value="${f(j)}" step="${t.metres?.1:.5}" inputmode="decimal"></label>`;a+=s("size","Size",`<div class="optrow">${cs("runit","ft","Feet",!t.metres)}${cs("runit","m","Metres",t.metres)}</div>
    ${ds("Length, across the front")}<div class="optgrid five">${d.map(L=>cs("rlength",String(L),l(L),t.length===L)).join("")}</div>
    ${ds("Depth, front to back")}<div class="optgrid five">${h.map(L=>cs("rdepth",String(L),l(L),t.depth===L)).join("")}</div>
    ${ds("Or type your own size")}<div class="fields">${g("rlength","Length",t.length)}${g("rdepth","Depth",t.depth)}</div>
    <p class="note">${Pl(e,t)?`Any size from ${_(u[0])} x ${_(u[1])} up to ${_(40)} x ${_(40)}. We quote for anything that isn't one of the sizes above.`:"This is your own size, so we'll quote for it. Press a size above to go back to a priced one."}</p>`);const p=Ya(e,t,/paint/i),M=Ya(e,t,/composite/i),w=(L,B,j,W)=>`<button type="button" class="sw${W?" sel":""}" data-c="${L}" data-v="${An(B)}" style="background:${j}" title="${An(B)}" aria-label="${An(B)}"${W?' aria-pressed="true"':""}></button>`,v=o.colours==="paint"?p.length?p.map(L=>[L.label,ol[L.label]??L.colour??"#ccc"]):Object.entries(ol):o.colours?M.length?M.map(L=>[L.label,wd[L.label]??"#999"]):Object.entries(wd):[];a+=s("clad","Cladding and colour",`<div class="optgrid two">${Object.keys(xi).map(L=>cs("rclad",L,`${xi[L].label}<small>${xi[L].note}</small>`,t.clad===L)).join("")}</div>
    ${v.length?`${ds("Colour")}<div class="swatches">${v.map(([L,B])=>w("rcolour",L,B,t.colour===L)).join("")}</div><div class="swname">${An(t.colour)}</div>`:'<p class="note">Cedar is finished with a UV protective clear coat.</p>'}`);const R=Ya(e,t,/laminate/i).map(L=>L.label),E=L=>`#${L.toString(16).padStart(6,"0")}`;a+=s("pack","Package",`<div class="packs">${Object.keys(Hi).map(L=>{const B=!r.length&&e?bh(e,t,L):null;return`<button type="button" class="pack${t.pack===L?" sel":""}" data-c="rpack" data-v="${L}"${t.pack===L?' aria-pressed="true"':""}><span class="pk"><b>${Hi[L].label}</b><b>${B?Lo(B.pounds):""}</b></span><ul>${Hi[L].includes(t.clad).map(j=>`<li>${j}</li>`).join("")}</ul></button>`}).join("")}</div>${Hi[t.pack].laminate?`${ds("Laminate floor")}<div class="swatches">${(R.length?R:Object.keys(sl)).map(L=>w("rfloor",L,E(sl[L]??12101004),t.floor===L)).join("")}</div><div class="swname">${An(t.floor)}</div>`:""}
    <p class="note">Electrical packages are the wiring inside. Connecting it to your house is arranged separately. Press Roof off to see inside.</p>`);const A=e?Sh(e,t):null;a+=s("base","Base",`<button type="button" class="tickrow${t.base?" sel":""}" data-c="rbase" data-v="" role="checkbox" aria-checked="${t.base}"><i></i><span>${An((A==null?void 0:A.label)??"Groundscrew Base")}</span><b>${A&&!r.includes("Your own size")?`+ ${Lo(A.price)}`:""}</b></button>
    <p class="note">${t.base?"On a timber frame on ground screws, which we supply and fit.":"It needs a firm, level base. Add the ground screw base and we'll supply and fit it."}</p>`);const I=new Map(Vi(n.standard).map(L=>[L.id,L])),y=Vi(i).map(L=>{const B=I.get(L.id),j=B&&(B.wall!==L.wall||Math.abs(B.o.fromLeftIn-L.o.fromLeftIn)>.2),W=L.o.corner?"1200 + 600":`${Math.round(L.o.widthIn*25.4)} × ${Math.round(L.o.heightIn*25.4)}`;return`<div class="placed${n.selected===L.id?" sel":""}"><div class="row" data-c="rselect" data-v="${L.id}"><span class="nm">${An(L.o.label??L.o.kind)}<br><small>${W}mm, ${Id(n,L.wall,L.o.corner)}${B?j?" · moved":"":" · added"}</small></span>
      ${L.o.kind==="door"?im(L.id,L.o):""}<button type="button" class="rm" data-c="rremove" data-v="${L.id}">Remove</button></div></div>`}).join(""),x=_h(n.standard,i),T=(L,B,j,W,ct)=>`<button type="button" class="tile${ct?" off":""}" data-c="radd" data-v="${L}"${ct?' aria-disabled="true"':""}>${F1[L]}<b>${B}</b><small>${j}</small>${W?`<small class="fr">${W}</small>`:""}${ct?`<small class="why">${ct}</small>`:""}</button>`,U=r.some(L=>L!=="Your own size")||Vi(i).some(L=>{const B=I.get(L.id);return!B||B.wall!==L.wall||Math.abs(B.o.fromLeftIn-L.o.fromLeftIn)>.2||zo(B.o)!==zo(L.o)});a+=s("items","Doors and windows",`${_f("Drag a door or window along the wall, or round the corner onto the next one. Moving them doesn't change your price. Adding one or taking one out means we'll quote for it.")}
    <div class="gaptop">${y}</div>
    ${x.length?ds("Taken out")+x.map(L=>`<div class="placed"><div class="row still"><span class="nm">${An(L.o.label??L.o.kind)}<br><small>was ${Id(n,L.wall,L.o.corner)}</small></span><button type="button" class="b" data-c="rback" data-v="${L.id}">Put back</button></div></div>`).join(""):""}
    ${rf(i)||U?`<div class="optrow gaptop">${rf(i)?cs("rflip","","Flip left to right"):""}${U?cs("rreset","","Back to the standard layout"):""}</div>`:""}
    ${ds("Add a door or window")}<p class="note">Press one to put it on the wall you're looking at, then drag it where you want it.</p>
    <div class="tiles">${Object.keys(an).map(L=>T(L,an[L].label,an[L].size,an[L].from,cy(i,L)?"":L==="corner"?"Needs a clear front corner":"No room left")).join("")}</div>`);const N=((k=i.studio)==null?void 0:k.outside)??[];return a+=s("extras","Lights and air conditioning",`${_f("We price these ourselves, so adding one means we'll quote for it.")}
    <div class="gaptop">${N.map(L=>`<div class="placed${n.selected===L.id?" sel":""}"><div class="row" data-c="rselect" data-v="${L.id}"><span class="nm">${Ln[L.kind].label}<br><small>${L.kind==="ac"?"unit outside and unit inside, ":"outside, "}on the ${Gr[L.wall]}</small></span><button type="button" class="rm" data-c="rremove" data-v="${L.id}">Remove</button></div></div>`).join("")}</div>
    <div class="tiles">${["light","ac"].map(L=>T(L,Ln[L].label,Ln[L].note,"",N.filter(B=>B.kind===L).length>=Ln[L].most?L==="ac"?"Already added":"No more can be shown":"")).join("")}</div>`),a}const Nr=(n,t)=>n?[Math.min(...n.variants.map(e=>e.length)),Math.min(...n.variants.map(e=>e.depth))]:rl[t.model],im=(n,t)=>`<select class="glass" data-glass="${n}" aria-label="Glass in the ${An(t.label??"door").toLowerCase()}">${Object.keys(al).map(e=>`<option value="${e}"${zo(t)===e?" selected":""}>${al[e]}</option>`).join("")}</select>`;function B1(n){var r,a;const t=(a=(r=n.rec.studio)==null?void 0:r.outside)==null?void 0:a.find(l=>l.id===n.selected),e=Vi(n.rec).find(l=>l.id===n.selected);if(!t&&!e)return null;const i=(t==null?void 0:t.wall)??e.wall,s=e==null?void 0:e.o.corner,o=[["front","Front"],["right","Right"],["back","Back"],["left","Left"]];return`<div class="bar-h"><b>${An(t?Ln[t.kind].label:e.o.label??e.o.kind)}</b> <span>${Id(n,i,s)}.${s?"":" Drag it to move it."}</span><button type="button" class="rm" data-c="rremove" data-v="${n.selected}">Remove</button><button type="button" class="x" data-c="rselect" data-v="${n.selected}" aria-label="Close">&times;</button></div>
    ${s?"":`<div class="op-c"><div class="fld"><span>Wall</span><div class="seg">${o.map(([l,c])=>`<button type="button" class="s${l===i?" on":""}" data-c="rwall" data-v="${n.selected}:${l}">${c}</button>`).join("")}</div></div>${(e==null?void 0:e.o.kind)==="door"?`<div class="fld"><span>Glass</span>${im(e.id,e.o)}</div>`:""}</div>`}`}const z1=["Kelmarsh","Elkington","Welford","Stamford"],H1=["widthIn","heightIn","fromLeftIn","panes","transomIn","sillIn","midrailIn","lightIn"],$1=["opening","casement","topHung","leaded","added"],G1=["type","label","hinges","glass","corner","id"],_l=(n,t=60)=>typeof n=="string"?n.replace(/[^\w .,()'×+/-]/g,"").slice(0,t):"",nr=(n,t,e)=>typeof n=="number"&&Number.isFinite(n)?Math.min(e,Math.max(t,n)):null,Fn=(n,t,e)=>t.includes(n)?n:e;function V1(n){if(!n||typeof n!="object"||n.kind!=="door"&&n.kind!=="window")return null;const t={kind:n.kind};for(const e of H1){const i=nr(n[e],0,480);i!==null&&(t[e]=i)}for(const e of $1)typeof n[e]=="boolean"&&(t[e]=n[e]);for(const e of G1){const i=_l(n[e]);i&&(t[e]=i)}return t.glass&&!(t.glass in al)&&delete t.glass,t.corner&&t.corner!=="L"&&t.corner!=="R"&&delete t.corner,t.widthIn>5&&t.heightIn>5&&t.fromLeftIn!==void 0&&t.id?t:null}function vf(n){if(!n||typeof n!="object")return;const t={};for(const e of ie){if(!Array.isArray(n[e])||n[e].length>40)return;const i=n[e].map(V1).filter(s=>!!s);if(i.length!==n[e].length)return;t[e]=i}return t}const W1=Object.keys(ol);function X1(n){const t=xh,e={...t,picks:{}};if(e.kind=Fn(n==null?void 0:n.kind,["shed","summer","potting"],"shed"),e.model=Fn(n==null?void 0:n.model,z1,t.model),e.roof=Fn(n==null?void 0:n.roof,Object.keys(fl),"apex"),e.clad=Fn(n==null?void 0:n.clad,Object.keys(Qo),"shiplap"),e.length=nr(n==null?void 0:n.length,3,40)??t.length,e.gable=nr(n==null?void 0:n.gable,3,40)??t.gable,e.extraIn=Fn(n==null?void 0:n.extraIn,[0,4,8,12],0),e.door=Fn(n==null?void 0:n.door,Object.keys(cr),"single"),e.treatment=Fn(n==null?void 0:n.treatment,["no","base","complete"],"complete"),e.paint=W1.includes(n==null?void 0:n.paint)?n.paint:null,e.felt=Fn(n==null?void 0:n.felt,["20kg","40kg","epdm"],"20kg"),e.verandahFt=Fn(n==null?void 0:n.verandahFt,[0,2,3,4],0),e.metres=(n==null?void 0:n.metres)===!0,n!=null&&n.picks&&typeof n.picks=="object")for(const[i,s]of Object.entries(n.picks).slice(0,20))Array.isArray(s)&&!/^(__proto__|constructor|prototype)$/.test(i)&&(e.picks[i.slice(0,80)]=s.filter(o=>typeof o=="string").slice(0,12).map(o=>o.slice(0,80)));return ki(e),e}function q1(n){const t=Up,e=Fn(n==null?void 0:n.model,il,t.model),[i,s]=rl[e],o={model:e,length:nr(n==null?void 0:n.length,i,40)??i,depth:nr(n==null?void 0:n.depth,s,40)??s,clad:Fn(n==null?void 0:n.clad,Object.keys(xi),t.clad),colour:_l(n==null?void 0:n.colour,30),pack:Fn(n==null?void 0:n.pack,Object.keys(Hi),t.pack),floor:Fn(n==null?void 0:n.floor,Object.keys(sl),t.floor),base:(n==null?void 0:n.base)===!0,metres:(n==null?void 0:n.metres)===!0};return Op(o),o}const Y1=n=>(Array.isArray(n)?n:[]).slice(0,13).flatMap(t=>{const e=nr(t==null?void 0:t.atIn,0,480);return e!==null&&(t.kind==="light"||t.kind==="ac")&&ie.includes(t.wall)&&_l(t.id)?[{kind:t.kind,wall:t.wall,atIn:e,id:_l(t.id)}]:[]});function j1(n,t){if(!t)return n;const e=JSON.parse(JSON.stringify(n));for(const i of ie)e.walls[i].openings=t[i];return zd(e).length?n:e}const K1=n=>btoa(Array.from(n,t=>String.fromCharCode(t)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Z1=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),sm=async(n,t,e=1/0)=>{const i=new Blob([n]).stream().pipeThrough(t).getReader(),s=[];let o=0;for(;;){const{done:l,value:c}=await i.read();if(l)break;if(o+=c.length,o>e)throw i.cancel(),new Error("too big");s.push(c)}const r=new Uint8Array(o);let a=0;for(const l of s)r.set(l,a),a+=l.length;return r},J1=(n,t)=>n==="added"||t===!1&&n!=="opening"?void 0:typeof t=="number"?Math.round(t*100)/100:t;async function Q1(n){return K1(await sm(new TextEncoder().encode(JSON.stringify(n,J1)),new CompressionStream("deflate-raw")))}async function tb(n){try{if(!/^[\w-]{4,12000}$/.test(n))return null;const t=JSON.parse(new TextDecoder().decode(await sm(Z1(n),new DecompressionStream("deflate-raw"),6e4)));return t!=null&&t.room?{room:{c:q1(t.room.c),flipped:t.room.flipped===!0,openings:vf(t.room.openings),outside:Y1(t.room.outside)}}:t!=null&&t.shed?{shed:{c:X1(t.shed.c),openings:vf(t.shed.openings)}}:null}catch{return null}}const ei=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),$i="#243f34",$s="#5b6452",om="#cfe3ea",Ld="#dcc9a4",Xr=(n,t)=>t==="front"?"Front":t==="back"?"Back":Ue(n)?`${t==="left"?"Left":"Right"} end`:`${t==="left"?"Left":"Right"} side`,Ds=(n,t,e,i,s="middle",o=$i,r="")=>`<text x="${n}" y="${t}" text-anchor="${s}" font-size="${i}" fill="${o}" ${r}>${ei(e)}</text>`,rm=(n,t,e,i,s)=>`<path d="M${n} ${e}H${t}M${n} ${e-2.5}v5M${t} ${e-2.5}v5" stroke="${$s}" stroke-width=".7" fill="none"/>${Ds((n+t)/2,e+s*1.25,i,s)}`;function eb(n,t){const e=s1(n,t),i=Math.max(...e.top.map(l=>l[1])),s=l=>Math.round((i-l)*100)/100,o=l=>Math.round(l*100)/100,r=Math.max(5,e.len/26),a=[`<path d="M0 ${o(i)}${e.top.map(([l,c])=>`L${o(l)} ${s(c)}`).join("")}L${o(e.len)} ${o(i)}Z" fill="#f1ede2" stroke="${$i}" stroke-width="1.2"/>`];for(const l of e.boxes){const c=o(l.u1-l.u0),d=o(l.v1-l.v0),h=l.o.kind==="window"||Ml(l.o)&&l.o.glass!=="solid",u=o((l.u0+l.u1)/2);a.push(`<rect x="${o(l.u0)}" y="${s(l.v1)}" width="${c}" height="${d}" fill="${h?om:Ld}" stroke="${$i}" stroke-width=".9"/>`),h&&l.o.kind==="door"&&l.o.glass==="half"&&a.push(`<rect x="${o(l.u0)}" y="${s(l.v0+d*.47)}" width="${c}" height="${o(d*.47)}" fill="${Ld}" stroke="${$i}" stroke-width=".6"/>`);const f=l.o.kind==="door"?c>36?2:1:l.o.panes??(l.o.casement?2:1);for(let m=1;m<f;m++)a.push(`<path d="M${o(l.u0+c*m/f)} ${s(l.v1)}v${d}" stroke="${$i}" stroke-width=".6"/>`);l.o.kind==="window"&&l.o.opening&&a.push(`<path d="M${o(l.u0)} ${s(l.v0)}L${u} ${s(l.v1)}L${o(l.u1)} ${s(l.v0)}" stroke="${$s}" stroke-width=".45" stroke-dasharray="2 1.6" fill="none"/>`)}return a.push(rm(0,o(e.len),o(i+8),ri(n,t),r)),`<svg viewBox="-6 -6 ${o(e.len+12)} ${o(i+18+r*1.4)}" role="img" aria-label="${Xr(n,t)}">${a.join("")}</svg>`}function nb(n){const t=n.walls.front.frameLengthIn,e=n.walls.left.frameLengthIn,i=nn(n)?4.5:2.4,s=Math.max(t,e)/26,o=a=>Math.round(a*100)/100,r=[];r.push(`<rect width="${t}" height="${e}" fill="#8d968a"/><rect x="${i}" y="${i}" width="${o(t-2*i)}" height="${o(e-2*i)}" fill="#fbfaf6"/>`);for(const a of ie)for(const l of n.walls[a].openings){const c=n.walls[a].frameLengthIn,d=a==="back"||a==="right"?c-l.fromLeftIn-l.widthIn:l.fromLeftIn,h=l.kind==="window"?om:Ld,u=a==="front"||a==="back",f=u?d:a==="left"?0:t-i,m=u?a==="back"?0:e-i:d;r.push(`<rect x="${o(f)}" y="${o(m)}" width="${u?o(l.widthIn):i}" height="${u?i:o(l.widthIn)}" fill="${h}" stroke="${$i}" stroke-width=".6"/>`)}return r.push(Ds(t/2,e/2+s/3,Or(n),s*1.3,"middle",$i,'font-weight="700"'),Ds(t/2,o(-s*.5),"Back",s),Ds(t/2,o(e+s*1.4),"Front",s)),r.push(Ds(o(-s*.7),e/2,"Left",s,"end"),Ds(o(t+s*.7),e/2,"Right",s,"start")),r.push(rm(0,t,o(e+s*2.6),ri(n,"front"),s),`<g transform="translate(${o(t+s*4.4)} 0) rotate(90)"><path d="M0 0H${o(e)}M0 -2.5v5M${o(e)} -2.5v5" stroke="${$s}" stroke-width=".7" fill="none"/>${Ds(e/2,-s*.5,ri(n,"left"),s)}</g>`),`<svg viewBox="${o(-s*3.6)} ${o(-s*1.8)} ${o(t+s*9.8)} ${o(e+s*6.6)}" role="img" aria-label="Floor plan">${r.join("")}</svg>`}const xf=n=>{const t=Math.round(n),e=Math.floor(t/12),i=t%12;return i?`${e}ft ${i}in`:`${e}ft`},ib=n=>nn(n)?"":`${xf((n.eavesMm??1880)/25.4)} at the low side, ${xf((n.ridgeMm??2184)/25.4)} at the top`;function sb(n,t,e,i,s="/logo.png"){const o=`<header><img src="${s}" alt="IN Sheds"><span>${ei(i)}</span></header>`,r="<footer>IN Sheds Ltd, Woodside Farm, Welford, Northamptonshire NN6 6HG · 01858 575618 · insheds.co.uk</footer>",a=n.price===null?"To be quoted":`£${n.price.toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n.price)?0:2,maximumFractionDigits:2})} including VAT`,l=(c,d)=>`<section>${o}<h1>${c}</h1>${d}${r}</section>`;return`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${ei(n.title)}: plan pack</title><style>
*{box-sizing:border-box}body{margin:0;background:#e7e9e4;color:${$i};font:14px/1.5 "Segoe UI",system-ui,Arial,sans-serif}.bar{position:sticky;top:0;display:flex;gap:14px;align-items:center;justify-content:center;padding:12px;background:${$i};color:#fff}.bar button{border:0;border-radius:9px;background:#ff763d;color:#fff;font:700 14px/1 inherit;font-family:inherit;padding:11px 22px;cursor:pointer}
section{position:relative;width:210mm;max-width:100%;min-height:296mm;margin:18px auto;background:#fff;padding:14mm 15mm 20mm}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d9ddd3;padding-bottom:8px;color:${$s}}header img{height:40px}h1{font-size:23px;margin:14px 0 6px}h2{font-size:15px;margin:20px 0 6px}.pic{width:100%;border-radius:8px;display:block;margin:10px 0}footer{position:absolute;left:15mm;right:15mm;bottom:9mm;border-top:1px solid #d9ddd3;padding-top:6px;font-size:11px;color:${$s}}
table{width:100%;border-collapse:collapse}td{padding:6px 0;border-bottom:1px solid #e8ebe4;vertical-align:top}td:first-child{width:38%;color:${$s}}ul{margin:0;padding-left:18px}.plan svg{display:block;width:100%;max-height:205mm}.sides{display:grid;grid-template-columns:1fr 1fr;gap:10mm 9mm;margin-top:8mm}.sides svg{display:block;width:100%;max-height:68mm}.many{columns:2;column-gap:9mm;font-size:12px}.sides b{display:block;margin-bottom:4px}.money{font-size:19px;font-weight:700}.small{font-size:12px;color:${$s}}a{color:inherit;overflow-wrap:anywhere}
@media print{body{background:#fff}.bar{display:none}section{margin:0;width:auto;min-height:0;height:296mm;page-break-after:always}section:last-child{page-break-after:auto}@page{size:A4;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><div class="bar"><button onclick="print()">Print or save as a PDF</button></div>
${l(ei(n.title),`${t?`<img class="pic" src="${t}" alt="Your building">`:""}<p class="money">${a}</p>${n.price===null&&n.why?`<p>${ei(n.why)}</p>`:""}<h2>What you've chosen</h2><table>${n.rows.map(([c,d])=>`<tr><td>${ei(c)}</td><td>${ei(d)}</td></tr>`).join("")}</table>`)}
${l("Floor plan",`<p class="small">Seen from above. The sizes are ${n.garden?"the outside of the building":"the size it's sold as"}, and the roof comes out further. Check your base size with us before you lay one.</p><div class="plan">${nb(n.rec)}</div>`)}
${l("All four sides",`<p class="small">Each one is seen from outside, facing it. Roofs, trims and overhangs aren't drawn. A dashed V is a window that opens.</p><div class="sides">${ie.map(c=>`<div><b>${Xr(n.rec,c)}</b>${eb(n.rec,c)}</div>`).join("")}</div>${n.items.length?`<h2>Doors and windows</h2><ul${n.items.length>7?' class="many"':""}>${n.items.map(c=>`<li>${ei(c)}</li>`).join("")}</ul>`:""}<p class="small">This is your design, not an order. We go through it with you before anything's made.${e?` Open it again: <a href="${ei(e)}">your design link</a>.`:""}</p>`)}
</body></html>`}function ob(n,t,e){const i=n.price===null?"To be quoted":`Price shown: £${n.price.toLocaleString("en-GB")}`;return{subject:`Quote request: ${n.title}`,body:["Quote request","",`Name: ${t.name}`,`Email: ${t.email}`,`Phone: ${t.phone}`,`Postcode: ${t.postcode}`,"",...t.note?["What I'd like:",t.note,""]:[],n.title,...n.rows.filter(([s])=>s!=="Size"&&s!=="Building").map(([s,o])=>`${s}: ${o}`),...n.items,i,"","My design:",e].join(`\r
`)}}const am=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),rb={weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"};function ab(n,t,e,i){const s=n.kind==="summer"?`${n.model} summer house`:n.kind==="potting"?"Potting shed":`${rb[n.clad]} shed`,o=Or(t),r=i?tm(i,n,e,t):null,a=[["Building",s],["Size",o],["Roof",fl[n.roof]],["Height",ib(t)]];n.kind!=="shed"&&a.push(["Cladding",n.kind==="summer"?n.clad==="heavy"?n.model==="Stamford"?"15mm Loglap":"15mm Heavy Duty":"12mm Shiplap":Qo[n.clad].button]),a.push(["Finish",n.paint?`Hand painted ${n.paint}`:n.kind==="summer"?"Treated":n.treatment==="complete"?"Golden brown treatment":n.treatment==="base"?"Base treated only":"Untreated"],["Roof covering",Bd(t)]),n.verandahFt&&a.push(["Verandah",`${n.verandahFt}ft`]);for(const c of i?ia(i,n):[]){if(Object.values(We).some(u=>Sn(c,u)))continue;const d=n.picks[c.title]??(c.multi?[]:c.values.filter(u=>u.def).map(u=>u.label)),h=c.values.filter(u=>d.includes(u.label)&&!/^no(ne)?$/i.test(u.label)).map(u=>u.label);h.length&&a.push([c.title,h.join(", ")])}const l=[];for(const c of ie){const d=new Map;for(const h of[...t.walls[c].openings].sort((u,f)=>u.fromLeftIn-f.fromLeftIn)){const u=`${h.label??h.kind}${h.opening&&!/opening/i.test(h.label??"")?", opening":""}`;d.set(u,[...d.get(u)??[],h.fromLeftIn])}for(const[h,u]of d)l.push(`${u.length>1?`${u.length} x `:""}${h}, ${Xr(t,c).toLowerCase()}, ${u.map(f=>Si(t,f)).join(", ")} from the left`)}return{title:`${o} ${s}${n.kind==="shed"?`, ${fl[n.roof].toLowerCase()}`:""}`,file:am(`${s} ${o}`),rec:t,rows:a,items:l,price:(r==null?void 0:r.total)??null,why:r==null?void 0:r.why,garden:!1}}function lb(n,t,e,i){var u;const s=Or(t),o=xi[n.clad],r=Eh({c:n,rec:t,standard:e,product:i}),a=i&&!r.length?bh(i,n):null,l=i&&n.base?Sh(i,n):null,c=[["Building",`${n.model} Studio`],["Size",s],["Cladding",o.label],["Colour",o.colours?n.colour:"UV protective clear coat"],["Package",Hi[n.pack].label]];Hi[n.pack].laminate&&c.push(["Floor",`${n.floor} laminate`]),c.push(["Base",n.base?"Groundscrew base, supplied and fitted":"By you, firm and level"]);const d=new Map(Vi(e).map(f=>[f.id,f])),h=Vi(t).map(f=>{const m=f.o,_=d.get(f.id),g=_&&(_.wall!==f.wall||Math.abs(_.o.fromLeftIn-m.fromLeftIn)>.2),p=m.kind==="door"&&(!_||zo(_.o)!==zo(m))?`, ${al[zo(m)].toLowerCase()}`:"";return`${m.label}${p}, ${m.corner?`front ${m.corner==="R"?"right":"left"} corner`:`${Xr(t,f.wall).toLowerCase()}, ${Si(t,m.fromLeftIn)} from the left`}${_?g?" (moved)":"":" (added)"}`});for(const f of _h(e,t))h.push(`${f.o.label} (taken out)`);for(const f of((u=t.studio)==null?void 0:u.outside)??[])h.push(`${Ln[f.kind].label}, ${Xr(t,f.wall).toLowerCase()}, ${Si(t,f.atIn)} from the left (added)`);return{title:`${n.model} Studio ${s}`,file:am(`${n.model} studio ${s}`),rec:t,rows:c,items:h,price:a?a.pounds+((l==null?void 0:l.price)??0):null,why:r.length?`We price these ourselves: ${[...new Set(r)].join(", ").toLowerCase()}.`:void 0,garden:!0}}const wf="https://insheds.co.uk",Mf=["sales@insheds.co.uk","office@insheds.co.uk"],cb={Hartwell:45298000592919,Foxton:45298000625687,Kilworth:45298000691223,Brampton:45298000560151,Harrington:45298000658455};function db(n,t,e,i){const s=a=>{var l;return((l=n.rows.find(([c])=>c===a))==null?void 0:l[1])??""},o={Building:`${t} Studio`,"Selected size / spec":[s("Size"),s("Cladding"),s("Package")].join(" / "),"Price with options":`£${n.price.toLocaleString("en-GB")}`,"Chosen options":[["Colour",s("Colour")],["Laminate Colour",s("Floor")],["Base",s("Base")]].filter(([,a])=>a).map(([a,l])=>`${a}: ${l}`).join(" | "),Layout:n.items.join("; "),"_Design link":i,"_Built with":"IN Sheds builder"},r={id:String(e),quantity:"1",return_to:"/checkout"};for(const[a,l]of Object.entries(o))l&&(r[`properties[${a}]`]=l);return r}function hb(n,t){const e=document.createElement("dialog");e.id="quote",document.body.append(e);const i=(u,f,m,_=!1)=>`<button type="button" data-bar="${u}"${_?' class="main"':""} aria-label="${f}"><span>${f}</span><i aria-hidden="true">${m}</i></button>`;let s=!1;const o=()=>{var _,g,p;const u=t.design();if(n.hidden=!u,!u)return;const f=u.garden&&u.price!==null,m=i("picture","Save image","Image")+i("pack","Plan pack","Plans")+i("share","Share design","Share")+i("quote",u.garden?"Contact us for a quote":"Ask us about this one",u.garden?"Quote":"Ask us",!f)+(f?i("deposit","Order with £1,000 deposit","£1,000 deposit",!0):"");if(n.dataset.now!==m){const M=(g=(_=document.activeElement)==null?void 0:_.dataset)==null?void 0:g.bar;n.innerHTML=m,n.dataset.now=m,M&&((p=n.querySelector(`[data-bar=${M}]`))==null||p.focus())}},r=async(u,f)=>{try{await navigator.clipboard.writeText(u),t.say(f)}catch{window.prompt("Copy this:",u)}};async function a(u){const f=new Image;f.src="/logo.png",await f.decode().catch(()=>{});const m=1600,_=1e3,g=110,p=document.createElement("canvas");p.width=m,p.height=_+g;const M=p.getContext("2d"),w=new Image;w.src=t.picture(m,_),await w.decode(),M.fillStyle="#fff",M.fillRect(0,0,m,_+g),M.drawImage(w,0,0),f.naturalWidth&&M.drawImage(f,36,_+21,68*f.naturalWidth/f.naturalHeight,68),M.textAlign="right",M.fillStyle="#243f34",M.font="700 28px 'Segoe UI', Arial, sans-serif",M.fillText(u.title,m-36,_+50,1150),M.fillStyle="#5b6452",M.font="21px 'Segoe UI', Arial, sans-serif",M.fillText("insheds.co.uk · 01858 575618",m-36,_+82);const v=document.createElement("a");v.href=p.toDataURL("image/jpeg",.92),v.download=`insheds-${u.file}.jpg`,document.body.append(v),v.click(),v.remove(),t.say("Picture saved.")}async function l(u){const f=window.open("","_blank");if(!f){t.say("Your browser blocked the new page. Allow pop-ups for this site and press it again.");return}f.document.write("Getting your plan pack ready");const m=await t.link(),_=await fetch("/logo.png").then(p=>p.blob()).then(p=>new Promise((M,w)=>{const v=new FileReader;v.onload=()=>M(String(v.result)),v.onerror=w,v.readAsDataURL(p)})).catch(()=>`${location.origin}/logo.png`),g=sb(u,t.picture(1500,900),m,new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),_);f.document.open(),f.document.write(g),f.document.close(),f.opener=null}async function c(u){const f=await t.link();if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:u.title,url:f});return}catch(m){if(m.name==="AbortError")return}await r(f,"Link copied. Paste it into a message or an email, and it opens this design.")}async function d(u){var p;const f=t.model();if(!f||u.price===null)return;const m=await t.link();let _=cb[f];try{const M=await fetch(`${wf}/products/garden-room-deposit.js`,{credentials:"omit",signal:AbortSignal.timeout(8e3)}).then(v=>v.ok?v.json():null),w=(p=M==null?void 0:M.variants)==null?void 0:p.find(v=>String(v.title).toLowerCase().includes(f.toLowerCase()));if(w&&(w.price!==1e5||w.available===!1)){t.say("We can't take the deposit here just now. Call us on 01858 575618 and we'll reserve it for you.");return}w&&(_=w.id)}catch{}history.replaceState(null,"",m);const g=document.createElement("form");g.method="post",g.action=`${wf}/cart/add`;for(const[M,w]of Object.entries(db(u,f,_,m))){const v=document.createElement("input");v.type="hidden",v.name=M,v.value=w,g.append(v)}document.body.append(g),g.submit(),g.remove()}function h(u){const f=(g,p,M,w)=>`<label class="field"><span>${p}</span><input name="${g}" type="${M}" autocomplete="${w}" required maxlength="120"></label>`;e.innerHTML=`<form novalidate><h2>${u.garden?"Contact us for a quote":"Ask us about this one"}</h2><p>Tell us what you'd like and we'll come back to you. Your design goes with it.</p>
      <div class="two">${f("name","Name","text","name")}${f("email","Email","email","email")}${f("phone","Phone","tel","tel")}${f("postcode","Postcode","text","postal-code")}</div>
      <label class="field"><span>Anything else?</span><textarea name="note" rows="3" maxlength="800" placeholder="For example: a different size, or a store room at one end"></textarea></label>
      <details><summary>What goes with it</summary><ul>${[`${u.title}`,...u.rows.filter(([g])=>g!=="Building"&&g!=="Size").map(([g,p])=>`${g}: ${p}`),...u.items].map(g=>`<li>${ei(g)}</li>`).join("")}</ul></details>
      <p class="err" role="alert" hidden></p><div class="acts"><button type="button" data-close>Cancel</button><button class="main">Create my email</button></div></form>`,e.showModal();const m=e.querySelector("form"),_=e.querySelector(".err");m.addEventListener("input",()=>{_.hidden=!0}),m.addEventListener("submit",async g=>{g.preventDefault();const p=R=>String(new FormData(m).get(R)??"").trim(),M={name:p("name"),email:p("email"),phone:p("phone"),postcode:p("postcode").toUpperCase(),note:p("note")},w=M.name?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(M.email)?M.phone.replace(/\D/g,"").length<10?["phone","Please put a full phone number in."]:M.postcode.length<5?["postcode","Please put the full postcode in, for where it's going."]:null:["email","That email address doesn't look right."]:["name","Please put your name in."];if(_.hidden=!w,w){_.textContent=w[1],m.querySelector(`[name=${w[0]}]`).focus();return}const v=ob(u,M,await t.link());e.innerHTML=`<h2>Your email is ready to send</h2><p>It should have opened in your email, addressed to us. <b>Press send there</b> and we'll be in touch. If nothing opened, copy it from here and email it to <b>${Mf.join("</b> and <b>")}</b>, or call us on <a href="tel:01858575618">01858 575618</a>.</p><textarea readonly rows="10" aria-label="Your request">${ei(v.body)}</textarea><div class="acts"><button type="button" data-copy>Copy it</button><button type="button" class="main" data-close>Done</button></div>`,e.querySelector("[data-copy]").addEventListener("click",()=>r(v.body,"Copied.")),location.href=`mailto:${Mf.join(",")}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.body)}`})}return e.addEventListener("click",u=>{(u.target===e||u.target.closest("[data-close]"))&&e.close()}),n.addEventListener("click",async u=>{var _;const f=(_=u.target.closest("[data-bar]"))==null?void 0:_.dataset.bar,m=t.design();if(!(!f||!m||s)){s=!0;try{f==="picture"?await a(m):f==="pack"?await l(m):f==="share"?await c(m):f==="quote"?h(m):f==="deposit"&&await d(m)}catch(g){console.error(g),t.say("That didn't work. Try it again, or call us on 01858 575618.")}finally{s=!1}}}),o}const ub={roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Kelmarsh"},walls:{front:{frameLengthIn:118,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_kelmarsh",label:"Kelmarsh double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:37.35,hinges:"R"},{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:96.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:118,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:69.54,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},fb={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"},{kind:"door",type:"d_elkington",label:"Elkington double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:25.35,hinges:"R"},{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:70.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},pb={roof:"pent",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Welford"},walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:6.82,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:27.33,opening:!0,hinges:"R"},{kind:"door",type:"d_welford",label:"Welford double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:47.85,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:92.65,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:113.17,opening:!0,hinges:"R"}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Sage",covering:"Green mineral felt"},mb={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Stamford"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_stamford",label:"Stamford door",widthIn:29.92,heightIn:70.08,fromLeftIn:32.04,hinges:"R"},{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:74.07,opening:!1,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},gb={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Dodd"},walls:{front:{frameLengthIn:142,openings:[{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_dodd",label:"Dodd double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:49.35,hinges:"R"},{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:120.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:142,openings:[]},left:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]},right:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},_b={2693:{job:"2693",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Stone",eavesMm:2089,ridgeMm:2388,studio:{model:"Hartwell",overhangIn:{front:5,back:5,left:6,right:6},fascia:"Anthracite",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:216,openings:[{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:20.44,opening:!1,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:78.47,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:156.19,opening:!1,hinges:"R"}]},back:{frameLengthIn:216,openings:[]},left:{frameLengthIn:132,openings:[]},right:{frameLengthIn:132,openings:[]}}},3551:{job:"3551",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Oak",eavesMm:2019,ridgeMm:2223,studio:{model:"Kilworth",overhangIn:{front:6,back:4,left:6,right:6},fascia:"White",upvc:"White",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:138,openings:[{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:32.97,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:95.82,opening:!1,hinges:"R"}]},back:{frameLengthIn:138,openings:[]},left:{frameLengthIn:96,openings:[]},right:{frameLengthIn:96,openings:[{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:39.37,heightIn:75.98,fromLeftIn:4.57,opening:!0,hinges:"R",transomIn:51.18}]}}},3734:{job:"3734",roof:"pent",cladding:"22mm Loglap",covering:"EPDM rubber",treatment:"Gardenia",eavesMm:2019,ridgeMm:2223,studio:{model:"Foxton",overhangIn:{front:24,back:4,left:0,right:0},partitionsFromLeftIn:[98.43],rooms:["Storage","Garden room"]},walls:{front:{frameLengthIn:236.22,openings:[{kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:18.74,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:111.77,opening:!0,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:141.3,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:206.26,opening:!0,hinges:"R"}]},back:{frameLengthIn:236.22,openings:[]},left:{frameLengthIn:118.11,openings:[]},right:{frameLengthIn:118.11,openings:[]}}},"example-1":{roof:"reverse apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Forest Green",walls:{front:{frameLengthIn:166,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:4},{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:84.5,hinges:"R",opening:!1,panes:1},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:111,hinges:"R",opening:!1}]},back:{frameLengthIn:166,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:36,hinges:"R",opening:!1,panes:1}]},right:{frameLengthIn:91,openings:[]}}},"example-2":{roof:"pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Base Only",walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:15.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:34.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:53.8,hinges:"R",opening:!1},{kind:"door",type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,heightIn:68.5,fromLeftIn:107.5,hinges:"R",opening:!1}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-3":{roof:"pent",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_2_pane",label:"2-pane window",widthIn:38.58,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:2},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:61,hinges:"R",opening:!1}]},back:{frameLengthIn:116,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-4":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"No",walls:{front:{frameLengthIn:47,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:10.5,hinges:"R",opening:!1}]},back:{frameLengthIn:47,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:28,hinges:"R",opening:!0}]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}}},"example-5":{roof:"reverse pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:80,openings:[]},back:{frameLengthIn:80,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:16.9,hinges:"R",opening:!0},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:49.4,hinges:"R",opening:!1}]},left:{frameLengthIn:59,openings:[]},right:{frameLengthIn:59,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:1.5,hinges:"L",opening:!1}]}}},kelmarsh:ub,elkington:fb,welford:pb,stamford:mb,dodd:gb,"shiplap 8x6":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:8.21,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:27.23,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:46.25,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:65.27,opening:!1,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"heavy duty 8x6":{roof:"apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:7.67,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"super duty 10x8":{roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1981,ridgeMm:2286,walls:{front:{frameLengthIn:94,openings:[{kind:"door",type:"d_sd_dbl",label:"Super Duty double doors",widthIn:60.5,heightIn:68.5,fromLeftIn:16.75,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:116,openings:[]},right:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:20.17,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Black 40kg felt"}},Po=_b,ji=document.getElementById("view"),li=document.getElementById("info"),lm=15855850,Hn=new sM;Hn.background=new se(lm);Hn.fog=new ch(lm,900,2600);const $e=new Xn(34,1,1,6e3),be=new iM({antialias:!0,preserveDrawingBuffer:!0});be.setPixelRatio(Math.min(2,window.devicePixelRatio));be.shadowMap.enabled=!0;be.shadowMap.type=qf;be.toneMapping=jf;be.toneMappingExposure=1.05;ji.appendChild(be.domElement);const Dl=new ry;Dl.domElement.className="labels";ji.appendChild(Dl.domElement);const wn=new XM($e,be.domElement);wn.enableDamping=!0;wn.maxPolarAngle=Math.PI*.49;wn.minDistance=90;wn.maxDistance=900;Hn.add(new zM(16777215,14275268,1.45));const Ti=new Pp(16774108,2.6);Ti.castShadow=!0;Ti.shadow.mapSize.set(2048,2048);Ti.shadow.bias=-4e-4;Ti.shadow.normalBias=.6;Ti.shadow.radius=5;Hn.add(Ti,Ti.target);const cm=new Pp(14674162,.55);cm.position.set(260,160,-220);Hn.add(cm);const Ul=new jt(new uh(3e3,64),new le({color:15133401,roughness:1}));Ul.rotation.x=-Math.PI/2;Ul.position.y=-3.7;Ul.receiveShadow=!0;Hn.add(Ul);const qr=new jt(new ue(1,.3,1),new le({color:14276301,roughness:1}));qr.position.y=-3.55;qr.receiveShadow=!0;Hn.add(qr);let Fe=null,Ne=null,ni=null;const vb={front:[0,1],back:[0,-1],left:[-1,0],right:[1,0]};function wi(n,t=!0,e=-.6){if(!Ne)return;const[i,s]=vb[n],r=Math.max(Ne.width,Ne.depth+Ne.porch*.6,Ne.ridge*1.2)*1.55/Math.tan($e.fov*Math.PI/360)/Math.max(1,Math.min($e.aspect,1.6))+40,a=e,l=i*Math.cos(a)-s*Math.sin(a),c=i*Math.sin(a)+s*Math.cos(a),d=new O(l*r*.6,Ne.ridge*.55+r*(Ne.low?.09:.17),c*r*.6);wn.target.set(0,Ne.ridge*.42,0),t?ni={from:$e.position.clone(),to:d,t:0}:($e.position.copy(d),wn.update())}function xb(){if(!Ne)return;const n=Math.max(Ne.width,Ne.depth,Ne.ridge),t=Math.atan2($e.position.x-wn.target.x,$e.position.z-wn.target.z),e=n*1.5;ni={from:$e.position.clone(),to:new O(Math.sin(t)*e,Ne.ridge+n*1.4,Math.cos(t)*e),t:0}}const Yr=new URLSearchParams(location.search);let xe=null,jr=!1,ne=null,fn=null,Za="loading",ir=!1,Vs=!1,ys=!1,Mi=null,Sr="",Cr="loading",Kr=!1;const Do=document.getElementById("pricetag"),yi=document.createElement("div"),Ho=document.createElement("div"),sa=document.createElement("div");yi.id="selbar";yi.hidden=!0;Ho.id="toast";Ho.setAttribute("role","status");sa.id="links";sa.innerHTML='<button type="button" data-link="again">Start again</button><button type="button" data-link="doors" class="roomonly" aria-pressed="false">Open doors</button><button type="button" data-link="roof" class="roomonly" aria-pressed="false">Roof off</button><button type="button" data-link="front">Front view</button><button type="button" data-link="reset">Reset view</button>';ji.append(yi,Ho,sa);let yf=0;function mn(n){Ho.textContent=n,Ho.classList.toggle("on",!!n),clearTimeout(yf),n&&(yf=window.setTimeout(()=>Ho.classList.remove("on"),5e3))}function dm(){const n=xe&&M1(xe);!n||n===Sr&&Cr!=="missing"||(Sr=n,Cr="loading",Mi=null,b1(n).then(t=>{Sr===n&&(Mi=t,Cr="ready")},()=>{Sr===n&&(Cr="missing")}).then(()=>{if(Sr!==n||!xe||jr)return;const t=xe.door,e=Mi?yh(Mi,xe):[];xe.door!==t?mi(e,!0):e.length?Ud(e):vl()}))}let Th=!1,Pd=!1;function vl(){Th?Pd=!0:pt&&ke(pt,!0,!0)}document.querySelector("aside").addEventListener("pointerdown",()=>{Th=!0});for(const n of["pointerup","pointercancel"])window.addEventListener(n,()=>setTimeout(()=>{Th=!1,Pd&&(Pd=!1,vl())}));function mi(n=[],t=!1){if(!xe)return;const e=ys;en=!0,fm(),ys=!1,Oe=null,bi="",dm();const i=Mi?yh(Mi,xe):[];Se=x1(xe),pt=Kn(Se),ke(pt,t),mn([...n,...i,e?"The doors and windows are back to our standard layout for this building.":""].filter(Boolean).join(" "))}function Nl(n={}){document.body.classList.add("designing"),document.querySelector(".sb-title").textContent="Build your garden building",xe={...xh,picks:{},...n},ys=!1,ki(xe),mi()}let hm=0,Js=!1,Zr=!1;const um=n=>({length:rl[n][0],depth:rl[n][1]});function fm(){jr=!1,ne=null,ir=Vs=!1,document.body.classList.remove("room")}const wb=()=>({c:ne,rec:pt,standard:Se,product:fn,state:Za,open:ms(),selected:Oe});function pm(n=!0){const t=ne.model;Za="loading",fn=null,A1(t).then(e=>{(ne==null?void 0:ne.model)===t&&(fn=e,Za="ready")},()=>{(ne==null?void 0:ne.model)===t&&(Za="missing")}).then(()=>{if((ne==null?void 0:ne.model)!==t||!fn){(ne==null?void 0:ne.model)===t&&vl();return}const e=ne,i=Nr(fn,e),s=fn.variants;if(n&&!Pl(fn,e)||e.length<i[0]||e.depth<i[1]){const o=a=>Math.abs(a.length-e.length)+Math.abs(a.depth-e.depth),r=[...s].sort((a,l)=>o(a)-o(l))[0];e.length=r.length,e.depth=r.depth,Jr();return}Ah(),vl()})}function Ah(){ne&&Op(ne,bf(/paint/i),bf(/composite/i))}const bf=n=>{const t=ne?Ya(fn,ne,n).map(e=>e.label):[];return t.length?t:void 0};function Jr(n="",t=!1){if(!ne)return;const e=Js;Ah(),Se=ay(ne),pt=Kn(Se),Oe=null,bi="",Js=!1,Zr=!1,ke(pt,t),mn([n,e?"The doors and windows are back to the standard layout for this studio.":""].filter(Boolean).join(" "))}function Ol(n={},t=!0){document.body.classList.add("designing","room"),document.querySelector(".sb-title").textContent="Build your garden building",xe??(xe={...xh,picks:{}}),jr=!0,ys=!1,en=!0,ir=Vs=!1,Js=!1,Kr=!1,ne={...Up,...n},Jr(),pm(t)}function Ir(n,t=""){if(!pt)return!1;const e=Kn(pt),i=n(e);return i.ok?(pt=e,Js=!0,mn(t),ke(pt,!0),!0):(mn(i.why),ke(pt,!0,!0),!1)}function bc(){const n=$e.position.clone().sub(wn.target);return Math.abs(n.x)>Math.abs(n.z)?n.x>0?"right":"left":n.z>=0?"front":"back"}function Dd(n,t,e=""){!ne||ne.length===n&&ne.depth===t||(ne.length=n,ne.depth=t,Jr(e))}function Mb(n,t){var s,o,r,a,l,c,d;const e=ne,i=()=>{Ah();for(const h of[Se,pt])Np(h,e);mn(""),ke(pt,!0)};if(n==="studio"){if(e.model===t)return;const h=Pl(fn,e);e.model=t,Jr(),pm(h)}else if(n==="rlength"){const h=Number(t),u=(fn==null?void 0:fn.variants.filter(f=>f.length===h).map(f=>f.depth))??[];Dd(h,!u.length||u.includes(e.depth)?e.depth:u[0])}else if(n==="rdepth")Dd(e.length,Number(t));else if(n==="runit")e.metres=t==="m",i();else if(n==="rclad")e.clad=t,i();else if(n==="rcolour")e.colour=t,i();else if(n==="rpack")e.pack=t,i();else if(n==="rfloor")e.floor=t,i();else if(n==="rbase")e.base=!e.base,i();else if(n==="rselect"){Oe=Oe===t?null:t;const h=Oe&&(((s=eo(pt,t))==null?void 0:s.wall)??((a=(r=(o=pt.studio)==null?void 0:o.outside)==null?void 0:r.find(u=>u.id===t))==null?void 0:a.wall));h&&h!==bc()&&wi(h),ke(pt,!0,!0)}else if(n==="rremove"){const h=(c=(l=pt.studio)==null?void 0:l.outside)==null?void 0:c.find(f=>f.id===t),u=((d=Vi(pt).find(f=>f.id===t))==null?void 0:d.o.label)??(h?Ln[h.kind].label:"That");Oe===t&&(Oe=null),Ir(f=>dy(f,t),`${u} taken out.`)}else if(n==="rback")Ir(h=>hy(h,Se,t),"Put back.");else if(n==="rwall"){const[h,u]=t.split(":");Ir(f=>Fp(f,h,u,null))&&wi(u)}else if(n==="rreset")Js=!1,Jr("Back to the standard studio.",!0);else if(n==="rflip"){Zr=!Zr,Se=$r(Se),pt=$r(pt),Oe=null,mn(""),ke(pt,!0);const h=ie.find(u=>pt.walls[u].openings.some(f=>f.kind==="window")&&u!=="front");wi("front",!0,h==="left"?.6:-.6)}else if(n==="radd"){const h=`a${++hm}`;let u;const f=t==="light"||t==="ac"?Ln[t].label:an[t].label;Ir(m=>{const _=ly(m,t,bc(),h);return _.ok&&(u=_.wall),_})&&(Oe=h,mn(`${f} added to the ${Gr[u]}. Drag it where you want it.`),u&&u!==bc()&&wi(u),ke(pt,!0,!0))}}function yb(n,t){if(!xe)return;if(n==="summary"){Kr=!Kr,pt&&ke(pt,!0,!0);return}if(n==="kind"&&t==="garden"){jr||Ol();return}if(ne&&n!=="kind"){Mb(n,t);return}const e=xe,i={...e};if(n==="kind"){if(e.kind===t&&!jr)return;e.kind!==t&&(e.clad="shiplap"),e.felt==="40kg"&&(e.felt="20kg"),e.kind=t,e.extraIn=0,e.verandahFt=0,t==="summer"?Object.assign(e,Co[e.model]):Object.assign(e,{roof:"apex",length:8,gable:6}),mi(ki(e));return}if(n==="model"){if(e.model===t)return;e.model=t,e.verandahFt=0,e.clad="shiplap",Object.assign(e,Co[t]),mi(ki(e));return}if(n==="roof"){if(e.roof===t)return;e.roof=t,mi(ki(e));return}if(n==="clad"){if(e.clad===t)return;const o=a=>a==="weatherboard"||a==="shiplap"||e.kind!=="shed";e.clad=t,i.clad==="super"&&e.felt==="40kg"&&(e.felt="20kg");const r=ki(e);if(ys&&o(i.clad)&&o(e.clad)&&e.roof===i.roof){Ud(r);return}mi(r,e.roof===i.roof);return}if(n==="door"){const o=t;if(e.door===o||!pt||!Se)return;if(!ys){e.door=o,mi(ki(e),!0);return}const{button:r,...a}=cr[o],l=Kn(pt),c=Vm(l,a);if(!c.ok){mn(c.why);return}e.door=o,pt=l;for(const d of ie){const h=Se.walls[d].openings.find(u=>u.kind==="door");if(h){Object.assign(h,a);break}}ke(pt,!0);return}if(n==="windows"||n==="openers"||n==="align"){Rh(o=>n==="windows"?t==="1"?Hm(o):$m(o):n==="openers"?Gm(o,t==="1"?1:-1):Xd(o,t.split(":")[0],t.split(":")[1]));return}if(n==="unit")e.metres=t==="m";else if(n==="height")e.extraIn=Number(t);else if(n==="treatment")e.treatment=t;else if(n==="paint")e.paint=t||null;else if(n==="felt")e.felt=t;else if(n==="verandah")e.verandahFt=Number(t);else if(n==="pick"){const[o,r,...a]=t.split(":"),l=a.join(":"),c=e.picks[r]??[];e.picks[r]=o==="s"?[l]:c.includes(l)?c.filter(d=>d!==l):[...c,l],pt&&ke(pt,!0,!0);return}const s=ki(e);e.roof!==i.roof?mi(s):(Ud(s),e.verandahFt!==i.verandahFt&&wi("front"))}function Ud(n=[]){if(!xe||!pt||!Se)return;dm();const t=xe.door,e=Mi?yh(Mi,xe):[];if(xe.door!==t){mi([...n,...e],!0);return}Rd(Se,xe),Rd(pt,xe),mn([...n,...e].join(" ")),ke(pt,!0)}let en=Yr.get("embed")!=="1"||Yr.get("edit")==="1",Se=null,pt=null,bi="";function $o(n,t){xe=null,fm(),document.body.classList.remove("designing"),en=t,Se=Gf(Sm(Kn(n))),pt=Kn(Se),bi="",Oe=null,ke(pt,!1)}function Rh(n){if(!pt)return;const t=Kn(pt),e=n(t);e.ok?(pt=t,bi="",ys=!0):bi=e.why,xe&&(mn(bi),bi=""),ke(pt,!0),e.ok&&(bb(),Ja==null||Ja())}let Nd=null,Ja=null;function bb(){if(!Nd||!pt||!Se||!en)return;const n=jd(Se,pt);window.parent.postMessage({type:"insheds-design-change",record:Vf(pt),extrasTotal:n.total,extrasLines:n.lines,warnings:Yd(pt)},Nd)}function mm(){Fe&&(Hn.remove(Fe),Fe.traverse(n=>{var e;n.element&&n.element.remove();const t=n;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material])(e=i.map)==null||e.dispose(),i.dispose()}}),Fe=null)}const xl=new Set;function Fl(n){const t=i1(n,en&&!ne?Oe:null,ir);if(Vs)for(const e of t.lid)e.visible=!1;for(const e of Uy())xl.has(e)||(be.initTexture(e),xl.add(e));return mm(),Fe=t.group,Hn.add(Fe),Ne=t,t}const xs=document.createElement("div");xs.id="plan";xs.hidden=!0;const bs=document.createElement("button");bs.id="planbtn";bs.hidden=!0;bs.textContent="Floor plan";ji.append(xs,bs);bs.addEventListener("click",()=>{xs.hidden=!xs.hidden,bs.textContent=xs.hidden?"Floor plan":"Back to 3D"});function Sb(n){var e;const t=!!((e=n.studio)!=null&&e.plan);bs.hidden=!t,xs.innerHTML=t?h1(n):"",t||(xs.hidden=!0,bs.textContent="Floor plan")}function Eb(n){const t=Math.max(1,n/200);wn.maxDistance=900*t,Object.assign(Hn.fog,{near:900*t,far:2600*t})}function Sf(){const n=document.activeElement;return!n||!(li.contains(n)||Do.contains(n))?"":n.getAttribute("name")?`[name="${n.getAttribute("name")}"]`:n.dataset.glass?`[data-glass="${n.dataset.glass}"]`:n.dataset.c?`[data-c="${n.dataset.c}"][data-v="${CSS.escape(n.dataset.v??"")}"]`:""}function Tb(){for(const n of Array.from(sa.querySelectorAll("[data-link=doors],[data-link=roof]"))){const t=n.dataset.link==="doors"?ir:Vs;n.textContent=n.dataset.link==="doors"?t?"Close doors":"Open doors":t?"Roof on":"Roof off",n.setAttribute("aria-pressed",String(t))}}function ke(n,t=!1,e=!1){var A,I,y;const i=zd(n);if(i.length&&!n.walls){mm(),li.innerHTML=`<b>This design can't be drawn</b><br>${i.join("<br>")}`;return}const s=e&&Ne?Ne:Fl(n);Sb(n);const o=Math.max(s.width,s.depth,s.ridge);if(qr.scale.set(s.width+30,1,s.depth+s.porch+30),qr.position.z=s.porch/2,Ti.position.set(-o*.9,o*(n.summer?1.15:1.7),o*1.25),Object.assign(Ti.shadow.camera,{left:-o*1.3,right:o*1.3,top:o*1.3,bottom:-o*1.3,near:1,far:o*5}),Ti.shadow.camera.updateProjectionMatrix(),Eb(o),!t){const x=(j,W)=>n.walls[j].openings.some(ct=>ct.kind===W),T=ie.filter(j=>x(j,"door")),U=T.find(j=>x(j,"window"))??T[0]??"front",N=["front","right","back","left"],k=N.indexOf(U),L=N[(k+1)%4],B=N[(k+3)%4];wi(U,!1,!x(L,"window")&&x(B,"window")?.6:-.6)}const r={apex:"Apex","reverse apex":"Reverse apex",pent:"Pent","reverse pent":"Reverse pent"}[n.roof],a=(x,T,U,N,k="",L=!1,B="b")=>`<button class="${B}${L?" on":""}" data-act="${x}" data-wall="${T}" data-i="${U}"${k}>${N}</button>`,l=x=>Ue(n)?{front:"Front",back:"Back",left:"Left end",right:"Right end"}[x]:x[0].toUpperCase()+x.slice(1),c={front:"F",back:"B",left:"L",right:"R"},d=Wd(n);if(ne){const x=wb(),T=Sf(),U=B1(x);Do.hidden=!1,Do.innerHTML=O1(x),li.innerHTML=k1(x),yi.hidden=!U,U&&(yi.innerHTML=U),Tb(),Sc(),T&&((A=document.querySelector(`aside ${T}`))==null||A.focus({preventScroll:!0}));return}const h=!!xe,u=x=>d.filter(T=>T.kind===x).map(T=>`<div class="cat-item"><span class="nm">${T.label}${h?` <small>+${tr($f(n,T.make()))}</small>`:""}</span>${ie.map(U=>a("add",U,"",c[U],` data-key="${T.key}" title="Add to the ${l(U).toLowerCase()} wall" aria-label="Add ${T.label} to the ${l(U).toLowerCase()} wall"`,!1,"facebtn")).join("")}</div>`).join(""),f=ie.flatMap(x=>n.walls[x].openings.map((T,U)=>({w:x,o:T,i:U})).sort((T,U)=>T.o.fromLeftIn-U.o.fromLeftIn)),m=(x,T)=>`<div class="fld"><span>${T}</span><div class="seg">${x}</div></div>`,_=(x,T,U)=>{const N=T.kind==="door"&&T.widthIn<40,k=m(`${a("move",x,U,"&laquo;",' data-by="-6" title="6in left"',!1,"s")}${a("move",x,U,"&lsaquo;",' data-by="-1" title="1in left"',!1,"s")}${a("move",x,U,"&rsaquo;",' data-by="1" title="1in right"',!1,"s")}${a("move",x,U,"&raquo;",' data-by="6" title="6in right"',!1,"s")}`,"Move"),L=jn(T)?m([1,2,3,4].map(W=>a("panes",x,U,String(W),` data-n="${W}"`,T.panes===W,"s")).join(""),"Panes"):"",B=T.kind==="window"?m(a("open",x,U,"Fixed","",!T.opening,"s")+a("open",x,U,"Opening","",!!T.opening,"s"),"Type"):"",j=N?m(a("hinge",x,U,"Left","",T.hinges==="L","s")+a("hinge",x,U,"Right","",T.hinges!=="L","s"),"Hinged"):"";return`<div class="op-c">${k}${L}${B}${j}</div>`},g=en?f.find(x=>x.o.id===Oe):void 0;yi.hidden=!(g&&xe),g&&xe&&(yi.innerHTML=`<div class="bar-h"><b>${g.o.label??g.o.kind}</b> <span>${l(g.w)}, ${Si(n,g.o.fromLeftIn)} from the left. Drag to move it.</span>${a("remove",g.w,g.i,"Remove","",!1,"rm")}${a("select",g.w,g.i,"&times;",` data-id="${Oe}" aria-label="Close"`,!1,"x")}</div>${_(g.w,g.o,g.i)}`);const p=f.length?f.map(({w:x,o:T,i:U})=>{const N=T.id,k=en&&Oe===N;return`<div class="placed${k?" sel":""}"><div class="row" data-act="select" data-wall="${x}" data-i="${U}" data-id="${N}">
      <span class="nm">${T.label??T.kind}<br><small style="color:var(--mute);font-weight:500">${Si(n,T.fromLeftIn)} from the left · ${Si(n,T.widthIn)} wide</small></span>
      <span class="face">${l(x)}</span>${en?a("remove",x,U,"Remove","",!1,"rm"):""}</div>${k&&!xe?_(x,T,U):""}</div>`}).join(""):'<div class="none">Nothing placed yet.</div>',M=ie.map(x=>{const T=bl(n,x).length,U=Ue(n)?{front:"high side",back:"low side",left:"",right:""}[x]:"";return`<div class="wrow"><div><b>${l(x)}</b><span>${[U,ri(n,x)+(nn(n)?"":` (frame ${ym(n.walls[x].frameLengthIn)})`),T===1?"truss in the middle":T>1?`${T} trusses`:""].filter(Boolean).join(" · ")}</span></div>${a("view",x,"","View",' title="Turn the building to this wall"',!1,"b view")}</div>`}).join(""),w=[...i,...Yd(n)],v=en&&Se?jd(Se,n):null,R=!!(v&&(v.total||v.lines.length)),E=`<details class="acc" ${ms().has("items")?"open":""} data-sec="items"><summary>Doors &amp; windows</summary><div class="accbody">
      ${en?`<div class="tip">Pick an item and choose a wall: <b>F</b>ront, <b>B</b>ack, <b>L</b>eft or <b>R</b>ight. Drag a door or window along its wall to move it, or click a placed item below to change it.</div>
      <div class="plbl">Doors</div>${u("door")}
      <div class="plbl">Windows</div>${u("window")}`:""}
      <div class="plbl">Placed items</div>${p}
    </div></details>`;if(Do.hidden=!h,h){const x={c:xe,rec:n,product:Mi,state:Cr,open:ms()},T=Sf();Do.innerHTML=C1(x,Se,Kr)+(w.length?`<p class="warn">${w.join("<br>")}</p>`:""),li.innerHTML=N1(x)+E,Sc(),T&&((I=document.querySelector(`aside ${T}`))==null||I.focus({preventScroll:!0}));return}Sc(),li.innerHTML=`<div class="spec"><div class="head">${n.job?`Order ${n.job} · `:""}${n.summer?`${n.summer.model} summer house · ${Or(n)}`:`${Or(n)} ${r.toLowerCase()}`} · ${n.cladding??""}</div>
    <div class="sub">${[Bd(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment].filter(Boolean).join(" · ")}</div></div>
    ${en?`<div class="price${R?" has":""}"><div class="price-h"><span>Your changes</span><b>${v&&v.total?`+£${v.total}`:v!=null&&v.lines.some(x=>/priced by the office/.test(x))?"Office to price":"No extra cost"}</b></div>${v&&v.lines.length?`<ul>${v.lines.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
      ${a("reset","","","Start again","",!1,"link")}</div>`:""}
    ${nn(n)?`<p class="note">${n.studio.model} garden room · ${ri(n,"front")} x ${ri(n,"left")}${(y=n.studio.rooms)!=null&&y.length?` · ${n.studio.rooms.join(" | ")}`:""}${en?`<br>${Nh(n)}`:""}</p>`:""}
    ${n.summer&&en?`<p class="note">${Nh(n)}</p>`:""}
    ${bi?`<p class="msg">${bi}</p>`:""}
    ${w.length?`<p class="warn">${w.join("<br>")}</p>`:""}
    ${E}
    ${en&&nn(n)?`<details class="acc" ${ms().has("finish")?"open":""} data-sec="finish"><summary>Colours</summary><div class="accbody"><div class="plbl">Fascias</div><div class="seg wide">${Pm.map(x=>a("fascia","","",x,` data-key="${x}"`,Uo(n)===x,"s")).join("")}</div>
      <div class="plbl">UPVC, outside (white inside)</div><div class="seg wide">${Um.map(x=>a("upvc","","",x,` data-key="${x}"`,No(n)===x,"s")).join("")}</div></div></details>`:""}
    ${en&&kf(n)?`<details class="acc" ${ms().has("finish")?"open":""} data-sec="finish"><summary>Verandah</summary><div class="accbody"><div class="seg wide">${Fm.map(x=>a("verandah","","",x?`${x}ft`:"None (18in roof)",` data-n="${x}"`,(n.summer.verandahFt??0)===x,"s")).join("")}</div></div></details>`:""}
    <details class="acc" ${ms().has("walls")?"open":""} data-sec="walls"><summary>Walls</summary><div class="accbody">${M}
      <p class="note foot">Each wall is seen from outside and measured from its left end. Window heights are indicative.</p></div></details>`}let Oe=null;const Ab=new Set(["items","finish"]),Rb=new Set(["size","options"]),Cb=new Set(["size","clad","pack","base","items"]),ms=()=>ne?Cb:xe?Rb:Ab;li.addEventListener("toggle",n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.sec&&t.isConnected&&(t.open?ms().add(t.dataset.sec):ms().delete(t.dataset.sec))},!0);let Ib=1e3;const Ch=n=>{if(n.target.closest("select"))return;const t=n.target.closest("[data-c]");if(t){yb(t.dataset.c,t.dataset.v??"");return}const e=n.target.closest("[data-act]");if(!e||!pt)return;const{act:i,wall:s,i:o,by:r,n:a,key:l,id:c}=e.dataset,d=s,h=Number(o);if(i==="view"){wi(d);return}if(i==="select"){Oe=Oe===c?null:c,Oe&&wi(d),ke(pt,!0);return}if(!(e.classList.contains("on")&&(i==="panes"||i==="open"||i==="hinge"||i==="fascia"||i==="upvc"||i==="verandah"))){if(i==="reset"&&Se){pt=Kn(Se),bi="",Oe=null,ke(pt,!0);return}i==="remove"&&n.stopPropagation(),Rh(u=>{const f=i==="move"?Gd(u,d,h,Number(r)):i==="panes"?Vd(u,d,h,Number(a)):i==="open"?xe?Hf(u,d,h,!u.walls[d].openings[h].opening):Of(u,d,h):i==="hinge"?Om(u,d,h):i==="fascia"?Dm(u,l):i==="upvc"?Nm(u,l):i==="verandah"?km(u,Number(a)):i==="remove"?Ff(u,d,h):i==="add"?zf(u,d,l):{ok:!1,why:""};if(f.ok&&i==="add"){const m=u.walls[d].openings[u.walls[d].openings.length-1];m.id=`n${Ib++}`,Oe=m.id}return f}),i==="add"&&Oe&&wi(d)}},gm=n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.glass&&Ir(i=>uy(i,t.dataset.glass,t.value))};li.addEventListener("change",gm);yi.addEventListener("change",gm);li.addEventListener("click",Ch);Do.addEventListener("click",Ch);yi.addEventListener("click",Ch);yi.addEventListener("pointerdown",n=>n.stopPropagation());li.addEventListener("change",n=>{const t=n.target;if(ne&&(t.name==="rlength"||t.name==="rdepth")){const o=ne,r=Number(t.value),a=o.metres?r/.3048:Math.round(r*2)/2,l=Math.abs(a-Math.round(a))<.02?Math.round(a):Math.round(a*1e3)/1e3,c=t.name==="rlength";setTimeout(()=>{if(ne!==o)return;const d=Nr(fn,o)[c?0:1],h=Math.min(40,Math.max(d,l));if(!(r>0)){mn("Type a size, like 15."),ke(pt,!0,!0);return}const u=Math.abs(h-l)>.01?`The ${o.model} goes from ${Cd({...o,length:Nr(fn,o)[0],depth:Nr(fn,o)[1]})} up to ${Cd({...o,length:40,depth:40})}, so it's been set to fit.`:"";if(Math.abs((c?o.length:o.depth)-h)<.01){mn(u),ke(pt,!0,!0);return}Dd(c?h:o.length,c?o.depth:h,u)});return}if(!xe||t.name!=="width"&&t.name!=="depth")return;const e=xe,i=Number(t.value),s=e.metres?Math.round(i/.3048):Math.round(i*12)/12;setTimeout(()=>{if(!(s>=3&&s<=40)){mn(e.metres?"Sizes run from 0.9m to 12m.":"Sizes run from 3ft to 40ft."),pt&&ke(pt,!0);return}Math.abs((t.name==="width"?Xp(e):qp(e))-s)<.01||((t.name==="width"?f1:p1)(e,s),mi(ki(e)))})});sa.addEventListener("click",n=>{const t=n.target.dataset.link;if(!t||!pt)return;if(t==="again"){ne?Ol({model:ne.model,...um(ne.model)}):(Kr=!1,Nl());return}if(t==="doors"||t==="roof"){t==="doors"?ir=!ir:Vs=!Vs,ke(pt,!0),t==="roof"&&Vs&&xb();return}const e=ie.find(i=>pt.walls[i].openings.some(s=>s.kind==="door"))??"front";wi(e,!0,t==="front"?0:-.6)});function Ih(){const n=ji.clientWidth,t=ji.clientHeight;be.setSize(n,t),Dl.setSize(n,t),$e.aspect=n/t,$e.updateProjectionMatrix()}window.addEventListener("resize",Ih);Ih();const Ef=new O;be.setAnimationLoop(()=>{if(ni){ni.t=Math.min(1,ni.t+.045);const n=1-Math.pow(1-ni.t,3);$e.position.lerpVectors(ni.from,ni.to,n),ni.t>=1&&(ni=null)}wn.update(),Fe==null||Fe.traverse(n=>{const t=n.userData.normal;t&&(Ef.copy($e.position).sub(n.position).normalize(),n.visible=t.dot(Ef)>.15)}),be.render(Hn,$e),Dl.render(Hn,$e)});const _m=["https://crm.insheds.uk","https://bright-start-crm.lovable.app"],Lb=n=>_m.includes(n)||/^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(n)&&n.includes("4406f844");window.addEventListener("message",n=>{if(!Lb(n.origin))return;const t=n.data;t&&t.type==="insheds-design-record"&&t.record&&(Nd=n.origin,$o(t.record,t.editable===!0||Yr.get("edit")==="1"))});const Go=Yr,Fi=Go.get("demo"),wl={"shiplap 8x6":{treatment:"complete"},"heavy duty 8x6":{clad:"heavy",treatment:"complete"},"super duty 10x8":{clad:"super",length:10,gable:8,treatment:"complete"},kelmarsh:{kind:"summer",model:"Kelmarsh",...Co.Kelmarsh},elkington:{kind:"summer",model:"Elkington",...Co.Elkington},welford:{kind:"summer",model:"Welford",...Co.Welford,paint:"Sage Green"},stamford:{kind:"summer",model:"Stamford",...Co.Stamford},"potting 8x6":{kind:"potting",treatment:"complete"}},no=document.getElementById("picker");no.innerHTML="<span>Test designs</span>"+[...Object.keys(Po),"potting 8x6"].map(n=>`<button data-job="${n}">${/^example-/.test(n)?n.replace("example-",""):n}</button>`).join("");no.insertAdjacentHTML("beforeend",`<form id="any"><input name="size" placeholder="Any size, e.g. 20 x 10" aria-label="Size, length first" autocomplete="off">
  <select name="kind" aria-label="Type"><option>Shiplap</option><option>Heavy Duty</option><option>Super Duty</option><option>Weatherboard</option>${Object.keys(Wi).map(n=>`<option>${n}</option>`).join("")}</select>
  <select name="roof" aria-label="Roof"><option value="apex">Apex</option><option value="pent">Pent</option></select><button>Draw it</button><em></em></form>`);no.querySelector("form").addEventListener("submit",n=>{n.preventDefault();const t=n.target,e=l=>t.elements.namedItem(l).value,i=t.querySelector("em"),s=Ac(e("size")),o=e("kind"),r=e("roof");if(!s){i.textContent=`Type a size like 20 x 10 or 8'6" x 6', up to 40ft.`;return}i.textContent="";const a=o in Wi?Uf({model:o,lengthFt:s.lengthFeet,widthFt:s.widthFeet,cladding:"Shiplap T&G",roof:r}):Kd({size:e("size"),roof:r,cladding:{Shiplap:"Shiplap T&G","Heavy Duty":"Heavy Duty T&G","Super Duty":"22mm Loglap (Super Duty)"}[o]??o});a&&$o({...a,treatment:"Complete 'golden brown' treatment"},!0)});no.addEventListener("click",n=>{var e;const t=(e=n.target.dataset)==null?void 0:e.job;t&&(history.replaceState(null,"",`?demo=${encodeURIComponent(t)}`),wl[t]?Nl(wl[t]):$o(Po[t],!0))});no.hidden=!Fi&&!Go.has("test");Go.get("embed")==="1"&&(no.style.display="none",document.body.classList.add("embed"));be.domElement.addEventListener("pointerdown",()=>{ni=null});const Od=(n,t)=>JSON.stringify(n.walls)===JSON.stringify(t.walls);async function Pb(){var t,e;const n=ne?{room:{c:ne,flipped:Zr,...Od(Se,pt)?{}:{openings:Tf(pt)},...(e=(t=pt.studio)==null?void 0:t.outside)!=null&&e.length?{outside:pt.studio.outside}:{}}}:{shed:{c:xe,...Od(Se,pt)?{}:{openings:Tf(pt)}}};return`${location.origin}/#d=${await Q1(n)}`}const Tf=n=>Object.fromEntries(ie.map(t=>[t,n.walls[t].openings]));function Db(n,t){const e=Oe,i=be.getPixelRatio(),s=[];Fe==null||Fe.traverse(l=>{l.userData.normal&&l.visible&&(s.push(l),l.visible=!1)}),be.setPixelRatio(1),be.setSize(n,t,!1),$e.aspect=n/t,$e.updateProjectionMatrix(),$e.updateMatrixWorld();const o=new Ss().makeEmpty();Fe==null||Fe.traverseVisible(l=>{l.isMesh&&o.expandByObject(l)});let r=0;for(const l of[o.min.x,o.max.x])for(const c of[o.min.y,o.max.y])for(const d of[o.min.z,o.max.z]){const h=new O(l,c,d).project($e);r=Math.max(r,Math.abs(h.x),Math.abs(h.y))}$e.zoom=r>0&&r<.86?Math.min(2,.86/r):1,$e.updateProjectionMatrix(),be.render(Hn,$e),$e.zoom=1;const a=be.domElement.toDataURL("image/jpeg",.92);for(const l of s)l.visible=!0;return Oe=e,be.setPixelRatio(i),Ih(),a}const Sc=hb(document.getElementById("foot"),{design:()=>!pt||!Se||!xe||Yr.get("embed")==="1"?null:ne?lb(ne,pt,Se,fn):ab(xe,pt,Se,Mi),link:Pb,picture:Db,model:()=>(ne==null?void 0:ne.model)??null,say:mn});async function vm(){var i;const n=/^#d=([\w-]+)$/.exec(location.hash);if(!n)return!1;const t=await tb(n[1]);if(!t)return mn("That design link isn't complete. Ask for it again, or start a new one here."),!1;const e=s=>{var a,l;const o=pt,r=j1(Se,s);(l=(a=t.room)==null?void 0:a.outside)!=null&&l.length&&r.studio&&(r.studio.outside=t.room.outside,Jo(r));try{return pt=r,ke(pt,!1),!Od(r,Se)}catch{return pt=o,ke(pt,!1),!1}};return t.room?(Ol(t.room.c,!1),t.room.flipped&&(Zr=!0,Se=$r(Se),pt=$r(pt)),Js=e(t.room.openings)||!!((i=t.room.outside)!=null&&i.length),hm=100):t.shed&&(Nl(t.shed.c),ys=e(t.shed.openings)),!0}window.addEventListener("hashchange",()=>{/^#d=/.test(location.hash)&&vm()});const ws=new GM,Af=new _t;let He=null,Yn=0;const vn=document.createElement("div");vn.className="readout";vn.hidden=!0;ji.append(vn);function xm(n){const t=be.domElement.getBoundingClientRect();Af.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),ws.setFromCamera(Af,$e)}function Lh(n,t){const e=new O;if(!ws.ray.intersectPlane(t,e)||!Ne)return null;const i=Ne.walls[n];return e.sub(i.o).dot(i.u)}be.domElement.addEventListener("pointerdown",n=>{if(!en||!pt||!Fe||!Ne)return;if(xm(n),ne){Nb(n);return}const t=ws.intersectObjects(Fe.children,!1).find(l=>l.object.userData.opening);if(!t)return;const{wall:e,idx:i}=t.object.userData.opening,s=Ne.walls[e],o=new ii().setFromNormalAndCoplanarPoint(s.n,s.o),r=Lh(e,o);if(r===null)return;n.stopImmediatePropagation(),wn.enabled=!1;const a=pt.walls[e].openings[i];He={wall:e,idx:i,from:a.fromLeftIn,u0:r,plane:o,to:a.fromLeftIn,trial:pt,x:n.clientX,y:n.clientY,live:!1},Oe=a.id??null,be.domElement.setPointerCapture(n.pointerId),be.domElement.style.cursor="grabbing"},{capture:!0});be.domElement.addEventListener("pointermove",n=>{if(!pt||!Ne)return;if(xm(n),ne){Ob(n);return}if(!He){if(en&&Fe&&n.buttons===0){const l=ws.intersectObjects(Fe.children,!1).some(c=>c.object.userData.opening);be.domElement.style.cursor=l?"grab":""}return}if(!He.live&&Math.hypot(n.clientX-He.x,n.clientY-He.y)<5)return;He.live=!0;const t=Lh(He.wall,He.plane);if(t===null)return;const e=nn(pt)?10/25.4:.5,i=He.from+Math.round((t-He.u0)/e)*e,s=Kn(pt);Gd(s,He.wall,He.idx,i-He.from);const o=s.walls[He.wall].openings[He.idx],r=s.walls[He.wall].frameLengthIn-o.fromLeftIn-o.widthIn;vn.textContent=`${Si(s,o.fromLeftIn)} from the left · ${Si(s,r)} from the right`;const a=ji.getBoundingClientRect();vn.hidden=!1,vn.style.left=`${Math.max(8,Math.min(a.width-vn.offsetWidth-8,n.clientX-a.left+16))}px`,vn.style.top=`${Math.max(8,Math.min(a.height-40,n.clientY-a.top+18))}px`,!(Math.abs(o.fromLeftIn-He.to)<.01)&&(He.to=o.fromLeftIn,He.trial=s,Yn||(Yn=requestAnimationFrame(()=>{Yn=0,He&&Fl(He.trial)})))});let Ve=null;const wm=()=>{var t,e;const n=(t=ws.intersectObjects(Fe.children,!1)[0])==null?void 0:t.object.userData;return n!=null&&n.opening?{wall:n.opening.wall,id:(e=pt.walls[n.opening.wall].openings[n.opening.idx])==null?void 0:e.id}:n!=null&&n.outside?n.outside:null};function Ub(){let n=null;const t=new O;for(const e of ie){const i=Ne.walls[e];if(ws.ray.direction.dot(i.n)>=0||!ws.ray.intersectPlane(new ii().setFromNormalAndCoplanarPoint(i.n,i.o),t))continue;const s=t.distanceTo(ws.ray.origin),o=t.sub(i.o).dot(i.u),r=pt.walls[e].frameLengthIn;o<-2||o>r+2||t.y<-30||t.y>Ne.ridge+30||(!n||s<n.d)&&(n={wall:e,u:o,d:s})}return n}function Nb(n){var a,l;const t=wm();if(!(t!=null&&t.id))return;const e=eo(pt,t.id),i=(l=(a=pt.studio)==null?void 0:a.outside)==null?void 0:l.find(c=>c.id===t.id),s=e?e.o.fromLeftIn:i.atIn-Ln[i.kind].widthIn/2,o=new ii().setFromNormalAndCoplanarPoint(Ne.walls[t.wall].n,Ne.walls[t.wall].o),r=Lh(t.wall,o);r!==null&&(n.stopImmediatePropagation(),wn.enabled=!1,Ve={id:t.id,wall:t.wall,grip:r-s,left:s,x:n.clientX,y:n.clientY,live:!1,trial:pt,fixed:!!(e!=null&&e.o.corner)},be.domElement.setPointerCapture(n.pointerId),be.domElement.style.cursor="grabbing")}function Ob(n){var h,u;if(!Ve){Fe&&n.buttons===0&&(be.domElement.style.cursor=wm()?"grab":"");return}if(!Ve.live&&Math.hypot(n.clientX-Ve.x,n.clientY-Ve.y)<5)return;if(Ve.fixed){Ve.live||mn("A corner window stays on its corner."),Ve.live=!0;return}Ve.live=!0;const t=Ub();if(!t)return;const e=Kn(pt),i=10/25.4;if(!Fp(e,Ve.id,t.wall,Math.round((t.u-Ve.grip)/i)*i).ok)return;const o=eo(e,Ve.id),r=(u=(h=e.studio)==null?void 0:h.outside)==null?void 0:u.find(f=>f.id===Ve.id),a=o?o.o.fromLeftIn:r.atIn,l=o?o.o.widthIn:0,c=e.walls[t.wall].frameLengthIn;vn.textContent=`${Gr[t.wall][0].toUpperCase()}${Gr[t.wall].slice(1)} · ${Si(e,a)} from the left · ${Si(e,c-a-l)} from the right`;const d=ji.getBoundingClientRect();vn.hidden=!1,vn.style.left=`${Math.max(8,Math.min(d.width-vn.offsetWidth-8,n.clientX-d.left+16))}px`,vn.style.top=`${Math.max(8,Math.min(d.height-40,n.clientY-d.top+18))}px`,!(t.wall===Ve.wall&&Math.abs(a-Ve.left)<.01)&&(Ve.wall=t.wall,Ve.left=a,Ve.trial=e,Yn||(Yn=requestAnimationFrame(()=>{Yn=0,Ve&&Fl(Ve.trial)})))}function Fb(){if(!Ve)return;const n=Ve;Ve=null,Yn&&(cancelAnimationFrame(Yn),Yn=0),vn.hidden=!0,wn.enabled=!0,be.domElement.style.cursor="",Oe=n.id,n.trial!==pt&&(pt=n.trial,Js=!0),ke(pt,!0)}const Mm=()=>{if(ne){Fb();return}if(!He)return;const n=He;if(He=null,Yn&&(cancelAnimationFrame(Yn),Yn=0),vn.hidden=!0,wn.enabled=!0,be.domElement.style.cursor="",Math.abs(n.to-n.from)<.01){pt&&ke(pt,!0);return}Rh(t=>Gd(t,n.wall,n.idx,n.to-n.from))};be.domElement.addEventListener("pointerup",Mm);be.domElement.addEventListener("pointercancel",Mm);const Rf=tg(location.hash);if(Rf||/order=/.test(location.hash)){no.style.display="none",document.querySelector(".brand").textContent="Your order",document.title="Your IN Sheds order";const n=document.createElement("div");n.id="order",li.before(n);const t=document.createElement("div");t.className="empty",t.textContent="Your 3D design will appear here soon.";let e=null;Ja=()=>e==null?void 0:e(),ig(Rf??"",n,{show(i,s){i?(t.remove(),Fe&&(Fe.visible=!0),$o(i,s)):(document.getElementById("view").append(t),li.innerHTML="",Fe&&(Fe.visible=!1))},working:()=>pt?Vf(pt):null,onChange(i){e=i}})}else if(Go.get("embed")==="1")$o(Po[Fi&&Po[Fi]?Fi:"example-1"],en);else if(Fi&&Po[Fi]&&!wl[Fi])$o(Po[Fi],en);else if(il.some(n=>{var t;return n.toLowerCase()===((t=Go.get("studio"))==null?void 0:t.toLowerCase())})){const n=il.find(t=>t.toLowerCase()===Go.get("studio").toLowerCase());Ol({model:n,...um(n)})}else Nl(wl[Fi??""]??{}),vm();Ly.then(()=>{for(const n of xl)n.dispose();xl.clear(),Dy(),pt&&Fl(pt),window.__ready=!0});if(window.parent!==window)for(const n of _m)window.parent.postMessage({type:"insheds-builder-ready"},n);
