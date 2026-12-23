(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const _h=n=>!!n.summer,un=n=>!!n.studio,vh=n=>/upvc/i.test(n.type??""),xh=n=>/composite/i.test(n.cladding??""),Ro=n=>{var t;return((t=n.studio)==null?void 0:t.fascia)??(xh(n)?"Anthracite":"Match cladding")},Co=n=>{var t;return((t=n.studio)==null?void 0:t.upvc)??"Anthracite"},nf=n=>n.covering||(n.studio?"EPDM rubber":/super/i.test(n.cladding??"")&&!n.summer?"Black 40kg felt":"Green mineral felt"),sf=n=>un(n)&&n.studio.units!=="ft",de=["front","back","left","right"],Be=n=>n.roof==="pent"||n.roof==="reverse pent";function of(n){var i;const t=[],e=n;if(!e||typeof e!="object")return["not a design record"];["apex","reverse apex","pent","reverse pent"].includes(e.roof)||t.push(`unknown roof "${e.roof}"`);for(const s of de){const o=(i=e.walls)==null?void 0:i[s];if(!o){t.push(`missing ${s} wall`);continue}const r=[...o.openings??[]].sort((a,l)=>a.fromLeftIn-l.fromLeftIn);r.forEach((a,l)=>{(a.fromLeftIn<0||a.fromLeftIn+a.widthIn>o.frameLengthIn+.01)&&t.push(`${s}: ${a.label??a.kind} runs off the wall`),l&&r[l-1].fromLeftIn+r[l-1].widthIn>a.fromLeftIn+.01&&t.push(`${s}: openings overlap`)})}return t}const qp=n=>{const t=Math.floor(n/12+1e-9),e=Math.round((n-t*12)*2)/2;return e?`${t}ft ${e}in`:`${t}ft`};function rf(n,t){const e=n.walls[t].frameLengthIn,s=(Be(n)?t==="front"||t==="back":t==="left"||t==="right")&&!n.summer&&/super|22mm/i.test(n.cladding??"")&&e>117;if(un(n)||!(e>142||s))return null;const o=(e-3)/2;return[[0,o],[e-o,e]]}const Sa={w:100/25.4,d:12/25.4};function Yp(n,t){if(!rf(n,t))return[];const i=n.walls[t].frameLengthIn,s=i/2,o=Sa.w/2,r=n.walls[t].openings,a=r.find(c=>c.kind==="door"&&c.fromLeftIn<s&&c.fromLeftIn+c.widthIn>s);return(a?a.fromLeftIn>85?[81.5,i-81.5]:[a.fromLeftIn-3,a.fromLeftIn+a.widthIn+3]:[s]).filter(c=>c>o+6&&c<i-o-6&&!r.some(h=>h.fromLeftIn<c+o&&h.fromLeftIn+h.widthIn>c-o))}const mr=n=>Math.round((n+2)/12);function ic(n,t){const e=Be(n)?t==="front"||t==="back":t==="left"||t==="right",i=(n.walls[t].frameLengthIn+(e?5:2))/12,s=Math.round(i);return Math.abs(i-s)<.3?s:Math.round(i*12)/12}const af=n=>`${(n*.3048).toFixed(2).replace(/0$/,"")}m`,wr=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},ls=(n,t)=>{var i;const e=n.walls[t].frameLengthIn;return sf(n)?`${(e*.0254).toFixed(e*.0254<10?2:1).replace(/0$/,"")}m`:un(n)?wr(((i=n.studio.soldFt)==null?void 0:i[t==="front"||t==="back"?0:1])??mr(e)):(n.metres?af:wr)(ic(n,t))},ld=n=>{var s;if((s=n.studio)!=null&&s.soldFt)return`${ls(n,"front")} x ${ls(n,"left")}`;if(un(n))return sf(n)?`${ls(n,"front")} x ${ls(n,"left")}`:`${wr(Math.max(mr(n.walls.front.frameLengthIn),mr(n.walls.left.frameLengthIn)))} x ${wr(Math.min(mr(n.walls.front.frameLengthIn),mr(n.walls.left.frameLengthIn)))}`;const t=ic(n,"front"),e=ic(n,"left"),i=n.metres?af:wr;return n.summer?Be(n)?`${i(t)} x ${i(e)}`:`${i(e)} x ${i(t)}`:`${i(Math.max(t,e))} x ${i(Math.min(t,e))}`},Ds=(n,t)=>un(n)?`${Math.round(t*25.4)}mm`:`${Math.round(t*10)/10}in`;function lf(n,t,e){if(e&&n/2<8&&t<9)return 0;const i=(e?n/2:n)*t;return i>99?2:i>59?1:0}const Oo=1/25.4,Us=n=>Math.round(n*100)/100,Vi=1.5,Fi={Kelmarsh:{label:"Kelmarsh",door:"d_kelmarsh",doorLabel:"Kelmarsh double doors",win:"w_kelmarsh",winLabel:"Kelmarsh window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0},Elkington:{label:"Elkington",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:1,sides:!0,frontOpens:!0,sideOpens:!0},Welford:{label:"Welford",door:"d_welford",doorLabel:"Welford double doors",win:"w_welford",winLabel:"Welford window",perSide:2,sides:!0,frontOpens:!0,sideOpens:!0,group:!0,pent:!0},Stamford:{label:"Stamford",door:"d_stamford",doorLabel:"Stamford door",win:"w_stamford",winLabel:"Stamford window",perSide:1,sides:!1,frontOpens:!1,sideOpens:!1},Dodd:{label:"Dodd",door:"d_dodd",doorLabel:"Dodd double doors",win:"w_dodd",winLabel:"Dodd window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0,sideMid:!0}},jo={d_kelmarsh:{w:1100,h:1780,sill:0},d_elkington:{w:1100,h:1780,sill:0},d_welford:{w:1100,h:1780,sill:0},d_dodd:{w:1100,h:1780,sill:0},d_stamford:{w:760,h:1780,sill:0},w_kelmarsh:{w:507,h:1040,sill:700},w_elkington:{w:483,h:1321,sill:457},w_welford:{w:483,h:1321,sill:457},w_stamford:{w:468,h:684,sill:1056},w_dodd:{w:507,h:725,sill:1015}};function cd(n,t){const e=(n.type??"").replace(/_(f|o)$/,"");return!t.summer||!jo[e]?null:t.summer.model==="Elkington"?e.replace("_welford","_elkington"):e}function jp(n){var i;if(n.summer||n.studio||!n.walls)return n;const t=(i=Object.values(n.walls).flatMap(s=>(s==null?void 0:s.openings)??[]).find(s=>s.kind==="door"&&jo[s.type??""]))==null?void 0:i.type;if(!t)return n;const e=Object.keys(Fi).find(s=>Fi[s].door===t);return n.summer={model:e==="Welford"&&!/pent/.test(n.roof)?"Elkington":e},n}const Kp=n=>jo[n].sill*Oo,Zp=n=>{var t;return Math.max(18.5,(t=n.summer)!=null&&t.verandahFt?n.summer.verandahFt*12+2.5:0)},cf=n=>{const t=Fi[n],e=jo[t.door];return{kind:"door",type:t.door,label:t.doorLabel,widthIn:Us(e.w*Oo),heightIn:Us(e.h*Oo),fromLeftIn:0,hinges:"R"}},Ba=(n,t)=>{const e=Fi[n],i=jo[e.win];return{kind:"window",type:e.win,label:e.winLabel+(t?", opening":""),widthIn:Us(i.w*Oo),heightIn:Us(i.h*Oo),fromLeftIn:0,opening:t,hinges:"R"}},Jp={4:44,5:56,6:68,7:80,8:91,9:103,10:116,11:127,12:139,13:151,14:163,15:175},Qp={3:35,4:47,5:59,6:70,7:82,8:94,9:106,10:118},Mh=n=>Jp[n]??Math.round((n*12-5)*10)/10,wh=n=>Qp[n]??Math.round((n*12-2)*10)/10;function hf(n){const t=Fi[n.model],e=n.roof?n.roof==="pent":!!t.pent,i=Mh(n.lengthFt),s=wh(n.widthFt),o=e?i:s,r=e?s:i,a=cf(n.model);a.fromLeftIn=Us((o-a.widthIn)/2);const l=[],c=jo[t.win].w*Oo;for(let u=0;u<t.perSide;u++)for(const f of[-1,1]){const g=Ba(n.model,t.frontOpens),_=t.group?a.fromLeftIn-(u+1)*(c+Vi):Vi+u*(c+Vi);_<Vi-.01||_+c+Vi>a.fromLeftIn+.01||(g.fromLeftIn=Us(f<0?_:o-_-c),l.push(g))}const h=[...l,a].sort((u,f)=>u.fromLeftIn-f.fromLeftIn),d=u=>{if(!t.sides||r<c+2*Vi)return[];const f=Ba(n.model,t.sideOpens);return f.fromLeftIn=Us(t.sideMid?(r-c)/2:u==="left"?r-Vi-c:Vi),[f]};return{roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880,ridgeMm:2184,summer:{model:n.model,...n.verandahFt?{verandahFt:n.verandahFt}:{}},walls:{front:{frameLengthIn:o,openings:h},back:{frameLengthIn:o,openings:[]},left:{frameLengthIn:r,openings:d("left")},right:{frameLengthIn:r,openings:d("right")}}}}const ui=1/25.4,vn={1:507*ui,2:980*ui,3:1450*ui,4:1922*ui},tm={1:63,2:74,3:84,4:105},Pi={shiplapWindow:27,opening:32,door:42,doubleDoor:69,superDutyDoor:126,superDutyDoubleDoor:252},Dt=1.5,hd=3,rn=n=>Math.round(n*100)/100,Br=n=>/heavy|super/i.test(n.cladding??""),qn=n=>n.kind==="window"&&(n.panes!==void 0||/joinery/.test(n.type??""));function Yn(n){return JSON.parse(JSON.stringify(n))}function em(n){return Be(n)?["front","back"]:["left","right"]}function nl(n){if(un(n))return 0;const[t,e]=Be(n)?[n.walls.front.frameLengthIn,n.walls.left.frameLengthIn]:[n.walls.left.frameLengthIn,n.walls.front.frameLengthIn],i=!!Ws(n,Be(n)?"front":"left"),s=lf(Math.round((t+5)/12*4)/4,Math.round((e+2)/12*4)/4,i);return i?s*2:s}function il(n,t){const e=nl(n);if(!em(n).includes(t)||!e)return[];const i=n.walls[t].frameLengthIn,s=Ws(n,t),o=e/2;return(s?s.flatMap(([a,l])=>Array.from({length:o},(c,h)=>a+(l-a)*(h+1)/(o+1))):Array.from({length:e},(a,l)=>i*(l+1)/(e+1))).map(a=>[a-hd/2,a+hd/2])}function nm(n){return n.map((t,e)=>({o:t,i:e})).sort((t,e)=>t.o.fromLeftIn-e.o.fromLeftIn)}function Ws(n,t){return _h(n)?null:rf(n,t)}function df(n,t,e){const i=Ws(n,t);return i?e.fromLeftIn+e.widthIn/2<(i[0][1]+i[1][0])/2?i[0]:i[1]:[0,n.walls[t].frameLengthIn]}function ko(n,t,e){const[i,s]=df(n,t,e);return s-i<88?3:4}function sl(n,t,e){const i=n.walls[t],s=i.openings[e],[o,r]=df(n,t,s);let a=o+Dt,l=r-Dt;for(const[c,h]of i.openings.entries())c!==e&&(h.fromLeftIn+h.widthIn<=s.fromLeftIn+.01?a=Math.max(a,h.fromLeftIn+h.widthIn+Dt):h.fromLeftIn>=s.fromLeftIn+s.widthIn-.01&&(l=Math.min(l,h.fromLeftIn-Dt)));return[a,l]}const Oe=n=>({ok:!1,why:n}),Ke={ok:!0};function yh(n,t,e,i){const s=n.walls[t].openings[e],[o,r]=sl(n,t,e),a=Math.min(Math.max(s.fromLeftIn+i,o),r-s.widthIn);return Math.abs(a-s.fromLeftIn)<.01?Oe(i<0?"It can't go further left.":"It can't go further right."):(s.fromLeftIn=rn(a),Ke)}function Sh(n,t,e,i){const s=n.walls[t].openings[e];if(!qn(s))return Oe("Only heavy duty windows have panes.");if(!vn[i])return Oe("A window has 1 to 4 panes.");if(i>ko(n,t,s))return Oe(`This part of the wall takes a window of up to ${ko(n,t,s)} panes.`);const o=vn[i],[r,a]=sl(n,t,e);if(a-r<o-.01)return Oe(`A ${i}-pane window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=s.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(s,{fromLeftIn:rn(l),widthIn:rn(o),panes:i,type:`joinery_window_${i}_pane`,label:`${i}-pane window`}),Ke}function uf(n,t,e){var s;const i=n.walls[t].openings[e];if(i.kind!=="window")return Oe("Only windows open.");if(n.summer)return i.opening=!i.opening,i.label=Fi[n.summer.model].winLabel+(i.opening?", opening":""),Ke;if(vh(i))return i.casement||i.topHung?Oe("This window always opens."):(i.opening=!i.opening,i.opening?((s=n.studio)==null?void 0:s.model)!=="Foxton"&&(i.transomIn=rn(1300*ui)):delete i.transomIn,i.label=i.opening?"UPVC window":"UPVC window, fixed",Ke);if(/^w_pot/.test(i.type??""))return i.opening=!i.opening,i.type=i.opening?"w_pot_o":"w_pot_f",Ke;if(!qn(i)){const o=vn[1],[r,a]=sl(n,t,e);if(a-r<o-.01)return Oe(`An opening window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=i.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(i,{fromLeftIn:rn(l),widthIn:rn(o),panes:1,type:"joinery_window_1_pane",label:"1-pane window",opening:!0}),Ke}return i.opening=!i.opening,Ke}const im=["Match cladding","Anthracite","White","Black"];function sm(n,t){return n.studio?(n.studio.fascia=t,Ke):Oe("Shed fascias are made from the cladding.")}const om=["Anthracite","White","Black"];function rm(n,t){return n.studio?(n.studio.upvc=t,Ke):Oe("Only garden rooms have UPVC doors and windows.")}function am(n,t,e){const i=n.walls[t].openings[e];return i.kind==="window"?Oe("Our windows are hung from the top."):(i.hinges=i.hinges==="L"?"R":"L",Ke)}function ff(n,t,e){const i=de.reduce((s,o)=>s+n.walls[o].openings.filter(r=>r.kind==="door").length,0);return n.walls[t].openings[e].kind==="door"&&i===1?Oe("A building needs at least one door."):(n.walls[t].openings.splice(e,1),Ke)}function dd(n,t,e,i){const s=n.walls[t],o=nm(s.openings).map(({o:l})=>[l.fromLeftIn-Dt,l.fromLeftIn+l.widthIn+Dt]);if(i&&nl(n)===1)for(const l of il(n,t))o.push([l[0]-Dt,l[1]+Dt]);const r=Ws(n,t);r&&o.push([r[0][1]-Dt,r[1][0]+Dt]),o.sort((l,c)=>l[0]-c[0]);let a=Dt;for(const[l,c]of o){if(a+e<=l+.01)return rn(a);a=Math.max(a,c)}return a+e<=s.frameLengthIn-Dt+.01?rn(a):null}const lm=[0,2,3,4],pf=n=>{var t,e,i;return((t=n.summer)==null?void 0:t.model)==="Kelmarsh"||((e=n.summer)==null?void 0:e.model)==="Welford"||((i=n.summer)==null?void 0:i.model)==="Elkington"};function cm(n,t){return!n.summer||!pf(n)?Oe("This building doesn't come with a verandah."):(t?n.summer.verandahFt=t:delete n.summer.verandahFt,Ke)}const ba=18.8,mf=n=>({kind:"window",type:n?"w_pot_o":"w_pot_f",label:"Potting window",widthIn:ba,heightIn:41.3,fromLeftIn:0,opening:n,hinges:"R"});function bh(n){if(n.summer){const o=n.summer.model,r=Fi[o];return[{key:r.door,kind:"door",label:r.doorLabel,make:()=>cf(o)},{key:`${r.win}_f`,kind:"window",label:`${r.winLabel}, fixed`,make:()=>Ba(o,!1)},{key:`${r.win}_o`,kind:"window",label:`${r.winLabel}, opening`,make:()=>Ba(o,!0)}]}if(un(n)){const o=rn(1930*ui),r=(l,c,h)=>()=>({kind:"window",type:"upvc_window",label:`UPVC window${c?"":", fixed"}`,widthIn:rn(l*ui),heightIn:o,fromLeftIn:0,opening:c,hinges:"R",...h?{transomIn:rn(h*ui)}:{}}),a=n.studio.model==="Foxton";return[{key:"upvc_dbl",kind:"door",label:"UPVC double doors (1500mm)",make:()=>({kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:rn(1500*ui),heightIn:o,fromLeftIn:0,hinges:"R"})},{key:"sd_dbl",kind:"door",label:"Super Duty double doors",make:()=>({kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:rn(1500*ui),heightIn:o,fromLeftIn:0,hinges:"R"})},...a?[{key:"upvc_win",kind:"window",label:"UPVC window, top opening (600mm)",make:r(600,!0)}]:[{key:"upvc_fix10",kind:"window",label:"UPVC window, fixed (1000mm)",make:r(1e3,!1)},{key:"upvc_top10",kind:"window",label:"UPVC window, top opening (1000mm)",make:r(1e3,!0,1300)}]]}const t=Br(n),e=(o,r,a)=>()=>({kind:"door",type:o,label:r,widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"}),i=(o,r)=>()=>({kind:"window",type:`joinery_window_${o}_pane`,label:`${o}-pane window`,widthIn:rn(vn[o]),heightIn:25.98,fromLeftIn:0,panes:o,opening:r,hinges:"R"}),s=/super|22mm/i.test(n.cladding??"")?[{key:"d_sd_dbl",kind:"door",label:"Super Duty double doors (60in)",make:e("d_sd_dbl","Super Duty Double Door",60.5)},{key:"d_sd",kind:"door",label:"Super Duty single door (30in)",make:e("d_sd","Super Duty Door",30)}]:[{key:"d_std",kind:"door",label:"Single door",make:e("d_std","Standard Shed Door",25.98)},{key:"d_std30",kind:"door",label:"Wide single door (30in)",make:e("d_std30","Standard Shed Door (30in)",30)},{key:"d_std_dbl",kind:"door",label:"Double doors",make:e("d_std_dbl","Double Shed Door",53.5)}];if(n.potting)for(const o of[!1,!0])s.push({key:o?"w_pot_o":"w_pot_f",kind:"window",label:`Potting window, ${o?"opening":"fixed"}`,make:()=>mf(o)});else if(t)for(const o of[1,2,3,4])s.push({key:`w${o}`,kind:"window",label:`${o}-pane window`,make:i(o,!1)});else s.push({key:"w_std",kind:"window",label:"Window",make:()=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:0,opening:!1,hinges:"R"})}),s.push({key:"w_open",kind:"window",label:"Opening window",make:i(1,!0)});return s}function gf(n,t,e){const i=bh(n).find(o=>o.key===e);if(!i)return Oe("That item isn't available on this building.");const s=i.make();if(s.kind==="window"&&qn(s)&&(s.panes??1)>1){const o=dd(n,t,s.widthIn,!1);if(o===null)return Oe(`There's no room for a ${s.panes}-pane window on this wall.`);if(s.fromLeftIn=o,s.panes>ko(n,t,s))return Oe(`This part of the wall takes a window of up to ${ko(n,t,s)} panes.`)}else{const o=dd(n,t,s.widthIn,s.kind==="window"&&!qn(s)&&!n.summer);if(o===null)return Oe(`There's no room for ${s.kind==="door"?"a door":"another window"} on this wall.`);s.fromLeftIn=o}if(s.kind==="door"&&!n.summer){const o=n.walls[t].frameLengthIn,r=rn(o-Dt-s.widthIn),a=n.walls[t].openings.some(h=>h.fromLeftIn<r+s.widthIn+Dt&&h.fromLeftIn+h.widthIn+Dt>r),l=Ws(n,t),c=l&&r<l[0][1]&&r+s.widthIn>l[1][0];!a&&!c&&(s.fromLeftIn=r)}return s.added=!0,n.walls[t].openings.push(s),Ke}const Oi=(n,t)=>n.walls[t].openings.filter(e=>e.kind==="window").sort((e,i)=>e.fromLeftIn-i.fromLeftIn);function Eh(n,t,e){const i=n.walls[t],s=i.frameLengthIn,o=Oi(n,t),r=Ws(n,t),a=Dt/2;if(!o.length)return Oe("There are no windows on this wall.");const l=i.openings.filter(g=>g.kind!=="window").map(g=>[g.fromLeftIn-Dt,g.fromLeftIn+g.widthIn+Dt]);if(!n.summer&&nl(n)===1&&!o.every(qn))for(const[g,_]of il(n,t))l.push([g-a,_+a]);r&&l.push([r[0][1]-Dt,r[1][0]+Dt]),l.sort((g,_)=>g[0]-_[0]);const c=[];let h=Dt;for(const[g,_]of l)g-h>1&&c.push([h,g]),h=Math.max(h,_);s-Dt-h>1&&c.push([h,s-Dt]);const d=g=>g.reduce((_,m)=>_+m.widthIn,0)+(g.length-1)*Dt,u=(g,_,m)=>{const p=[],y=m?[...g].reverse():g,w=m?[..._].reverse():_;let x=0;for(const[R,E]of w){let A=m?E:R;for(;x<y.length&&(m?A-y[x].widthIn>=R-.01:A+y[x].widthIn<=E+.01);)p.push(m?A-y[x].widthIn:A),A+=(m?-1:1)*(y[x].widthIn+Dt),x++}return x<y.length?null:m?p.reverse():p};let f=null;if(e!=="middle")f=u(o,c,e==="right");else{const g=s/2,_=d(o),m=c.find(([y,w])=>y<=g-_/2+.01&&w>=g+_/2-.01),p=l.find(([y,w])=>y<g&&w>g);if(m)f=u(o,[[g-_/2,g+_/2]],!1);else if(p){const y=c.filter(x=>x[1]<=p[0]+.01),w=c.filter(x=>x[0]>=p[1]-.01);for(const x of[Math.ceil(o.length/2),Math.floor(o.length/2),...o.map((R,E)=>E),o.length]){const R=x?u(o.slice(0,x),y,!0):[],E=x<o.length?u(o.slice(x),w,!1):[];if(R&&E){f=[...R,...E];break}}}if(!f){const y=c.filter(([w,x])=>x-w>=_-.01).map(([w,x])=>Math.min(Math.max(g-_/2,w),x-_)).sort((w,x)=>Math.abs(w+_/2-g)-Math.abs(x+_/2-g));f=y.length?u(o,[[y[0],y[0]+_+.01]],!1):u(o,c,!1)}}return f?(o.every((g,_)=>Math.abs(g.fromLeftIn-f[_])<.02)||o.forEach((g,_)=>{g.fromLeftIn=rn(f[_])}),Ke):Oe("They won't all fit there. Take one off first.")}const hm=n=>de.reduce((t,e)=>t+Oi(n,e).reduce((i,s)=>i+(qn(s)?s.panes??1:1),0),0),dm=n=>de.reduce((t,e)=>t+Oi(n,e).filter(i=>i.opening).length,0),Th=n=>[...de].sort((t,e)=>Oi(n,e).length-Oi(n,t).length);function um(n){const t=Th(n);if(Br(n)&&!n.summer&&!n.potting){for(const i of t)for(const s of Oi(n,i))if(Sh(n,i,n.walls[i].openings.indexOf(s),(s.panes??1)+1).ok)return Ke}const e=bh(n).find(i=>i.kind==="window").key;for(const i of t)if(gf(n,i,e).ok)return Ke;return Oe("There's no room left for another window.")}function fm(n){const t=Th(n)[0],e=Oi(n,t).pop();if(!e)return Oe("There are no windows to take off.");const i=n.walls[t].openings.indexOf(e);return qn(e)&&Br(n)&&(e.panes??1)>1?Sh(n,t,i,(e.panes??1)-1):ff(n,t,i)}function _f(n,t,e,i){const s=n.walls[t].openings[e];if(!!s.opening===i)return Ke;if(i||Br(n)||n.summer||n.studio||!qn(s))return uf(n,t,e);const o=s.fromLeftIn+s.widthIn/2;return delete s.panes,Object.assign(s,{type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:rn(o-8.76),opening:!1}),Ke}function pm(n,t){let e=t>0?"They all open already.":"None of them open.";for(const i of Th(n))for(const s of t>0?Oi(n,i):Oi(n,i).reverse()){if(!!s.opening==t>0)continue;const o=_f(n,i,n.walls[i].openings.indexOf(s),t>0);if(o.ok)return o;e=o.why}return Oe(e)}function mm(n,t){for(const e of de){const i=n.walls[e].openings.findIndex(d=>d.kind==="door");if(i<0)continue;const s=n.walls[e].openings[i],o=n.walls[e].frameLengthIn,[r,a]=sl(n,e,i),l=s.fromLeftIn+s.widthIn/2;if(a-r<t.widthIn-.01)return Oe(`That door needs ${Math.round(t.widthIn)}in and there's only ${Math.floor(a-r)}in here. Move or take off a window first.`);const c=o-s.fromLeftIn-s.widthIn<3,h=c?o-Dt-t.widthIn:s.fromLeftIn<3?Dt:l-t.widthIn/2;return Object.assign(s,t,{fromLeftIn:rn(Math.min(Math.max(h,r),a-t.widthIn))}),Ke}return Oe("There's no door to change.")}function Ah(n){const t=[];for(const e of de){const i=Ws(n,e);for(const s of n.walls[e].openings)i&&s.fromLeftIn<i[0][1]&&s.fromLeftIn+s.widthIn>i[1][0]&&t.push(`${e}: the ${s.label??s.kind} crosses the join in the middle of the wall.`),qn(s)&&(s.panes??1)>ko(n,e,s)&&t.push(`${e}: a ${s.panes}-pane window is too wide for this part of the wall; ${ko(n,e,s)} panes is the most.`)}if(!n.summer)for(const e of de)for(const i of n.walls[e].openings)i.kind==="window"&&!qn(i)&&nl(n)===1&&il(n,e).some(s=>i.fromLeftIn<s[1]&&i.fromLeftIn+i.widthIn>s[0])&&t.push(`${e}: ${i.label??"window"} sits where the truss goes. Move it to one side.`);return t}function ud(n){return un(n)?"Garden room changes are priced by the office once you've saved them.":_h(n)?"Summer house changes are priced by the office once you've saved them.":null}function gm(n){const t=n.type??"";return/sd_dbl/.test(t)?Pi.superDutyDoubleDoor:/sd/.test(t)?Pi.superDutyDoor:/dbl/.test(t)?Pi.doubleDoor:/std30|stable/.test(t)?Pi.door+35:Pi.door}function _m(n){return qn(n)?tm[n.panes??1]+(n.opening?Pi.opening:0):Pi.shiplapWindow+(n.opening?Pi.opening:0)}const Ea=n=>n.kind==="door"?gm(n):_m(n),nr={summerWindow:79,summerSingle:242,summerDouble:305,potting:90,pottingOpen:120};function vf(n,t,e=!0){return n.summer?t.kind==="door"?t.widthIn<36?nr.summerSingle:nr.summerDouble:nr.summerWindow+(t.opening&&e?Pi.opening:0):/^w_pot/.test(t.type??"")?t.opening?nr.pottingOpen:nr.potting:Ea(t)}function vm(n,t,e){const i=u=>de.flatMap(f=>u.walls[f].openings),s=i(n),o=i(t),r=u=>s.find(f=>f.id===u.id),a=u=>vf(t,u,e),l=s.filter(u=>!o.some(f=>f.id===u.id)).sort((u,f)=>a(f)-a(u)),c=[],h=(u,f)=>{if(f<=0)return;const g=c.find(_=>_.label===u&&_.price/_.n===f);g?(g.n++,g.price+=f):c.push({label:u,price:f,n:1})},d=u=>`${u.label??u.kind}${u.opening&&!/opening/i.test(u.label??"")?", opening":""}`;for(const u of[...o].sort((f,g)=>a(g)-a(f))){let f=r(u);if(!f){const g=l.findIndex(_=>_.kind===u.kind);g>=0&&(f=l.splice(g,1)[0])}h(f?`${d(u)} instead of ${d(f).toLowerCase()}`:`Extra ${d(u).toLowerCase()}`,a(u)-(f?a(f):0))}return c.map(u=>({label:u.n>1?`${u.label}, ${u.n} of them`:u.label,price:u.price}))}function Rh(n,t,e){var o,r;const i=[];let s=0;if(e){const a=vm(n,t,e.openers);return{total:a.reduce((l,c)=>l+c.price,0),lines:i,priced:a}}if(un(t)||_h(t)){const a=((o=t.summer)==null?void 0:o.verandahFt)??0;a!==(((r=n.summer)==null?void 0:r.verandahFt)??0)&&i.push(a?`${a}ft verandah, priced by the office`:"No verandah"),Ro(t)!==Ro(n)&&i.push(`Fascias: ${Ro(t).toLowerCase()}`),Co(t)!==Co(n)&&i.push(`UPVC: ${Co(t).toLowerCase()} outside`);for(const l of de){const c=n.walls[l].openings;for(const h of t.walls[l].openings)c.some(d=>d.id===h.id)||i.push(`${l}: added ${h.label??h.kind}, priced by the office`);if(t.summer)for(const h of t.walls[l].openings){const d=c.find(u=>u.id===h.id);d&&!!h.opening!=!!d.opening&&h.opening&&i.push(`${l}: window made to open, priced by the office`)}}return{total:0,lines:i}}for(const a of de){const l=n.walls[a].openings;for(const c of t.walls[a].openings){const h=c.id,d=h!==void 0?l.find(f=>f.id===h):void 0,u=d?Math.max(0,Ea(c)-Ea(d)):Ea(c);u>0&&(s+=u,i.push(`${a}: ${d?"changed":"added"} ${c.label??c.kind}, £${u}`))}}return{total:s,lines:i}}function xf(n){let t=0;for(const e of de)for(const i of n.walls[e].openings)i.id??(i.id=`o${t++}`);return n}function Mf(n){const t=Yn(n);for(const e of de)for(const i of t.walls[e].openings)delete i.id,delete i.added;return t}const fd=(n,t=1)=>t<=0?[]:Array.from({length:t},(e,i)=>-n/2+n*(i+1)/(t+1)),Ue=1.5;function xm(n,t){const e=JSON.parse(JSON.stringify(n)),i=[],{isPent:s}=t;if(s&&e.walls.front)for(const o of e.walls.front.openings.filter(r=>r.kind==="door")){const r=e.walls.front.frameLengthIn,a=r-o.fromLeftIn-o.widthIn;a>2&&a<12&&(o.fromLeftIn=r-Ue-o.widthIn,i.push("front: door moved hard right"))}if(s&&Math.floor(t.lengthFeet)===6&&e.walls.front){const o=e.walls.front,r=o.openings.filter(a=>a.kind==="window");r.length>1&&(o.openings=o.openings.filter(a=>a.kind!=="window"||a===r[0]),i.push("front: 6ft pent front, one window"))}for(const[o,r]of Object.entries(e.walls)){const a=r.frameLengthIn,l=r.openings;if(a>142||!l.length)continue;const c=l.find(g=>g.kind==="door");if(c){const _=(s?["front","back"]:["left","right"]).includes(o)&&Number(t.truss)===1?fd(a,Number(t.truss)).map(w=>[w+a/2-Ue,w+a/2+Ue]):[],m=l.filter(w=>w.kind==="window"&&w.fromLeftIn<c.fromLeftIn).sort((w,x)=>w.fromLeftIn-x.fromLeftIn);let p=Ue,y=!1;for(const w of m){for(const[x,R]of _)p-Ue/2<R-.05&&p+w.widthIn+Ue/2>x+.05&&(p=R+Ue/2);Math.abs(w.fromLeftIn-p)>.05&&(y=!0),w.fromLeftIn=p,p+=w.widthIn+Ue}y&&i.push(`${o}: windows hard left`);continue}const h=[...l].sort((g,_)=>g.fromLeftIn-_.fromLeftIn);if(!h.every((g,_)=>!_||g.fromLeftIn-(h[_-1].fromLeftIn+h[_-1].widthIn)<=3.1))continue;const d=h[0].fromLeftIn,u=h[h.length-1].fromLeftIn+h[h.length-1].widthIn-d,f=[Ue,(a-u)/2,a-Ue-u].sort((g,_)=>Math.abs(g-d)-Math.abs(_-d))[0];if(Math.abs(f-d)>.05){for(const g of h)g.fromLeftIn+=f-d;i.push(`${o}: windows ${f===Ue?"hard left":Math.abs(f-(a-Ue-u))<.01?"hard right":"centred"}`)}}if(Number(t.truss)===1)for(const o of s?["front","back"]:["left","right"]){const r=e.walls[o];if(!r)continue;const a=r.frameLengthIn;if(a>142)continue;const l=fd(a,Number(t.truss)).flatMap(d=>[d+a/2-Ue,d+a/2+Ue]),c=[...r.openings].sort((d,u)=>d.fromLeftIn-u.fromLeftIn),h=[];for(const d of c){const u=h[h.length-1],f=u==null?void 0:u[u.length-1];d.kind==="window"&&(f==null?void 0:f.kind)==="window"&&d.fromLeftIn-(f.fromLeftIn+f.widthIn)<=3.1?u.push(d):h.push([d])}for(const d of h){if(d[0].kind!=="window")continue;const u=d[0].fromLeftIn,f=d[d.length-1].fromLeftIn+d[d.length-1].widthIn;if(!l.some(p=>p>u-Ue/2-4&&p<f+Ue/2+4&&Math.abs(p-(u-Ue/2))>.05&&Math.abs(p-(f+Ue/2))>.05))continue;const _=l.flatMap(p=>[p-Ue/2-f,p+Ue/2-u]).filter(p=>{const y=u+p,w=f+p;return y>=Ue&&w<=a-Ue&&!l.some(x=>x>y&&x<w)&&!c.some(x=>!d.includes(x)&&x.fromLeftIn<w+Ue&&x.fromLeftIn+x.widthIn>y-Ue)});if(!_.length){i.push(`${o}: windows clash with the truss and cannot move clear, check`);continue}const m=_.sort((p,y)=>Math.abs(p)-Math.abs(y))[0];for(const p of d)p.fromLeftIn+=m;i.push(`${o}: windows moved ${Math.abs(m).toFixed(1)}in so the truss upright is their side`)}}return{record:e,notes:i}}const pd=[[4,3,44,35,1],[4,4,44,47,1],[5,5,56,59,2],[6,4,68,47,2],[7,5,80,59,3],[6,6,68,70,2],[8,5,91,59,4],[8,6,91,70,4],[7,7,80,82,3],[9,7,103,82,4],[10,6,116,70,4],[8,8,91,94,4],[10,8,116,94,4],[12,8,139,94,6],[12,5,139,59,4],[14,8,163,94,6],[7,9,80,106,3],[12,6,139,70,6],[10,10,116,118,4],[12,10,139,118,6]].map(([n,t,e,i,s])=>({lengthFeet:n,widthFeet:t,lengthIn:e,widthIn:i,windows:s})),Sn=17.52,Mm=25.98,bn=n=>Math.round(n*100)/100;function md(n){const t=/^\s*(\d+(?:\.\d+)?)\s*mm/i.exec(n),e=/^\s*(\d+(?:\.\d+)?)\s*m(?![a-z])/i.exec(n);if(t)return Math.round(Number(t[1])/304.8*100)/100;if(e)return Math.round(Number(e[1])/.3048*100)/100;const i=/^\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|'(?!'))?\s*,?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|\u2033|$))?/i.exec(n);return i?Number(i[1])+(i[2]?Number(i[2])/12:0):null}const wm={3:1,4:1,5:2,6:2,7:3,8:4,9:4,10:4,11:4,12:6,13:6};function wf(n){const t=Math.floor(n+.01);return t>=14?2*wf(Math.min(13,Math.floor(t/2))):wm[Math.max(3,t)]??1}const gd=40;function sc(n){var o;const[t,e]=(n||"").replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').split(/\s*[x\u00d7]\s*/i);if(!t||!e)return null;const i=md(t),s=md(e);return!i||!s||i<2||s<2||i>gd||s>gd?null:pd.find(r=>r.lengthFeet===i&&r.widthFeet===s)??{lengthFeet:i,widthFeet:s,lengthIn:Mh(i),widthIn:wh(s),windows:((o=pd.find(r=>r.lengthFeet===i))==null?void 0:o.windows)??wf(i)}}function ym(n,t,e,i,s,o,r=!1){const a=(n-3)/2,l=t/2,c=[],h=(g,_)=>({kind:"window",type:`joinery_window_${g}_pane`,label:`${g}-pane window`,widthIn:bn(vn[g]),heightIn:25.98,fromLeftIn:bn(_),panes:g,opening:!1,hinges:"R"}),d=g=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Sn,heightIn:23.5,fromLeftIn:bn(g),opening:!1,hinges:"R"}),u=g=>g*Sn+(g-1)*Dt,f=g=>Math.max(0,Math.floor((g+Dt)/(Sn+Dt)));return[0,n-a].forEach((g,_)=>{const m=g+a/2,p=o&&_===1,y=p?g+a-Dt-o.widthIn-Dt:g+a-Dt,w=g+Dt;if(i){const R=Math.floor(l+.01);let E=r?[p?1:3]:p?R<=4?[]:R<=6?[1]:R===7?[2]:R<=9?[3]:R<=11?[4]:[3,1]:R<=4?[1]:R<=6?[2]:R===7?[3]:R<=11?[4]:[3,3];const A=M=>M.reduce((v,T)=>v+vn[T],0)+(M.length-1)*Dt;for(;E.length&&A(E)>y-w+.01;)E=E[0]>1?[E[0]-1,...E.slice(1)]:E.slice(1);if(!E.length)return;if(E.length===2&&!p){const M=vn[E[0]];c.push(h(E[0],m-2.25-M),h(E[1],m+2.25));return}let I=o?w:r?_?w:y-A(E):m-A(E)/2;for(const M of E)c.push(h(M,I)),I+=vn[M]+Dt;return}const x=Math.min(o?Math.ceil(e/2):Math.round(e/2),f(y-w));if(x)if(o){let R=w,E=x;const A=m-1.5,I=m+1.5;for(;E&&R+Sn<=y+.01;){if(s&&R+Sn+Dt/2>A+.05&&R<I){R=I+Dt/2;continue}c.push(d(R)),R+=Sn+Dt,E--}}else if(s&&x%2===0)for(let R=0;R<x/2;R++)c.push(d(m-2.25-u(x/2)+R*(Sn+Dt)),d(m+2.25+R*(Sn+Dt)));else for(let R=0;R<x;R++)c.push(d((s?m-u(x)/2:_?g+.75:g+a-.75-u(x))+R*(Sn+Dt)))}),c.sort((g,_)=>g.fromLeftIn-_.fromLeftIn)}function Sm(n,t,e,i){const s=t>142?[[e,(t-3)/2],[t-(t-3)/2,i]]:[[e,i]],o=[];let r=n;return s.forEach(([a,l],c)=>{const h=l-a<88-2*Dt?3:4;let d=Math.min(h,c===s.length-1?r:Math.ceil(r/(s.length-c)));for(;d>0&&vn[d]>l-a-2*Dt;)d--;if(d<1)return;r-=d;const u=vn[d];o.push({kind:"window",type:`joinery_window_${d}_pane`,label:`${d}-pane window`,widthIn:bn(u),heightIn:25.98,fromLeftIn:bn(a+(l-a-u)/2),panes:d,opening:!1,hinges:"R"})}),o}function Ch(n){var y,w,x;let t=sc(n.size);if(!t)return null;const e=/pent/i.test(n.roof);!e&&t.widthFeet>14&&t.widthFeet>t.lengthFeet&&(t=sc(`${t.widthFeet} x ${t.lengthFeet}`));const i=/heavy|super|loglap/i.test(n.cladding);t.lengthFeet*t.widthFeet>59;const s=t.lengthIn,o=t.widthIn,r={front:{frameLengthIn:e?s:o,openings:[]},back:{frameLengthIn:e?s:o,openings:[]},left:{frameLengthIn:e?o:s,openings:[]},right:{frameLengthIn:e?o:s,openings:[]}},a=((y=n.door)==null?void 0:y.widthIn)??Mm,l={kind:"door",type:((w=n.door)==null?void 0:w.type)??"d_std",label:((x=n.door)==null?void 0:x.label)??"Standard Shed Door",widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"};t.lengthFeet*t.widthFeet,Math.max(t.lengthFeet,t.widthFeet),Math.min(t.lengthFeet,t.widthFeet);const c=/super|22mm/i.test(n.cladding)&&t.lengthFeet>10&&s<=142,h=s>142||c,d=lf(t.lengthFeet,t.widthFeet,h),u=h?d*2:d,f=R=>{if(R<=142)return u!==1?[]:[[R/2-1.5,R/2+1.5]];const E=(R-3)/2;return[[E-.75,R-E+.75]].sort((I,M)=>I[0]-M[0])},g=(R,E)=>Array.from({length:R},(A,I)=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Sn,heightIn:23.5,fromLeftIn:bn(E+I*(Sn+Dt)),opening:!1,hinges:"R"})),_=(R,E)=>Math.max(0,Math.floor((E-R+Dt)/(Sn+Dt)));if(h){l.fromLeftIn=bn(e?s-Dt-a:(o-a)/2);const R=ym(s,t.lengthFeet,t.windows,i,d,e?l:null,c);e?r.front.openings=[...R,l]:(r.front.openings=[l],r.right.openings=R)}else if(e){l.fromLeftIn=bn(s-Dt-a);const R=l.fromLeftIn-Dt;let E=t.lengthFeet===6?1:t.lengthFeet===12&&!i?u>=2?4:5:t.lengthFeet===10&&!i?3:t.windows,A=[];if(i){const I=Math.floor(t.lengthFeet+.01),M=I<=4?[]:I<=6?[1]:I===7?[2]:I<=9?[3]:I<=11?[4]:[3,1],v=(U,N)=>({kind:"window",type:`joinery_window_${U}_pane`,label:`${U}-pane window`,widthIn:bn(vn[U]),heightIn:25.98,fromLeftIn:bn(N),panes:U,opening:!1,hinges:"R"}),T=(U,N)=>{for(;U>0&&vn[U]>N+.01;)U--;return U};if(u===1&&M.length){const U=s/2,N=T(M[0],Math.min(U-2.25,R)-Dt),k=M[0]-N>1||M.length>1?T(1,R-(U+2.25)):0;N&&A.push(v(N,Dt)),k&&A.push(v(1,U+2.25))}else{let U=Dt;for(const N of M){const k=T(N,R-U);k&&(A.push(v(k,U)),U+=vn[k]+Dt)}}r.front.openings=[...A,l]}else{const I=f(s);let M=Dt;for(const[v,T]of[...I,[R+Dt,R+Dt]]){const U=Math.min(E,_(M,v-Dt/2));if(A.push(...g(U,M)),E-=U,M=T+Dt/2,!E)break}}for(const I of A)I.kind==="window"&&!i&&(I.fromLeftIn=bn(I.fromLeftIn));r.front.openings=[...A,l]}else if(l.fromLeftIn=bn((o-a)/2),r.front.openings=[l],i&&t.lengthFeet===12&&s<=142){const R=vn[3],E=s/2,A=E-1.5,I=E+1.5,M=v=>({kind:"window",type:"joinery_window_3_pane",label:"3-pane window",widthIn:bn(R),heightIn:25.98,fromLeftIn:bn(v),panes:3,opening:!1,hinges:"R"});r.right.openings=[M(A-.75-R),M(I+.75)]}else if(i)r.right.openings=Sm(t.windows,s,Dt,s-Dt);else{const R=f(s);if(R.length){const E=[0,...R.flatMap(([T,U])=>[T,U]),s],A=[];for(let T=0;T<E.length;T+=2)A.push([E[T]+(T?.75:Dt),E[T+1]-(T+1<E.length-1?.75:Dt)]);let I=t.windows;const M=A.map(()=>0);for(;I>0;){let T=-1;if(A.forEach(([U,N],k)=>{M[k]<_(U,N)&&(T<0||M[k]<M[T])&&(T=k)}),T<0)break;M[T]++,I--}const v=[];A.forEach(([T,U],N)=>{const k=M[N];if(!k)return;const L=k*Sn+(k-1)*Dt,B=N===0?U-L:T;v.push(...g(k,B))}),r.right.openings=v}else{const E=Math.min(t.windows,_(Dt,s-Dt)),A=E*Sn+(E-1)*Dt;r.right.openings=g(E,(s-A)/2)}}const m=/weather|feather|sawn/i.test(n.cladding)&&t.widthFeet<10?-204:/super|22mm/i.test(n.cladding)?101:0,p={roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880+m,ridgeMm:2184+m,walls:r};return h||e&&i?p:xm(p,{isPent:e,lengthFeet:t.lengthFeet,truss:u}).record}const bm="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/customer-order",_d="sb_publishable_vccWIAc5BR2Mj79krrqFYQ_ydAMi5-y",vd="https://crm.insheds.uk",oc="01858 575618";function Em(n){const t=/(?:^#|&)order=([0-9a-f]{64})(?:&|$)/.exec(n);return t?t[1]:null}async function Zs(n){const t=await fetch(bm,{method:"POST",headers:{"Content-Type":"application/json",apikey:_d,Authorization:`Bearer ${_d}`},body:JSON.stringify(n)});let e=null;try{e=await t.json()}catch{}if(!t.ok)throw new Error((e==null?void 0:e.message)||`Something went wrong. Please call us on ${oc}.`);return e}const Hn=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Js=n=>`£${(Math.round(n*100)/100).toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})}`,Tm=n=>n?new Date(n+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):"",Am={view:"Have a look at your building and add any extras. Nothing to pay now: we'll email you a week before we build it to confirm and pay the balance.",confirm:"Please check your building and confirm it. Once confirmed, you can pay the balance.",pay:"Thanks for confirming. You can now pay the balance.",locked:"Your order is confirmed and paid. To change anything, please call us."};async function Rm(n,t,e){let i=null,s=!1,o="",r=!1;const a=c=>{if(r=!1,!c&&(i!=null&&i.standard)){const h=Ch(i.standard);if(h){e.show(h,!1);return}}e.show(c,!!(i!=null&&i.canEditDesign)&&!!c)};e.onChange(()=>{i!=null&&i.canEditDesign&&!r&&(r=!0,l())});const l=()=>{if(!i)return;const c=i,h=c.addons.filter(d=>d.price!=null);t.innerHTML=`
      <div class="head">Hello ${Hn(c.firstName)}</div>
      <div class="sub">Your ${Hn(c.building)} · order ${Hn(c.reference)}</div>
      <p class="note">${Hn(Am[c.stage])}</p>
      ${o?`<div class="msg">${Hn(o)}</div>`:""}
      <div class="wall"><b>Your order</b>
        <table class="ord">${c.lines.map(d=>`<tr><td>${Hn(d.description)}</td><td>${Js(d.total)}</td></tr>`).join("")}
          <tr class="tot"><td>Total</td><td>${Js(c.total)}</td></tr>
          <tr><td>Paid</td><td>${Js(c.paid)}</td></tr>
          <tr class="tot"><td>Balance</td><td>${Js(c.balance)}</td></tr></table>
        ${c.balanceDue&&c.balance>0?`<div class="note">Balance due by ${Hn(Tm(c.balanceDue))}.</div>`:""}
      </div>
      ${h.length?`<div class="wall"><b>Extras you can add</b>
        ${c.addonsLine?`<div class="note">${Hn(c.addonsLine)}</div>`:""}
        ${h.map(d=>`<div class="addon"><div><b>${Hn(d.label)}</b> · ${Js(d.price)}<div class="note">${Hn(d.pitch)}</div></div>
          ${d.available&&c.addonsOpen?`<button class="b go" data-add="${Hn(d.code)}" ${s?"disabled":""}>Add</button>`:`<span class="note">${d.blocked==="already_added"?"On your order":"Not available"}</span>`}</div>`).join("")}
        <div class="note">Extras go on your bill; you pay for them with the balance.</div></div>`:""}
      ${!c.design&&c.standard?`<p class="note">The 3D shows the standard layout for your size. If yours is different, we have it on your order; call us if you'd like to change it.</p>`:""}
      ${c.canEditDesign&&c.design?`<div class="wall"><b>Change your doors and windows</b>
        <div class="note">Move, add or change them in the list below. Moving is free; anything extra is added to your bill when you save.</div>
        ${r?`<div class="msg">You have changes that aren't saved yet.</div><button class="big" data-act="save" ${s?"disabled":""}>Save my changes</button><button class="b" data-act="undo" ${s?"disabled":""}>Undo my changes</button>`:""}</div>`:""}
      ${c.canConfirm?`<button class="big" data-act="confirm" ${r?'disabled title="Save or undo your changes first"':""} ${s?"disabled":""}>Confirm my building</button>`:""}
      ${c.canPay?`<button class="big" data-act="pay" ${s?"disabled":""}>Pay ${Js(c.balance)} now</button>`:""}
      <p class="note">Questions? Call us on ${oc}.</p>`};if(t.addEventListener("click",async c=>{const h=c.target,d=h.dataset.add,u=h.dataset.act;if(!(!d&&!u||s)){s=!0,o="",l();try{if(d)i=(await Zs({action:"add-extra",token:n,code:d})).order,o="Added to your order.";else if(u==="save")try{i=(await Zs({action:"save_design",token:n,baseVersion:i.designVersion,record:e.working()})).order,o="Your changes are saved.",a(i.design)}catch(f){const g=f.message;throw/stale|changed since|reload/i.test(g)&&(i=await Zs({action:"load",token:n}),a(i.design)),f}else if(u==="undo")a(i.design),o="";else if(u==="confirm"){const f=await Zs({action:"confirm",token:n});i=f.order,o="Thank you, your building is confirmed.",a(i.design),f.payPath&&location.assign(vd+f.payPath)}else if(u==="pay"){const f=await Zs({action:"pay",token:n});f.payPath&&location.assign(vd+f.payPath)}}catch(f){o=f.message}s=!1,l()}}),!/^[0-9a-f]{64}$/.test(n)){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">Please check you copied the whole link from your email, or call us on ${oc}.</p>`,a(null);return}t.innerHTML='<p class="note">Loading your order…</p>';try{i=await Zs({action:"load",token:n}),l(),a(i.design)}catch(c){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">${Hn(c.message)}</p>`,a(null)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ih="170",Io={ROTATE:0,DOLLY:1,PAN:2},vo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cm=0,xd=1,Im=2,yf=1,Sf=2,Ci=3,ki=0,Cn=1,An=2,hs=0,Lo=1,Md=2,wd=3,yd=4,Lm=5,Es=100,Pm=101,Dm=102,Um=103,Nm=104,Fm=200,Om=201,km=202,Bm=203,rc=204,ac=205,zm=206,Hm=207,Gm=208,Vm=209,$m=210,Wm=211,Xm=212,qm=213,Ym=214,lc=0,cc=1,hc=2,Bo=3,dc=4,uc=5,fc=6,pc=7,bf=0,jm=1,Km=2,ds=0,Zm=1,Jm=2,Qm=3,Ef=4,tg=5,eg=6,ng=7,Tf=300,zo=301,Ho=302,mc=303,gc=304,ol=306,Wn=1e3,Cs=1001,_c=1002,Bn=1003,ig=1004,Wr=1005,fi=1006,_l=1007,Is=1008,Bi=1009,Af=1010,Rf=1011,Tr=1012,Lh=1013,Os=1014,pi=1015,zr=1016,Ph=1017,Dh=1018,Go=1020,Cf=35902,If=1021,Lf=1022,ii=1023,Pf=1024,Df=1025,Po=1026,Vo=1027,Uh=1028,Nh=1029,Uf=1030,Fh=1031,Oh=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,vc=35840,xc=35841,Mc=35842,wc=35843,yc=36196,Sc=37492,bc=37496,Ec=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Ic=37813,Lc=37814,Pc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Oc=37820,kc=37821,Ia=36492,Bc=36494,zc=36495,Nf=36283,Hc=36284,Gc=36285,Vc=36286,sg=3200,og=3201,Ff=0,rg=1,rs="",ze="srgb",Ko="srgb-linear",rl="linear",Re="srgb",Qs=7680,Sd=519,ag=512,lg=513,cg=514,Of=515,hg=516,dg=517,ug=518,fg=519,bd=35044,Ed="300 es",Di=2e3,za=2001;class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],La=Math.PI/180,$c=180/Math.PI;function Zo(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ln(n,t,e){return Math.max(t,Math.min(e,n))}function pg(n,t){return(n%t+t)%t}function vl(n,t,e){return(1-e)*n+e*t}function ir(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const mg={DEG2RAD:La};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,i,s,o,r,a,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],w=s[4],x=s[7],R=s[2],E=s[5],A=s[8];return o[0]=r*_+a*y+l*R,o[3]=r*m+a*w+l*E,o[6]=r*p+a*x+l*A,o[1]=c*_+h*y+d*R,o[4]=c*m+h*w+d*E,o[7]=c*p+h*x+d*A,o[2]=u*_+f*y+g*R,o[5]=u*m+f*w+g*E,o[8]=u*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*o,f=c*o-r*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xl.makeScale(t,e)),this}rotate(t){return this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xl=new re;function kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gg(){const n=Ha("canvas");return n.style.display="block",n}const Td={};function gr(n){n in Td||(Td[n]=!0,console.warn(n))}function _g(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function vg(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xg(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Me={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(n.r=Do(n.r),n.g=Do(n.g),n.b=Do(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rs?rl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ad=[.64,.33,.3,.6,.15,.06],Rd=[.2126,.7152,.0722],Cd=[.3127,.329],Id=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Ko]:{primaries:Ad,whitePoint:Cd,transfer:rl,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:Rd,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Ad,whitePoint:Cd,transfer:Re,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:Rd,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let to;class Mg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{to===void 0&&(to=Ha("canvas")),to.width=t.width,to.height=t.height;const i=to.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=to}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ha("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ni(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wg=0;class Bf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Zo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ml(s[r].image)):o.push(Ml(s[r]))}else o=Ml(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yg=0;class fn extends Xs{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,i=Cs,s=Cs,o=fi,r=Is,a=ii,l=Bi,c=fn.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Zo(),this.name="",this.source=new Bf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case Cs:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case Cs:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Tf;fn.DEFAULT_ANISOTROPY=1;class We{constructor(t=0,e=0,i=0,s=1){We.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,x=(f+1)/2,R=(p+1)/2,E=(h+u)/4,A=(d+_)/4,I=(g+m)/4;return w>x&&w>R?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=E/i,o=A/i):x>R?x<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),i=E/s,o=I/s):R<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(R),i=A/o,s=I/o),this.set(i,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sg extends Xs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ks extends Sg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class zf extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bg extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const R=Math.sqrt(w),E=Math.atan2(R,p*y);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const x=a*y;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+_*x,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),u=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),h=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new F,Pd=new Bs;class qs{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Zn):Zn.fromBufferAttribute(o,r),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),qr.subVectors(this.max,sr),eo.subVectors(t.a,sr),no.subVectors(t.b,sr),io.subVectors(t.c,sr),$i.subVectors(no,eo),Wi.subVectors(io,no),_s.subVectors(eo,io);let e=[0,-$i.z,$i.y,0,-Wi.z,Wi.y,0,-_s.z,_s.y,$i.z,0,-$i.x,Wi.z,0,-Wi.x,_s.z,0,-_s.x,-$i.y,$i.x,0,-Wi.y,Wi.x,0,-_s.y,_s.x,0];return!yl(e,eo,no,io,qr)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,eo,no,io,qr))?!1:(Yr.crossVectors($i,Wi),e=[Yr.x,Yr.y,Yr.z],yl(e,eo,no,io,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Xr=new qs,eo=new F,no=new F,io=new F,$i=new F,Wi=new F,_s=new F,sr=new F,qr=new F,Yr=new F,vs=new F;function yl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){vs.fromArray(n,o);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Eg=new qs,or=new F,Sl=new F;class Hr{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Eg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);const e=or.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Sl)),this.expandByPoint(or.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new F,bl=new F,jr=new F,Xi=new F,El=new F,Kr=new F,Tl=new F;class kh{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(bl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(jr),a=Xi.dot(this.direction),l=-Xi.dot(jr),c=Xi.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(jr,u),f}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const i=bi.dot(this.direction),s=bi.dot(bi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,o){El.subVectors(e,t),Kr.subVectors(i,t),Tl.crossVectors(El,Kr);let r=this.direction.dot(Tl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xi.subVectors(this.origin,t);const l=a*this.direction.dot(Kr.crossVectors(Xi,Kr));if(l<0)return null;const c=a*this.direction.dot(El.cross(Xi));if(c<0||l+c>r)return null;const h=-a*Xi.dot(Tl);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,o,r,a,l,c,h,d,u,f,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,h,d,u,f,g,_,m)}set(t,e,i,s,o,r,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/so.setFromMatrixColumn(t,0).length(),o=1/so.setFromMatrixColumn(t,1).length(),r=1/so.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,f=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tg,t,Ag)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),qi.crossVectors(i,Pn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),qi.crossVectors(i,Pn)),qi.normalize(),Zr.crossVectors(Pn,qi),s[0]=qi.x,s[4]=Zr.x,s[8]=Pn.x,s[1]=qi.y,s[5]=Zr.y,s[9]=Pn.y,s[2]=qi.z,s[6]=Zr.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],w=i[7],x=i[11],R=i[15],E=s[0],A=s[4],I=s[8],M=s[12],v=s[1],T=s[5],U=s[9],N=s[13],k=s[2],L=s[6],B=s[10],j=s[14],W=s[3],ct=s[7],wt=s[11],Et=s[15];return o[0]=r*E+a*v+l*k+c*W,o[4]=r*A+a*T+l*L+c*ct,o[8]=r*I+a*U+l*B+c*wt,o[12]=r*M+a*N+l*j+c*Et,o[1]=h*E+d*v+u*k+f*W,o[5]=h*A+d*T+u*L+f*ct,o[9]=h*I+d*U+u*B+f*wt,o[13]=h*M+d*N+u*j+f*Et,o[2]=g*E+_*v+m*k+p*W,o[6]=g*A+_*T+m*L+p*ct,o[10]=g*I+_*U+m*B+p*wt,o[14]=g*M+_*N+m*j+p*Et,o[3]=y*E+w*v+x*k+R*W,o[7]=y*A+w*T+x*L+R*ct,o[11]=y*I+w*U+x*B+R*wt,o[15]=y*M+w*N+x*j+R*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+o*l*d-s*c*d-o*a*u+i*c*u+s*a*f-i*l*f)+_*(+e*l*f-e*c*u+o*r*u-s*r*f+s*c*h-o*l*h)+m*(+e*c*d-e*a*f-o*r*d+i*r*f+o*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*r*d-i*r*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,w=g*u*c-h*m*c-g*l*f+r*m*f+h*l*p-r*u*p,x=h*_*c-g*d*c+g*a*f-r*_*f-h*a*p+r*d*p,R=g*d*l-h*_*l-g*a*u+r*_*u+h*a*m-r*d*m,E=e*y+i*w+s*x+o*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=y*A,t[1]=(_*u*o-d*m*o-_*s*f+i*m*f+d*s*p-i*u*p)*A,t[2]=(a*m*o-_*l*o+_*s*c-i*m*c-a*s*p+i*l*p)*A,t[3]=(d*l*o-a*u*o-d*s*c+i*u*c+a*s*f-i*l*f)*A,t[4]=w*A,t[5]=(h*m*o-g*u*o+g*s*f-e*m*f-h*s*p+e*u*p)*A,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*p-e*l*p)*A,t[7]=(r*u*o-h*l*o+h*s*c-e*u*c-r*s*f+e*l*f)*A,t[8]=x*A,t[9]=(g*d*o-h*_*o-g*i*f+e*_*f+h*i*p-e*d*p)*A,t[10]=(r*_*o-g*a*o+g*i*c-e*_*c-r*i*p+e*a*p)*A,t[11]=(h*a*o-r*d*o-h*i*c+e*d*c+r*i*f-e*a*f)*A,t[12]=R*A,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*m+e*d*m)*A,t[14]=(g*a*s-r*_*s-g*i*l+e*_*l+r*i*m-e*a*m)*A,t[15]=(r*d*s-h*a*s+h*i*l-e*d*l-r*i*u+e*a*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,u=o*c,f=o*h,g=o*d,_=r*h,m=r*d,p=a*d,y=l*c,w=l*h,x=l*d,R=i.x,E=i.y,A=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+x)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(u+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+w)*A,s[9]=(m-y)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=so.set(s[0],s[1],s[2]).length();const r=so.set(s[4],s[5],s[6]).length(),a=so.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);const c=1/o,h=1/r,d=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Di){const l=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,g;if(a===Di)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===za)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Di){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(r-o),u=(e+t)*c,f=(i+s)*h;let g,_;if(a===Di)g=(r+o)*d,_=-2*d;else if(a===za)g=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const so=new F,Jn=new fe,Tg=new F(0,0,0),Ag=new F(1,1,1),qi=new F,Zr=new F,Pn=new F,Dd=new fe,Ud=new Bs;class Mi{constructor(t=0,e=0,i=0,s=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ln(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rg=0;const Nd=new F,oo=new Bs,Ei=new fe,Jr=new F,rr=new F,Cg=new F,Ig=new Bs,Fd=new F(1,0,0),Od=new F(0,1,0),kd=new F(0,0,1),Bd={type:"added"},Lg={type:"removed"},ro={type:"childadded",child:null},Al={type:"childremoved",child:null};class an extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new F,e=new Mi,i=new Bs,s=new F(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new re}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Od,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Od,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jr.copy(t):Jr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(rr,Jr,this.up):Ei.lookAt(Jr,rr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(Ei),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),ro.child=t,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lg),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),ro.child=t,this.dispatchEvent(ro),ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}an.DEFAULT_UP=new F(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new F,Ti=new F,Rl=new F,Ai=new F,ao=new F,lo=new F,zd=new F,Cl=new F,Il=new F,Ll=new F,Pl=new We,Dl=new We,Ul=new We;class ni{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Qn.subVectors(s,e),Ti.subVectors(i,e),Rl.subVectors(t,e);const r=Qn.dot(Qn),a=Qn.dot(Ti),l=Qn.dot(Rl),c=Ti.dot(Ti),h=Ti.dot(Rl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Pl.setScalar(0),Dl.setScalar(0),Ul.setScalar(0),Pl.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,i),Ul.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Pl,o.x),r.addScaledVector(Dl,o.y),r.addScaledVector(Ul,o.z),r}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Ti.subVectors(t,e),Qn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ni.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;ao.subVectors(s,i),lo.subVectors(o,i),Cl.subVectors(t,i);const l=ao.dot(Cl),c=lo.dot(Cl);if(l<=0&&c<=0)return e.copy(i);Il.subVectors(t,s);const h=ao.dot(Il),d=lo.dot(Il);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(ao,r);Ll.subVectors(t,o);const f=ao.dot(Ll),g=lo.dot(Ll);if(g>=0&&f<=g)return e.copy(o);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(lo,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return zd.subVectors(o,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(zd,a);const p=1/(m+_+u);return r=_*p,a=u*p,e.copy(i).addScaledVector(ao,r).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ne{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=pg(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Nl(r,o,t+1/3),this.g=Nl(r,o,t),this.b=Nl(r,o,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=Hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Do(t.r),this.g=Do(t.g),this.b=Do(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Me.fromWorkingColorSpace(hn.copy(this),t),Math.round(ln(hn.r*255,0,255))*65536+Math.round(ln(hn.g*255,0,255))*256+Math.round(ln(hn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(hn.copy(this),e);const i=hn.r,s=hn.g,o=hn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=ze){Me.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,i=hn.g,s=hn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Qr);const i=vl(Yi.h,Qr.h,e),s=vl(Yi.s,Qr.s,e),o=vl(Yi.l,Qr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new ne;ne.NAMES=Hf;let Pg=0;class Gr extends Xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Zo(),this.name="",this.blending=Lo,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lo&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==ac&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ga extends Gr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new F,ta=new gt;class oi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bd,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ir(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=wn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array),s=wn(s,this.array),o=wn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bd&&(t.usage=this.usage),t}}class Gf extends oi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vf extends oi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class we extends oi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Dg=0;const Gn=new fe,Fl=new an,co=new F,Dn=new qs,ar=new qs,sn=new F;class pn extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?Vf:Gf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new re().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Dn.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Dn.min,ar.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,ar.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(ar.min),Dn.expandByPoint(ar.max))}Dn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)sn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(t,c),sn.add(co)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new F,l[I]=new F;const c=new F,h=new F,d=new F,u=new gt,f=new gt,g=new gt,_=new F,m=new F;function p(I,M,v){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,v),u.fromBufferAttribute(o,I),f.fromBufferAttribute(o,M),g.fromBufferAttribute(o,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(T),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[I].add(_),a[M].add(_),a[v].add(_),l[I].add(m),l[M].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,M=y.length;I<M;++I){const v=y[I],T=v.start,U=v.count;for(let N=T,k=T+U;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new F,x=new F,R=new F,E=new F;function A(I){R.fromBufferAttribute(s,I),E.copy(R);const M=a[I];w.copy(M),w.sub(R.multiplyScalar(R.dot(M))).normalize(),x.crossVectors(E,M);const T=x.dot(l[I])<0?-1:1;r.setXYZW(I,w.x,w.y,w.z,T)}for(let I=0,M=y.length;I<M;++I){const v=y[I],T=v.start,U=v.count;for(let N=T,k=T+U;N<k;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new F,o=new F,r=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new oi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hd=new fe,xs=new kh,ea=new Hr,Gd=new F,na=new F,ia=new F,sa=new F,Ol=new F,oa=new F,Vd=new F,ra=new F;class jt extends an{constructor(t=new pn,e=new Ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){oa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(Ol.fromBufferAttribute(d,t),r?oa.addScaledVector(Ol,h):oa.addScaledVector(Ol.sub(e),h))}e.add(oa)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(o),xs.copy(t.ray).recast(t.near),!(ea.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ea,Gd)===null||xs.origin.distanceToSquared(Gd)>(t.far-t.near)**2))&&(Hd.copy(o).invert(),xs.copy(t.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,R=w;x<R;x+=3){const E=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);s=aa(this,p,t,i,c,h,d,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);s=aa(this,r,t,i,c,h,d,y,w,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,R=w;x<R;x+=3){const E=x,A=x+1,I=x+2;s=aa(this,p,t,i,c,h,d,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,w=m+1,x=m+2;s=aa(this,r,t,i,c,h,d,y,w,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ug(n,t,e,i,s,o,r,a){let l;if(t.side===Cn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===ki,a),l===null)return null;ra.copy(a),ra.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:n}}function aa(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,na),n.getVertexPosition(l,ia),n.getVertexPosition(c,sa);const h=Ug(n,t,e,i,na,ia,sa,Vd);if(h){const d=new F;ni.getBarycoord(Vd,na,ia,sa,d),s&&(h.uv=ni.getInterpolatedAttribute(s,a,l,c,d,new gt)),o&&(h.uv1=ni.getInterpolatedAttribute(o,a,l,c,d,new gt)),r&&(h.normal=ni.getInterpolatedAttribute(r,a,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};ni.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=d}return h}class ue extends pn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function g(_,m,p,y,w,x,R,E,A,I,M){const v=x/A,T=R/I,U=x/2,N=R/2,k=E/2,L=A+1,B=I+1;let j=0,W=0;const ct=new F;for(let wt=0;wt<B;wt++){const Et=wt*T-N;for(let kt=0;kt<L;kt++){const ie=kt*v-U;ct[_]=ie*y,ct[m]=Et*w,ct[p]=k,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(kt/A),d.push(1-wt/I),j+=1}}for(let wt=0;wt<I;wt++)for(let Et=0;Et<A;Et++){const kt=u+Et+L*wt,ie=u+Et+L*(wt+1),Q=u+(Et+1)+L*(wt+1),ut=u+(Et+1)+L*wt;l.push(kt,ie,ut),l.push(ie,Q,ut),W+=6}a.addGroup(f,W,M),f+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $o(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){const t={};for(let e=0;e<n.length;e++){const i=$o(n[e]);for(const s in i)t[s]=i[s]}return t}function Ng(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $f(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Fg={clone:$o,merge:mn};var Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends Gr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$o(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wf extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new F,$d=new gt,Wd=new gt;class $n extends Wf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,$d,Wd),e.subVectors(Wd,$d)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(La*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ho=-90,uo=1;class Bg extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(ho,uo,t,e);s.layers=this.layers,this.add(s);const o=new $n(ho,uo,t,e);o.layers=this.layers,this.add(o);const r=new $n(ho,uo,t,e);r.layers=this.layers,this.add(r);const a=new $n(ho,uo,t,e);a.layers=this.layers,this.add(a);const l=new $n(ho,uo,t,e);l.layers=this.layers,this.add(l);const c=new $n(ho,uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xf extends fn{constructor(t,e,i,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zo,super(t,e,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zg extends ks{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),o=new ms({name:"CubemapFromEquirect",uniforms:$o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:hs});o.uniforms.tEquirect.value=e;const r=new jt(s,o),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=fi),new Bg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const kl=new F,Hg=new F,Gg=new re;class ei{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=kl.subVectors(i,e).cross(Hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gg.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Hr,la=new F;class zh{constructor(t=new ei,e=new ei,i=new ei,s=new ei,o=new ei,r=new ei){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],w=s[14],x=s[15];if(i[0].setComponents(l-o,u-c,m-f,x-p).normalize(),i[1].setComponents(l+o,u+c,m+f,x+p).normalize(),i[2].setComponents(l+r,u+h,m+g,x+y).normalize(),i[3].setComponents(l-r,u-h,m-g,x-y).normalize(),i[4].setComponents(l-a,u-d,m-_,x-w).normalize(),e===Di)i[5].setComponents(l+a,u+d,m+_,x+w).normalize();else if(e===za)i[5].setComponents(a,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qf(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Vg(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class al extends pn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*u-r;for(let w=0;w<c;w++){const x=w*d-o;g.push(x,-y,0),_.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const w=y+c*p,x=y+c*(p+1),R=y+1+c*(p+1),E=y+1+c*p;f.push(w,x,E),f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(_,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new al(t.width,t.height,t.widthSegments,t.heightSegments)}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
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
#endif`,G0=`struct PhysicalMaterial {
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
}`,V0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,fv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:$g,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:jg,aomap_fragment:Kg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Qg,begin_vertex:t0,beginnormal_vertex:e0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:l0,color_fragment:c0,color_pars_fragment:h0,color_pars_vertex:d0,color_vertex:u0,common:f0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:_0,emissivemap_fragment:v0,emissivemap_pars_fragment:x0,colorspace_fragment:M0,colorspace_pars_fragment:w0,envmap_fragment:y0,envmap_common_pars_fragment:S0,envmap_pars_fragment:b0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:I0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:P0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:U0,lights_pars_begin:N0,lights_toon_fragment:O0,lights_toon_pars_fragment:k0,lights_phong_fragment:B0,lights_phong_pars_fragment:z0,lights_physical_fragment:H0,lights_physical_pars_fragment:G0,lights_fragment_begin:V0,lights_fragment_maps:$0,lights_fragment_end:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:j0,map_fragment:K0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:Q0,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:o_,morphtarget_vertex:r_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:d_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:__,packing:v_,premultiplied_alpha_fragment:x_,project_vertex:M_,dithering_fragment:w_,dithering_pars_fragment:y_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:I_,skinning_vertex:L_,skinnormal_vertex:P_,specularmap_fragment:D_,specularmap_pars_fragment:U_,tonemapping_fragment:N_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:k_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:H_,worldpos_vertex:G_,background_vert:V_,background_frag:$_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:j_,depth_frag:K_,distanceRGBA_vert:Z_,distanceRGBA_frag:J_,equirect_vert:Q_,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:ov,meshlambert_frag:rv,meshmatcap_vert:av,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:hv,meshphong_vert:dv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:_v,points_frag:vv,shadow_vert:xv,shadow_frag:Mv,sprite_vert:wv,sprite_frag:yv},bt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},li={basic:{uniforms:mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:mn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:mn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:mn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:mn([bt.points,bt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:mn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:mn([bt.common,bt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:mn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:mn([bt.sprite,bt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:mn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:mn([bt.lights,bt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};li.physical={uniforms:mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const ca={r:0,b:0,g:0},ws=new Mi,Sv=new fe;function bv(n,t,e,i,s,o,r){const a=new ne(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function _(y){let w=!1;const x=g(y);x===null?p(a,l):x&&x.isColor&&(p(x,1),w=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,w){const x=g(w);x&&(x.isCubeTexture||x.mapping===ol)?(h===void 0&&(h=new jt(new ue(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:$o(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(w.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(ws)),h.material.toneMapped=Me.getTransfer(x.colorSpace)!==Re,(d!==x||u!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new jt(new al(2,2),new ms({name:"BackgroundMaterial",uniforms:$o(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,w){y.getRGB(ca,$f(n)),i.buffers.color.setClear(ca.r,ca.g,ca.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m}}function Ev(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(v,T,U,N,k){let L=!1;const B=d(N,U,T);o!==B&&(o=B,c(o.object)),L=f(v,N,U,k),L&&g(v,N,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,x(v,T,U,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,T,U){const N=U.wireframe===!0;let k=i[v.id];k===void 0&&(k={},i[v.id]=k);let L=k[T.id];L===void 0&&(L={},k[T.id]=L);let B=L[N];return B===void 0&&(B=u(l()),L[N]=B),B}function u(v){const T=[],U=[],N=[];for(let k=0;k<e;k++)T[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,T,U,N){const k=o.attributes,L=T.attributes;let B=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){const wt=k[W];let Et=L[W];if(Et===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),wt===void 0||wt.attribute!==Et||Et&&wt.data!==Et.data)return!0;B++}return o.attributesNum!==B||o.index!==N}function g(v,T,U,N){const k={},L=T.attributes;let B=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){let wt=L[W];wt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(wt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(wt=v.instanceColor));const Et={};Et.attribute=wt,wt&&wt.data&&(Et.data=wt.data),k[W]=Et,B++}o.attributes=k,o.attributesNum=B,o.index=N}function _(){const v=o.newAttributes;for(let T=0,U=v.length;T<U;T++)v[T]=0}function m(v){p(v,0)}function p(v,T){const U=o.newAttributes,N=o.enabledAttributes,k=o.attributeDivisors;U[v]=1,N[v]===0&&(n.enableVertexAttribArray(v),N[v]=1),k[v]!==T&&(n.vertexAttribDivisor(v,T),k[v]=T)}function y(){const v=o.newAttributes,T=o.enabledAttributes;for(let U=0,N=T.length;U<N;U++)T[U]!==v[U]&&(n.disableVertexAttribArray(U),T[U]=0)}function w(v,T,U,N,k,L,B){B===!0?n.vertexAttribIPointer(v,T,U,k,L):n.vertexAttribPointer(v,T,U,N,k,L)}function x(v,T,U,N){_();const k=N.attributes,L=U.getAttributes(),B=T.defaultAttributeValues;for(const j in L){const W=L[j];if(W.location>=0){let ct=k[j];if(ct===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),ct!==void 0){const wt=ct.normalized,Et=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;const ie=kt.buffer,Q=kt.type,ut=kt.bytesPerElement,Ct=Q===n.INT||Q===n.UNSIGNED_INT||ct.gpuType===Lh;if(ct.isInterleavedBufferAttribute){const _t=ct.data,Wt=_t.stride,te=ct.offset;if(_t.isInstancedInterleavedBuffer){for(let Jt=0;Jt<W.locationSize;Jt++)p(W.location+Jt,_t.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)m(W.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Jt=0;Jt<W.locationSize;Jt++)w(W.location+Jt,Et/W.locationSize,Q,wt,Wt*ut,(te+Et/W.locationSize*Jt)*ut,Ct)}else{if(ct.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)p(W.location+_t,ct.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let _t=0;_t<W.locationSize;_t++)w(W.location+_t,Et/W.locationSize,Q,wt,Et*ut,Et/W.locationSize*_t*ut,Ct)}}else if(B!==void 0){const wt=B[j];if(wt!==void 0)switch(wt.length){case 2:n.vertexAttrib2fv(W.location,wt);break;case 3:n.vertexAttrib3fv(W.location,wt);break;case 4:n.vertexAttrib4fv(W.location,wt);break;default:n.vertexAttrib1fv(W.location,wt)}}}}y()}function R(){I();for(const v in i){const T=i[v];for(const U in T){const N=T[U];for(const k in N)h(N[k].object),delete N[k];delete T[U]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;const T=i[v.id];for(const U in T){const N=T[U];for(const k in N)h(N[k].object),delete N[k];delete T[U]}delete i[v.id]}function A(v){for(const T in i){const U=i[T];if(U[v.id]===void 0)continue;const N=U[v.id];for(const k in N)h(N[k].object),delete N[k];delete U[v.id]}}function I(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Tv(n,t,e){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Av(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==ii&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pi&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function Rv(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new ei,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{const y=o?0:i,w=y*4;let x=p.clippingState||null;l.value=x,x=h(g,u,w,f);for(let R=0;R!==w;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,x=f;w!==_;++w,x+=4)r.copy(d[w]).applyMatrix4(y,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Cv(n){let t=new WeakMap;function e(r,a){return a===mc?r.mapping=zo:a===gc&&(r.mapping=Ho),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===mc||a===gc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new zg(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class Yf extends Wf{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xo=4,Xd=[.125,.215,.35,.446,.526,.582],Ts=20,Bl=new Yf,qd=new ne;let zl=null,Hl=0,Gl=0,Vl=!1;const bs=(1+Math.sqrt(5))/2,fo=1/bs,Yd=[new F(-bs,fo,0),new F(bs,fo,0),new F(-fo,0,bs),new F(fo,0,bs),new F(0,bs,-fo),new F(0,bs,fo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class jd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Hl,Gl),this._renderer.xr.enabled=Vl,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zo||t.mapping===Ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:zr,format:ii,colorSpace:Ko,depthBuffer:!1},s=Kd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(o)),this._blurMaterial=Lv(o,t,e)}return s}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Bl)}_sceneToCubeUV(t,e,i,s){const a=new $n(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(qd),h.toneMapping=ds,h.autoClear=!1;const f=new Ga({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new jt(new ue,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(qd),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const w=this._cubeSize;ha(s,y*w,p>2?w:0,w,w),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===zo||t.mapping===Ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new jt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;ha(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Bl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Yd[(s-o-1)%Yd.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new jt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):Ts;m>Ts&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);const p=[];let y=0;for(let A=0;A<Ts;++A){const I=A/_,M=Math.exp(-I*I/2);p.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-i;const x=this._sizeLods[s],R=3*x*(s>w-xo?s-w+xo:0),E=4*(this._cubeSize-x);ha(e,R,E,3*x,2*x),l.setRenderTarget(e),l.render(d,Bl)}}function Iv(n){const t=[],e=[],i=[];let s=n;const o=n-xo+1+Xd.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-xo?l=Xd[r-n+xo-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),w=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,I=E>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(M,_*g*E),w.set(u,m*g*E);const v=[E,E,E,E,E,E];x.set(v,p*g*E)}const R=new pn;R.setAttribute("position",new oi(y,_)),R.setAttribute("uv",new oi(w,m)),R.setAttribute("faceIndex",new oi(x,p)),t.push(R),s>xo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Kd(n,t,e){const i=new ks(n,t,e);return i.texture.mapping=ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lv(n,t,e){const i=new Float32Array(Ts),s=new F(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Zd(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Jd(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function Pv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===mc||l===gc,h=l===zo||l===Ho;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new jd(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new jd(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Dv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Uv(n,t,e,i){const s={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let w=0,x=y.length;w<x;w+=3){const R=y[w+0],E=y[w+1],A=y[w+2];u.push(R,E,E,A,A,R)}}else if(g!==void 0){const y=g.array;_=g.version;for(let w=0,x=y.length/3-1;w<x;w+=3){const R=w+0,E=w+1,A=w+2;u.push(R,E,E,A,A,R)}}else return;const m=new(kf(u)?Vf:Gf)(u,1);m.version=_;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Nv(n,t,e){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){n.drawElements(i,f,o,u*r),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,o,u*r,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,o,u,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Fv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ov(n,t,e){const i=new WeakMap,s=new We;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let x=a.attributes.position.count*w,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*R*4*d),A=new zf(E,x,R,d);A.type=pi,A.needsUpdate=!0;const I=w*4;for(let v=0;v<d;v++){const T=m[v],U=p[v],N=y[v],k=x*R*4*v;for(let L=0;L<T.count;L++){const B=L*I;f===!0&&(s.fromBufferAttribute(T,L),E[k+B+0]=s.x,E[k+B+1]=s.y,E[k+B+2]=s.z,E[k+B+3]=0),g===!0&&(s.fromBufferAttribute(U,L),E[k+B+4]=s.x,E[k+B+5]=s.y,E[k+B+6]=s.z,E[k+B+7]=0),_===!0&&(s.fromBufferAttribute(N,L),E[k+B+8]=s.x,E[k+B+9]=s.y,E[k+B+10]=s.z,E[k+B+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new gt(x,R)},i.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function kv(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class jf extends fn{constructor(t,e,i,s,o,r,a,l,c,h=Po){if(h!==Po&&h!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Po&&(i=Os),i===void 0&&h===Vo&&(i=Go),super(null,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Kf=new fn,Qd=new jf(1,1),Zf=new zf,Jf=new bg,Qf=new Xf,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Jo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=tu[s];if(o===void 0&&(o=new Float32Array(s),tu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ll(n,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Vv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;su.set(i),n.uniformMatrix2fv(this.addr,!1,su),nn(e,i)}}function $v(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;iu.set(i),n.uniformMatrix3fv(this.addr,!1,iu),nn(e,i)}}function Wv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;nu.set(i),n.uniformMatrix4fv(this.addr,!1,nu),nn(e,i)}}function Xv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function Kv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function tx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Qd.compareFunction=Of,o=Qd):o=Kf,e.setTexture2D(t||o,s)}function ex(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jf,s)}function nx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qf,s)}function ix(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zf,s)}function sx(n){switch(n){case 5126:return Bv;case 35664:return zv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return $v;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return jv;case 5125:return Kv;case 36294:return Zv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function ox(n,t){n.uniform1fv(this.addr,t)}function rx(n,t){const e=Jo(t,this.size,2);n.uniform2fv(this.addr,e)}function ax(n,t){const e=Jo(t,this.size,3);n.uniform3fv(this.addr,e)}function lx(n,t){const e=Jo(t,this.size,4);n.uniform4fv(this.addr,e)}function cx(n,t){const e=Jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hx(n,t){const e=Jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dx(n,t){const e=Jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ux(n,t){n.uniform1iv(this.addr,t)}function fx(n,t){n.uniform2iv(this.addr,t)}function px(n,t){n.uniform3iv(this.addr,t)}function mx(n,t){n.uniform4iv(this.addr,t)}function gx(n,t){n.uniform1uiv(this.addr,t)}function _x(n,t){n.uniform2uiv(this.addr,t)}function vx(n,t){n.uniform3uiv(this.addr,t)}function xx(n,t){n.uniform4uiv(this.addr,t)}function Mx(n,t,e){const i=this.cache,s=t.length,o=ll(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Kf,o[r])}function wx(n,t,e){const i=this.cache,s=t.length,o=ll(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Jf,o[r])}function yx(n,t,e){const i=this.cache,s=t.length,o=ll(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Qf,o[r])}function Sx(n,t,e){const i=this.cache,s=t.length,o=ll(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Zf,o[r])}function bx(n){switch(n){case 5126:return ox;case 35664:return rx;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return dx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Sx}}class Ex{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}}class Tx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}}class Ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function ou(n,t){n.seq.push(t),n.map[t.id]=t}function Rx(n,t,e){const i=n.name,s=i.length;for($l.lastIndex=0;;){const o=$l.exec(i),r=$l.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){ou(e,c===void 0?new Ex(a,n,t):new Tx(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Ax(a),ou(e,d)),e=d}}}class Pa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Rx(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ru(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Cx=37297;let Ix=0;function Lx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const au=new re;function Px(n){Me._getMatrix(au,Me.workingColorSpace,n);const t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case rl:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Lx(n.getShaderSource(t),r)}else return s}function Dx(n,t){const e=Px(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ux(n,t){let e;switch(t){case Zm:e="Linear";break;case Jm:e="Reinhard";break;case Qm:e="Cineon";break;case Ef:e="ACESFilmic";break;case eg:e="AgX";break;case ng:e="Neutral";break;case tg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new F;function Nx(){Me.getLuminanceCoefficients(da);const n=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Ox(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function _r(n){return n!==""}function cu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(Bx,Hx)}const zx=new Map;function Hx(n,t){let e=le[t];if(e===void 0){const i=zx.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(n){return n.replace(Gx,Vx)}function Vx(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function uu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $x(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Wx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zo:case Ho:t="ENVMAP_TYPE_CUBE";break;case ol:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ho:t="ENVMAP_MODE_REFRACTION";break}return t}function qx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bf:t="ENVMAP_BLENDING_MULTIPLY";break;case jm:t="ENVMAP_BLENDING_MIX";break;case Km:t="ENVMAP_BLENDING_ADD";break}return t}function Yx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function jx(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=$x(e),c=Wx(e),h=Xx(e),d=qx(e),u=Yx(e),f=Fx(e),g=Ox(o),_=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?le.tonemapping_pars_fragment:"",e.toneMapping!==ds?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Dx("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),r=Wc(r),r=cu(r,e),r=hu(r,e),a=Wc(a),a=cu(a,e),a=hu(a,e),r=du(r),a=du(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=y+m+r,x=y+p+a,R=ru(s,s.VERTEX_SHADER,w),E=ru(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(T){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(E).trim();let L=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,E);else{const j=lu(s,R,"vertex"),W=lu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+j+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||k==="")&&(B=!1);B&&(T.diagnostics={runnable:L,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(R),s.deleteShader(E),I=new Pa(s,_),M=kx(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Cx)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ix++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let Kx=0;class Zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Jx(t),e.set(t,i)),i}}class Jx{constructor(t){this.id=Kx++,this.code=t,this.usedTimes=0}}function Qx(n,t,e,i,s,o,r){const a=new Bh,l=new Zx,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,T,U,N){const k=U.fog,L=N.geometry,B=M.isMeshStandardMaterial?U.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),W=j&&j.mapping===ol?j.image.height:null,ct=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const wt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Et=wt!==void 0?wt.length:0;let kt=0;L.morphAttributes.position!==void 0&&(kt=1),L.morphAttributes.normal!==void 0&&(kt=2),L.morphAttributes.color!==void 0&&(kt=3);let ie,Q,ut,Ct;if(ct){const mt=li[ct];ie=mt.vertexShader,Q=mt.fragmentShader}else ie=M.vertexShader,Q=M.fragmentShader,l.update(M),ut=l.getVertexShaderID(M),Ct=l.getFragmentShaderID(M);const _t=n.getRenderTarget(),Wt=n.state.buffers.depth.getReversed(),te=N.isInstancedMesh===!0,Jt=N.isBatchedMesh===!0,me=!!M.map,rt=!!M.matcap,at=!!j,D=!!M.aoMap,Vt=!!M.lightMap,ht=!!M.bumpMap,Nt=!!M.normalMap,xt=!!M.displacementMap,Zt=!!M.emissiveMap,It=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,$=M.clearcoat>0,Z=M.dispersion>0,lt=M.iridescence>0,tt=M.sheen>0,zt=M.transmission>0,St=S&&!!M.anisotropyMap,Lt=$&&!!M.clearcoatMap,ce=$&&!!M.clearcoatNormalMap,pt=$&&!!M.clearcoatRoughnessMap,Ot=lt&&!!M.iridescenceMap,Qt=lt&&!!M.iridescenceThicknessMap,q=tt&&!!M.sheenColorMap,J=tt&&!!M.sheenRoughnessMap,ot=!!M.specularMap,et=!!M.specularColorMap,st=!!M.specularIntensityMap,P=zt&&!!M.transmissionMap,Y=zt&&!!M.thicknessMap,G=!!M.gradientMap,H=!!M.alphaMap,K=M.alphaTest>0,nt=!!M.alphaHash,vt=!!M.extensions;let it=ds;M.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(it=n.toneMapping);const Gt={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:Q,defines:M.defines,customVertexShaderID:ut,customFragmentShaderID:Ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Jt,batchingColor:Jt&&N._colorsTexture!==null,instancing:te,instancingColor:te&&N.instanceColor!==null,instancingMorph:te&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ko,alphaToCoverage:!!M.alphaToCoverage,map:me,matcap:rt,envMap:at,envMapMode:at&&j.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Vt,bumpMap:ht,normalMap:Nt,displacementMap:u&&xt,emissiveMap:Zt,normalMapObjectSpace:Nt&&M.normalMapType===rg,normalMapTangentSpace:Nt&&M.normalMapType===Ff,metalnessMap:It,roughnessMap:C,anisotropy:S,anisotropyMap:St,clearcoat:$,clearcoatMap:Lt,clearcoatNormalMap:ce,clearcoatRoughnessMap:pt,dispersion:Z,iridescence:lt,iridescenceMap:Ot,iridescenceThicknessMap:Qt,sheen:tt,sheenColorMap:q,sheenRoughnessMap:J,specularMap:ot,specularColorMap:et,specularIntensityMap:st,transmission:zt,transmissionMap:P,thicknessMap:Y,gradientMap:G,opaque:M.transparent===!1&&M.blending===Lo&&M.alphaToCoverage===!1,alphaMap:H,alphaTest:K,alphaHash:nt,combine:M.combine,mapUv:me&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:Vt&&_(M.lightMap.channel),bumpMapUv:ht&&_(M.bumpMap.channel),normalMapUv:Nt&&_(M.normalMap.channel),displacementMapUv:xt&&_(M.displacementMap.channel),emissiveMapUv:Zt&&_(M.emissiveMap.channel),metalnessMapUv:It&&_(M.metalnessMap.channel),roughnessMapUv:C&&_(M.roughnessMap.channel),anisotropyMapUv:St&&_(M.anisotropyMap.channel),clearcoatMapUv:Lt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:q&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(M.sheenRoughnessMap.channel),specularMapUv:ot&&_(M.specularMap.channel),specularColorMapUv:et&&_(M.specularColorMap.channel),specularIntensityMapUv:st&&_(M.specularIntensityMap.channel),transmissionMapUv:P&&_(M.transmissionMap.channel),thicknessMapUv:Y&&_(M.thicknessMap.channel),alphaMapUv:H&&_(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Nt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(me||H),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Wt,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:kt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:Zt&&M.emissiveMap.isVideoTexture===!0&&Me.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===Cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:vt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&M.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)v.push(T),v.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(v,M),w(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const v=g[M.type];let T;if(v){const U=li[v];T=Fg.clone(U.uniforms)}else T=M.uniforms;return T}function R(M,v){let T;for(let U=0,N=h.length;U<N;U++){const k=h[U];if(k.cacheKey===v){T=k,++T.usedTimes;break}}return T===void 0&&(T=new jx(n,v,M,o),h.push(T)),T}function E(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function tM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function eM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pu(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d,u,f,g,_,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=r(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=r(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||eM),i.length>1&&i.sort(u||fu),s.length>1&&s.sort(u||fu)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function nM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new pu,n.set(i,[r])):s>=o.length?(r=new pu,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function iM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ne};break;case"SpotLight":e={position:new F,direction:new F,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function sM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let oM=0;function rM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function aM(n){const t=new iM,e=sM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,o=new fe,r=new fe;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,w=0,x=0,R=0,E=0,A=0;c.sort(rM);for(let M=0,v=c.length;M<v;M++){const T=c[M],U=T.color,N=T.intensity,k=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=U.r*N,d+=U.g*N,u+=U.b*N;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],N);A++}else if(T.isDirectionalLight){const B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,W=e.get(T);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=T.shadow.matrix,y++}i.directional[f]=B,f++}else if(T.isSpotLight){const B=t.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(U).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[_]=B;const j=T.shadow;if(T.map&&(i.spotLightMap[R]=T.map,R++,j.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[_]=j.matrix,T.castShadow){const W=e.get(T);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=L,x++}_++}else if(T.isRectAreaLight){const B=t.get(T);B.color.copy(U).multiplyScalar(N),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=B,m++}else if(T.isPointLight){const B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){const j=T.shadow,W=e.get(T);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=T.shadow.matrix,w++}i.point[g]=B,g++}else if(T.isHemisphereLight){const B=t.get(T);B.skyColor.copy(T.color).multiplyScalar(N),B.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=A,i.version=oM++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const w=c[p];if(w.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(w.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(w.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function mu(n){const t=new aM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function lM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new mu(n),t.set(s,[a])):o>=r.length?(a=new mu(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class cM extends Gr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hM extends Gr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`;function fM(n,t,e){let i=new zh;const s=new gt,o=new gt,r=new We,a=new cM({depthPacking:og}),l=new hM,c={},h=e.maxTextureSize,d={[ki]:Cn,[Cn]:ki,[An]:An},u=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:dM,fragmentShader:uM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new pn;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),U=n.state;U.setBlending(hs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==Ci&&this.type===Ci,k=p===Ci&&this.type!==Ci;for(let L=0,B=E.length;L<B;L++){const j=E[L],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ct=W.getFrameExtents();if(s.multiply(ct),o.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/ct.x),s.x=o.x*ct.x,W.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/ct.y),s.y=o.y*ct.y,W.mapSize.y=o.y)),W.map===null||N===!0||k===!0){const Et=this.type!==Ci?{minFilter:Bn,magFilter:Bn}:{};W.map!==null&&W.map.dispose(),W.map=new ks(s.x,s.y,Et),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const wt=W.getViewportCount();for(let Et=0;Et<wt;Et++){const kt=W.getViewport(Et);r.set(o.x*kt.x,o.y*kt.y,o.x*kt.z,o.y*kt.w),U.viewport(r),W.updateMatrices(j,Et),i=W.getFrustum(),x(A,I,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Ci&&y(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,v,T)};function y(E,A){const I=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ks(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,I,f,_,null)}function w(E,A,I,M){let v=null;const T=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)v=T;else if(v=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=v.uuid,N=A.uuid;let k=c[U];k===void 0&&(k={},c[U]=k);let L=k[N];L===void 0&&(L=v.clone(),k[N]=L,A.addEventListener("dispose",R)),v=L}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Ci?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=n.properties.get(v);U.light=I}return v}function x(E,A,I,M,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const N=t.update(E),k=E.material;if(Array.isArray(k)){const L=N.groups;for(let B=0,j=L.length;B<j;B++){const W=L[B],ct=k[W.materialIndex];if(ct&&ct.visible){const wt=w(E,ct,M,v);E.onBeforeShadow(n,E,A,I,N,wt,W),n.renderBufferDirect(I,null,N,wt,E,W),E.onAfterShadow(n,E,A,I,N,wt,W)}}}else if(k.visible){const L=w(E,k,M,v);E.onBeforeShadow(n,E,A,I,N,L,null),n.renderBufferDirect(I,null,N,L,E,null),E.onAfterShadow(n,E,A,I,N,L,null)}}const U=E.children;for(let N=0,k=U.length;N<k;N++)x(U[N],A,I,M,v)}function R(E){E.target.removeEventListener("dispose",R);for(const I in c){const M=c[I],v=E.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const pM={[lc]:cc,[hc]:fc,[dc]:pc,[Bo]:uc,[cc]:lc,[fc]:hc,[pc]:dc,[uc]:Bo};function mM(n,t){function e(){let P=!1;const Y=new We;let G=null;const H=new We(0,0,0,0);return{setMask:function(K){G!==K&&!P&&(n.colorMask(K,K,K,K),G=K)},setLocked:function(K){P=K},setClear:function(K,nt,vt,it,Gt){Gt===!0&&(K*=it,nt*=it,vt*=it),Y.set(K,nt,vt,it),H.equals(Y)===!1&&(n.clearColor(K,nt,vt,it),H.copy(Y))},reset:function(){P=!1,G=null,H.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,G=null,H=null,K=null;return{setReversed:function(nt){if(Y!==nt){const vt=t.get("EXT_clip_control");Y?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT);const it=K;K=null,this.setClear(it)}Y=nt},getReversed:function(){return Y},setTest:function(nt){nt?_t(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(nt){G!==nt&&!P&&(n.depthMask(nt),G=nt)},setFunc:function(nt){if(Y&&(nt=pM[nt]),H!==nt){switch(nt){case lc:n.depthFunc(n.NEVER);break;case cc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case Bo:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case fc:n.depthFunc(n.GREATER);break;case pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=nt}},setLocked:function(nt){P=nt},setClear:function(nt){K!==nt&&(Y&&(nt=1-nt),n.clearDepth(nt),K=nt)},reset:function(){P=!1,G=null,H=null,K=null,Y=!1}}}function s(){let P=!1,Y=null,G=null,H=null,K=null,nt=null,vt=null,it=null,Gt=null;return{setTest:function(mt){P||(mt?_t(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(mt){Y!==mt&&!P&&(n.stencilMask(mt),Y=mt)},setFunc:function(mt,Tt,$t){(G!==mt||H!==Tt||K!==$t)&&(n.stencilFunc(mt,Tt,$t),G=mt,H=Tt,K=$t)},setOp:function(mt,Tt,$t){(nt!==mt||vt!==Tt||it!==$t)&&(n.stencilOp(mt,Tt,$t),nt=mt,vt=Tt,it=$t)},setLocked:function(mt){P=mt},setClear:function(mt){Gt!==mt&&(n.clearStencil(mt),Gt=mt)},reset:function(){P=!1,Y=null,G=null,H=null,K=null,nt=null,vt=null,it=null,Gt=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,w=null,x=null,R=null,E=null,A=new ne(0,0,0),I=0,M=!1,v=null,T=null,U=null,N=null,k=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let ct=null,wt={};const Et=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),ie=new We().fromArray(Et),Q=new We().fromArray(kt);function ut(P,Y,G,H){const K=new Uint8Array(4),nt=n.createTexture();n.bindTexture(P,nt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<G;vt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,K):n.texImage2D(Y+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,K);return nt}const Ct={};Ct[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(n.DEPTH_TEST),r.setFunc(Bo),ht(!1),Nt(xd),_t(n.CULL_FACE),D(hs);function _t(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Wt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function te(P,Y){return d[P]!==Y?(n.bindFramebuffer(P,Y),d[P]=Y,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Y),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Y),!0):!1}function Jt(P,Y){let G=f,H=!1;if(P){G=u.get(Y),G===void 0&&(G=[],u.set(Y,G));const K=P.textures;if(G.length!==K.length||G[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,vt=K.length;nt<vt;nt++)G[nt]=n.COLOR_ATTACHMENT0+nt;G.length=K.length,H=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,H=!0);H&&n.drawBuffers(G)}function me(P){return g!==P?(n.useProgram(P),g=P,!0):!1}const rt={[Es]:n.FUNC_ADD,[Pm]:n.FUNC_SUBTRACT,[Dm]:n.FUNC_REVERSE_SUBTRACT};rt[Um]=n.MIN,rt[Nm]=n.MAX;const at={[Fm]:n.ZERO,[Om]:n.ONE,[km]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[$m]:n.SRC_ALPHA_SATURATE,[Gm]:n.DST_COLOR,[zm]:n.DST_ALPHA,[Bm]:n.ONE_MINUS_SRC_COLOR,[ac]:n.ONE_MINUS_SRC_ALPHA,[Vm]:n.ONE_MINUS_DST_COLOR,[Hm]:n.ONE_MINUS_DST_ALPHA,[Wm]:n.CONSTANT_COLOR,[Xm]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[Ym]:n.ONE_MINUS_CONSTANT_ALPHA};function D(P,Y,G,H,K,nt,vt,it,Gt,mt){if(P===hs){_===!0&&(Wt(n.BLEND),_=!1);return}if(_===!1&&(_t(n.BLEND),_=!0),P!==Lm){if(P!==m||mt!==M){if((p!==Es||x!==Es)&&(n.blendEquation(n.FUNC_ADD),p=Es,x=Es),mt)switch(P){case Lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Md:n.blendFunc(n.ONE,n.ONE);break;case wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Md:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}y=null,w=null,R=null,E=null,A.set(0,0,0),I=0,m=P,M=mt}return}K=K||Y,nt=nt||G,vt=vt||H,(Y!==p||K!==x)&&(n.blendEquationSeparate(rt[Y],rt[K]),p=Y,x=K),(G!==y||H!==w||nt!==R||vt!==E)&&(n.blendFuncSeparate(at[G],at[H],at[nt],at[vt]),y=G,w=H,R=nt,E=vt),(it.equals(A)===!1||Gt!==I)&&(n.blendColor(it.r,it.g,it.b,Gt),A.copy(it),I=Gt),m=P,M=!1}function Vt(P,Y){P.side===An?Wt(n.CULL_FACE):_t(n.CULL_FACE);let G=P.side===Cn;Y&&(G=!G),ht(G),P.blending===Lo&&P.transparent===!1?D(hs):D(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),o.setMask(P.colorWrite);const H=P.stencilWrite;a.setTest(H),H&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Zt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(P){v!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),v=P)}function Nt(P){P!==Cm?(_t(n.CULL_FACE),P!==T&&(P===xd?n.cullFace(n.BACK):P===Im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),T=P}function xt(P){P!==U&&(B&&n.lineWidth(P),U=P)}function Zt(P,Y,G){P?(_t(n.POLYGON_OFFSET_FILL),(N!==Y||k!==G)&&(n.polygonOffset(Y,G),N=Y,k=G)):Wt(n.POLYGON_OFFSET_FILL)}function It(P){P?_t(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function C(P){P===void 0&&(P=n.TEXTURE0+L-1),ct!==P&&(n.activeTexture(P),ct=P)}function S(P,Y,G){G===void 0&&(ct===null?G=n.TEXTURE0+L-1:G=ct);let H=wt[G];H===void 0&&(H={type:void 0,texture:void 0},wt[G]=H),(H.type!==P||H.texture!==Y)&&(ct!==G&&(n.activeTexture(G),ct=G),n.bindTexture(P,Y||Ct[P]),H.type=P,H.texture=Y)}function $(){const P=wt[ct];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function zt(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ot(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Qt(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(P){ie.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ie.copy(P))}function J(P){Q.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Q.copy(P))}function ot(P,Y){let G=c.get(Y);G===void 0&&(G=new WeakMap,c.set(Y,G));let H=G.get(P);H===void 0&&(H=n.getUniformBlockIndex(Y,P.name),G.set(P,H))}function et(P,Y){const H=c.get(Y).get(P);l.get(Y)!==H&&(n.uniformBlockBinding(Y,H,P.__bindingPointIndex),l.set(Y,H))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,wt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,w=null,x=null,R=null,E=null,A=new ne(0,0,0),I=0,M=!1,v=null,T=null,U=null,N=null,k=null,ie.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:_t,disable:Wt,bindFramebuffer:te,drawBuffers:Jt,useProgram:me,setBlending:D,setMaterial:Vt,setFlipSided:ht,setCullFace:Nt,setLineWidth:xt,setPolygonOffset:Zt,setScissorTest:It,activeTexture:C,bindTexture:S,unbindTexture:$,compressedTexImage2D:Z,compressedTexImage3D:lt,texImage2D:Ot,texImage3D:Qt,updateUBOMapping:ot,uniformBlockBinding:et,texStorage2D:ce,texStorage3D:pt,texSubImage2D:tt,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:Lt,scissor:q,viewport:J,reset:st}}function gu(n,t,e,i){const s=gM(i);switch(e){case If:return n*t;case Pf:return n*t;case Df:return n*t*2;case Uh:return n*t/s.components*s.byteLength;case Nh:return n*t/s.components*s.byteLength;case Uf:return n*t*2/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case Lf:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case Oh:return n*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:case wc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case Mc:return Math.max(n,8)*Math.max(t,8)/2;case yc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ia:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nf:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gM(n){switch(n){case Bi:case Af:return{byteLength:1,components:1};case Tr:case Rf:case zr:return{byteLength:2,components:1};case Ph:case Dh:return{byteLength:2,components:4};case Os:case Lh:case pi:return{byteLength:4,components:1};case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function _M(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Ha("canvas")}function _(C,S,$){let Z=1;const lt=It(C);if((lt.width>$||lt.height>$)&&(Z=$/Math.max(lt.width,lt.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const tt=Math.floor(Z*lt.width),zt=Math.floor(Z*lt.height);d===void 0&&(d=g(tt,zt));const St=S?g(tt,zt):d;return St.width=tt,St.height=zt,St.getContext("2d").drawImage(C,0,0,tt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+tt+"x"+zt+")."),St}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,S,$,Z,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=S;if(S===n.RED&&($===n.FLOAT&&(tt=n.R32F),$===n.HALF_FLOAT&&(tt=n.R16F),$===n.UNSIGNED_BYTE&&(tt=n.R8)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(tt=n.R8UI),$===n.UNSIGNED_SHORT&&(tt=n.R16UI),$===n.UNSIGNED_INT&&(tt=n.R32UI),$===n.BYTE&&(tt=n.R8I),$===n.SHORT&&(tt=n.R16I),$===n.INT&&(tt=n.R32I)),S===n.RG&&($===n.FLOAT&&(tt=n.RG32F),$===n.HALF_FLOAT&&(tt=n.RG16F),$===n.UNSIGNED_BYTE&&(tt=n.RG8)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(tt=n.RG8UI),$===n.UNSIGNED_SHORT&&(tt=n.RG16UI),$===n.UNSIGNED_INT&&(tt=n.RG32UI),$===n.BYTE&&(tt=n.RG8I),$===n.SHORT&&(tt=n.RG16I),$===n.INT&&(tt=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),$===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),$===n.UNSIGNED_INT&&(tt=n.RGB32UI),$===n.BYTE&&(tt=n.RGB8I),$===n.SHORT&&(tt=n.RGB16I),$===n.INT&&(tt=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),$===n.UNSIGNED_INT&&(tt=n.RGBA32UI),$===n.BYTE&&(tt=n.RGBA8I),$===n.SHORT&&(tt=n.RGBA16I),$===n.INT&&(tt=n.RGBA32I)),S===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),S===n.RGBA){const zt=lt?rl:Me.getTransfer(Z);$===n.FLOAT&&(tt=n.RGBA32F),$===n.HALF_FLOAT&&(tt=n.RGBA16F),$===n.UNSIGNED_BYTE&&(tt=zt===Re?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,S){let $;return C?S===null||S===Os||S===Go?$=n.DEPTH24_STENCIL8:S===pi?$=n.DEPTH32F_STENCIL8:S===Tr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Os||S===Go?$=n.DEPTH_COMPONENT24:S===pi?$=n.DEPTH_COMPONENT32F:S===Tr&&($=n.DEPTH_COMPONENT16),$}function R(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==fi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&h.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),v(S)}function I(C){const S=i.get(C);if(S.__webglInit===void 0)return;const $=C.source,Z=u.get($);if(Z){const lt=Z[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(C),Object.keys(Z).length===0&&u.delete($)}i.remove(C)}function M(C){const S=i.get(C);n.deleteTexture(S.__webglTexture);const $=C.source,Z=u.get($);delete Z[S.__cacheKey],r.memory.textures--}function v(C){const S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let lt=0;lt<S.__webglFramebuffer[Z].length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[Z][lt]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const $=C.textures;for(let Z=0,lt=$.length;Z<lt;Z++){const tt=i.get($[Z]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),r.memory.textures--),i.remove($[Z])}i.remove(C)}let T=0;function U(){T=0}function N(){const C=T;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),T+=1,C}function k(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function L(C,S){const $=i.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q($,C,S);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function B(C,S){const $=i.get(C);if(C.version>0&&$.__version!==C.version){Q($,C,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function j(C,S){const $=i.get(C);if(C.version>0&&$.__version!==C.version){Q($,C,S);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function W(C,S){const $=i.get(C);if(C.version>0&&$.__version!==C.version){ut($,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}const ct={[Wn]:n.REPEAT,[Cs]:n.CLAMP_TO_EDGE,[_c]:n.MIRRORED_REPEAT},wt={[Bn]:n.NEAREST,[ig]:n.NEAREST_MIPMAP_NEAREST,[Wr]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},Et={[ag]:n.NEVER,[fg]:n.ALWAYS,[lg]:n.LESS,[Of]:n.LEQUAL,[cg]:n.EQUAL,[ug]:n.GEQUAL,[hg]:n.GREATER,[dg]:n.NOTEQUAL};function kt(C,S){if(S.type===pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fi||S.magFilter===_l||S.magFilter===Wr||S.magFilter===Is||S.minFilter===fi||S.minFilter===_l||S.minFilter===Wr||S.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,wt[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,wt[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bn||S.minFilter!==Wr&&S.minFilter!==Is||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const Z=S.source;let lt=u.get(Z);lt===void 0&&(lt={},u.set(Z,lt));const tt=k(S);if(tt!==C.__cacheKey){lt[tt]===void 0&&(lt[tt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,$=!0),lt[tt].usedTimes++;const zt=lt[C.__cacheKey];zt!==void 0&&(lt[C.__cacheKey].usedTimes--,zt.usedTimes===0&&M(S)),C.__cacheKey=tt,C.__webglTexture=lt[tt].texture}return $}function Q(C,S,$){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);const lt=ie(C,S),tt=S.source;e.bindTexture(Z,C.__webglTexture,n.TEXTURE0+$);const zt=i.get(tt);if(tt.version!==zt.__version||lt===!0){e.activeTexture(n.TEXTURE0+$);const St=Me.getPrimaries(Me.workingColorSpace),Lt=S.colorSpace===rs?null:Me.getPrimaries(S.colorSpace),ce=S.colorSpace===rs||St===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let pt=_(S.image,!1,s.maxTextureSize);pt=Zt(S,pt);const Ot=o.convert(S.format,S.colorSpace),Qt=o.convert(S.type);let q=w(S.internalFormat,Ot,Qt,S.colorSpace,S.isVideoTexture);kt(Z,S);let J;const ot=S.mipmaps,et=S.isVideoTexture!==!0,st=zt.__version===void 0||lt===!0,P=tt.dataReady,Y=R(S,pt);if(S.isDepthTexture)q=x(S.format===Vo,S.type),st&&(et?e.texStorage2D(n.TEXTURE_2D,1,q,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,q,pt.width,pt.height,0,Ot,Qt,null));else if(S.isDataTexture)if(ot.length>0){et&&st&&e.texStorage2D(n.TEXTURE_2D,Y,q,ot[0].width,ot[0].height);for(let G=0,H=ot.length;G<H;G++)J=ot[G],et?P&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,J.width,J.height,Ot,Qt,J.data):e.texImage2D(n.TEXTURE_2D,G,q,J.width,J.height,0,Ot,Qt,J.data);S.generateMipmaps=!1}else et?(st&&e.texStorage2D(n.TEXTURE_2D,Y,q,pt.width,pt.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt.width,pt.height,Ot,Qt,pt.data)):e.texImage2D(n.TEXTURE_2D,0,q,pt.width,pt.height,0,Ot,Qt,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){et&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,q,ot[0].width,ot[0].height,pt.depth);for(let G=0,H=ot.length;G<H;G++)if(J=ot[G],S.format!==ii)if(Ot!==null)if(et){if(P)if(S.layerUpdates.size>0){const K=gu(J.width,J.height,S.format,S.type);for(const nt of S.layerUpdates){const vt=J.data.subarray(nt*K/J.data.BYTES_PER_ELEMENT,(nt+1)*K/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,nt,J.width,J.height,1,Ot,vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,J.width,J.height,pt.depth,Ot,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,q,J.width,J.height,pt.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,J.width,J.height,pt.depth,Ot,Qt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,G,q,J.width,J.height,pt.depth,0,Ot,Qt,J.data)}else{et&&st&&e.texStorage2D(n.TEXTURE_2D,Y,q,ot[0].width,ot[0].height);for(let G=0,H=ot.length;G<H;G++)J=ot[G],S.format!==ii?Ot!==null?et?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,J.width,J.height,Ot,J.data):e.compressedTexImage2D(n.TEXTURE_2D,G,q,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?P&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,J.width,J.height,Ot,Qt,J.data):e.texImage2D(n.TEXTURE_2D,G,q,J.width,J.height,0,Ot,Qt,J.data)}else if(S.isDataArrayTexture)if(et){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,q,pt.width,pt.height,pt.depth),P)if(S.layerUpdates.size>0){const G=gu(pt.width,pt.height,S.format,S.type);for(const H of S.layerUpdates){const K=pt.data.subarray(H*G/pt.data.BYTES_PER_ELEMENT,(H+1)*G/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,H,pt.width,pt.height,1,Ot,Qt,K)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ot,Qt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,pt.width,pt.height,pt.depth,0,Ot,Qt,pt.data);else if(S.isData3DTexture)et?(st&&e.texStorage3D(n.TEXTURE_3D,Y,q,pt.width,pt.height,pt.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ot,Qt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,q,pt.width,pt.height,pt.depth,0,Ot,Qt,pt.data);else if(S.isFramebufferTexture){if(st)if(et)e.texStorage2D(n.TEXTURE_2D,Y,q,pt.width,pt.height);else{let G=pt.width,H=pt.height;for(let K=0;K<Y;K++)e.texImage2D(n.TEXTURE_2D,K,q,G,H,0,Ot,Qt,null),G>>=1,H>>=1}}else if(ot.length>0){if(et&&st){const G=It(ot[0]);e.texStorage2D(n.TEXTURE_2D,Y,q,G.width,G.height)}for(let G=0,H=ot.length;G<H;G++)J=ot[G],et?P&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,Ot,Qt,J):e.texImage2D(n.TEXTURE_2D,G,q,Ot,Qt,J);S.generateMipmaps=!1}else if(et){if(st){const G=It(pt);e.texStorage2D(n.TEXTURE_2D,Y,q,G.width,G.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,Qt,pt)}else e.texImage2D(n.TEXTURE_2D,0,q,Ot,Qt,pt);m(S)&&p(Z),zt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ut(C,S,$){if(S.image.length!==6)return;const Z=ie(C,S),lt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+$);const tt=i.get(lt);if(lt.version!==tt.__version||Z===!0){e.activeTexture(n.TEXTURE0+$);const zt=Me.getPrimaries(Me.workingColorSpace),St=S.colorSpace===rs?null:Me.getPrimaries(S.colorSpace),Lt=S.colorSpace===rs||zt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const ce=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,Ot=[];for(let H=0;H<6;H++)!ce&&!pt?Ot[H]=_(S.image[H],!0,s.maxCubemapSize):Ot[H]=pt?S.image[H].image:S.image[H],Ot[H]=Zt(S,Ot[H]);const Qt=Ot[0],q=o.convert(S.format,S.colorSpace),J=o.convert(S.type),ot=w(S.internalFormat,q,J,S.colorSpace),et=S.isVideoTexture!==!0,st=tt.__version===void 0||Z===!0,P=lt.dataReady;let Y=R(S,Qt);kt(n.TEXTURE_CUBE_MAP,S);let G;if(ce){et&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ot,Qt.width,Qt.height);for(let H=0;H<6;H++){G=Ot[H].mipmaps;for(let K=0;K<G.length;K++){const nt=G[K];S.format!==ii?q!==null?et?P&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,0,0,nt.width,nt.height,q,nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,ot,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,0,0,nt.width,nt.height,q,J,nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K,ot,nt.width,nt.height,0,q,J,nt.data)}}}else{if(G=S.mipmaps,et&&st){G.length>0&&Y++;const H=It(Ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ot,H.width,H.height)}for(let H=0;H<6;H++)if(pt){et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Ot[H].width,Ot[H].height,q,J,Ot[H].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,ot,Ot[H].width,Ot[H].height,0,q,J,Ot[H].data);for(let K=0;K<G.length;K++){const vt=G[K].image[H].image;et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,0,0,vt.width,vt.height,q,J,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,ot,vt.width,vt.height,0,q,J,vt.data)}}else{et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,q,J,Ot[H]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,ot,q,J,Ot[H]);for(let K=0;K<G.length;K++){const nt=G[K];et?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,0,0,q,J,nt.image[H]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,K+1,ot,q,J,nt.image[H])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),tt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ct(C,S,$,Z,lt,tt){const zt=o.convert($.format,$.colorSpace),St=o.convert($.type),Lt=w($.internalFormat,zt,St,$.colorSpace),ce=i.get(S),pt=i.get($);if(pt.__renderTarget=S,!ce.__hasExternalTextures){const Ot=Math.max(1,S.width>>tt),Qt=Math.max(1,S.height>>tt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,tt,Lt,Ot,Qt,S.depth,0,zt,St,null):e.texImage2D(lt,tt,Lt,Ot,Qt,0,zt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Nt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,lt,pt.__webglTexture,0,ht(S)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,lt,pt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(C,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){const Z=S.depthTexture,lt=Z&&Z.isDepthTexture?Z.type:null,tt=x(S.stencilBuffer,lt),zt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=ht(S);Nt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,tt,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,C)}else{const Z=S.textures;for(let lt=0;lt<Z.length;lt++){const tt=Z[lt],zt=o.convert(tt.format,tt.colorSpace),St=o.convert(tt.type),Lt=w(tt.internalFormat,zt,St,tt.colorSpace),ce=ht(S);$&&Nt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Lt,S.width,S.height):Nt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Lt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);const lt=Z.__webglTexture,tt=ht(S);if(S.depthTexture.format===Po)Nt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(S.depthTexture.format===Vo)Nt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function te(C){const S=i.get(C),$=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",lt)};Z.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=Z}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Wt(S.__webglFramebuffer,C)}else if($){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),_t(S.__webglDepthbuffer[Z],C,!1);else{const lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),_t(S.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,S,$){const Z=i.get(C);S!==void 0&&Ct(Z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&te(C)}function me(C){const S=C.texture,$=i.get(C),Z=i.get(S);C.addEventListener("dispose",A);const lt=C.textures,tt=C.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,r.memory.textures++),tt){$.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[St]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)$.__webglFramebuffer[St][Lt]=n.createFramebuffer()}else $.__webglFramebuffer[St]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)$.__webglFramebuffer[St]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(zt)for(let St=0,Lt=lt.length;St<Lt;St++){const ce=i.get(lt[St]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&Nt(C)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let St=0;St<lt.length;St++){const Lt=lt[St];$.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[St]);const ce=o.convert(Lt.format,Lt.colorSpace),pt=o.convert(Lt.type),Ot=w(Lt.internalFormat,ce,pt,Lt.colorSpace,C.isXRRenderTarget===!0),Qt=ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Ot,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,$.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),_t($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),kt(n.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)Ct($.__webglFramebuffer[St][Lt],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt);else Ct($.__webglFramebuffer[St],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let St=0,Lt=lt.length;St<Lt;St++){const ce=lt[St],pt=i.get(ce);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture),kt(n.TEXTURE_2D,ce),Ct($.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),m(ce)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,Z.__webglTexture),kt(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)Ct($.__webglFramebuffer[Lt],C,S,n.COLOR_ATTACHMENT0,St,Lt);else Ct($.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,St,0);m(S)&&p(St),e.unbindTexture()}C.depthBuffer&&te(C)}function rt(C){const S=C.textures;for(let $=0,Z=S.length;$<Z;$++){const lt=S[$];if(m(lt)){const tt=y(C),zt=i.get(lt).__webglTexture;e.bindTexture(tt,zt),p(tt),e.unbindTexture()}}}const at=[],D=[];function Vt(C){if(C.samples>0){if(Nt(C)===!1){const S=C.textures,$=C.width,Z=C.height;let lt=n.COLOR_BUFFER_BIT;const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(C),St=S.length>1;if(St)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);const ce=i.get(S[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,$,Z,0,0,$,Z,lt,n.NEAREST),l===!0&&(at.length=0,D.length=0,at.push(n.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push(tt),D.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);const ce=i.get(S[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ce,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function Nt(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(C){const S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Zt(C,S){const $=C.colorSpace,Z=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Ko&&$!==rs&&(Me.getTransfer($)===Re?(Z!==ii||lt!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Nt}function vM(n,t){function e(i,s=rs){let o;const r=Me.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.BYTE;if(i===Rf)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===Lh)return n.INT;if(i===Os)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===zr)return n.HALF_FLOAT;if(i===If)return n.ALPHA;if(i===Lf)return n.RGB;if(i===ii)return n.RGBA;if(i===Pf)return n.LUMINANCE;if(i===Df)return n.LUMINANCE_ALPHA;if(i===Po)return n.DEPTH_COMPONENT;if(i===Vo)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Nh)return n.RED_INTEGER;if(i===Uf)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Oh)return n.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ra||i===Ca)if(r===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===xc||i===Mc||i===wc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===Sc||i===bc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===yc||i===Sc)return r===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===bc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Ic||i===Lc||i===Pc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===kc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ec)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ia||i===Bc||i===zc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Ia)return r===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nf||i===Hc||i===Gc||i===Vc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ia)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class xM extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ci extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MM={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(MM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ms({vertexShader:wM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new al(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bM extends Xs{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new SM,m=e.getContextAttributes();let p=null,y=null;const w=[],x=[],R=new gt;let E=null;const A=new $n;A.viewport=new We;const I=new $n;I.viewport=new We;const M=[A,I],v=new xM;let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ut=w[Q];return ut===void 0&&(ut=new Wl,w[Q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Q){let ut=w[Q];return ut===void 0&&(ut=new Wl,w[Q]=ut),ut.getGripSpace()},this.getHand=function(Q){let ut=w[Q];return ut===void 0&&(ut=new Wl,w[Q]=ut),ut.getHandSpace()};function N(Q){const ut=x.indexOf(Q.inputSource);if(ut===-1)return;const Ct=w[ut];Ct!==void 0&&(Ct.update(Q.inputSource,Q.frame,c||r),Ct.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<w.length;Q++){const ut=x[Q];ut!==null&&(x[Q]=null,w[Q].disconnect(ut))}T=null,U=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,y=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ks(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,Ct=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Vo:Po,Ct=m.stencil?Go:Os);const Wt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:o};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ks(u.textureWidth,u.textureHeight,{format:ii,type:Bi,depthTexture:new jf(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(Q){for(let ut=0;ut<Q.removed.length;ut++){const Ct=Q.removed[ut],_t=x.indexOf(Ct);_t>=0&&(x[_t]=null,w[_t].disconnect(Ct))}for(let ut=0;ut<Q.added.length;ut++){const Ct=Q.added[ut];let _t=x.indexOf(Ct);if(_t===-1){for(let te=0;te<w.length;te++)if(te>=x.length){x.push(Ct),_t=te;break}else if(x[te]===null){x[te]=Ct,_t=te;break}if(_t===-1)break}const Wt=w[_t];Wt&&Wt.connect(Ct)}}const B=new F,j=new F;function W(Q,ut,Ct){B.setFromMatrixPosition(ut.matrixWorld),j.setFromMatrixPosition(Ct.matrixWorld);const _t=B.distanceTo(j),Wt=ut.projectionMatrix.elements,te=Ct.projectionMatrix.elements,Jt=Wt[14]/(Wt[10]-1),me=Wt[14]/(Wt[10]+1),rt=(Wt[9]+1)/Wt[5],at=(Wt[9]-1)/Wt[5],D=(Wt[8]-1)/Wt[0],Vt=(te[8]+1)/te[0],ht=Jt*D,Nt=Jt*Vt,xt=_t/(-D+Vt),Zt=xt*-D;if(ut.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Zt),Q.translateZ(xt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Wt[10]===-1)Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const It=Jt+xt,C=me+xt,S=ht-Zt,$=Nt+(_t-Zt),Z=rt*me/C*It,lt=at*me/C*It;Q.projectionMatrix.makePerspective(S,$,Z,lt,It,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,ut){ut===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ut.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ut=Q.near,Ct=Q.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(Ct=_.depthFar)),v.near=I.near=A.near=ut,v.far=I.far=A.far=Ct,(T!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,U=v.far),A.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,v.layers.mask=A.layers.mask|I.layers.mask;const _t=Q.parent,Wt=v.cameras;ct(v,_t);for(let te=0;te<Wt.length;te++)ct(Wt[te],_t);Wt.length===2?W(v,A,I):v.projectionMatrix.copy(A.projectionMatrix),wt(Q,v,_t)};function wt(Q,ut,Ct){Ct===null?Q.matrix.copy(ut.matrixWorld):(Q.matrix.copy(Ct.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ut.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=$c*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Et=null;function kt(Q,ut){if(h=ut.getViewerPose(c||r),g=ut,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let _t=!1;Ct.length!==v.cameras.length&&(v.cameras.length=0,_t=!0);for(let te=0;te<Ct.length;te++){const Jt=Ct[te];let me=null;if(f!==null)me=f.getViewport(Jt);else{const at=d.getViewSubImage(u,Jt);me=at.viewport,te===0&&(t.setRenderTargetTextures(y,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let rt=M[te];rt===void 0&&(rt=new $n,rt.layers.enable(te),rt.viewport=new We,M[te]=rt),rt.matrix.fromArray(Jt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Jt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(me.x,me.y,me.width,me.height),te===0&&(v.matrix.copy(rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_t===!0&&v.cameras.push(rt)}const Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")){const te=d.getDepthInformation(Ct[0]);te&&te.isValid&&te.texture&&_.init(t,te,s.renderState)}}for(let Ct=0;Ct<w.length;Ct++){const _t=x[Ct],Wt=w[Ct];_t!==null&&Wt!==void 0&&Wt.update(_t,ut,c||r)}Et&&Et(Q,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),g=null}const ie=new qf;ie.setAnimationLoop(kt),this.setAnimationLoop=function(Q){Et=Q},this.dispose=function(){}}}const ys=new Mi,EM=new fe;function TM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),w=y.envMap,x=y.envMapRotation;w&&(m.envMap.value=w,ys.copy(x),ys.x*=-1,ys.y*=-1,ys.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(ys)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const x=w.program;i.uniformBlockBinding(y,x)}function c(y,w){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));const R=w.program;i.updateUBOMapping(y,R);const E=t.render.frame;o[y.id]!==E&&(u(y),o[y.id]=E)}function h(y){const w=d();y.__bindingPointIndex=w;const x=n.createBuffer(),R=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const w=s[y.id],x=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,A=x.length;E<A;E++){const I=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,v=I.length;M<v;M++){const T=I[M];if(f(T,E,M,R)===!0){const U=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let L=0;L<N.length;L++){const B=N[L],j=_(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+k,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,w,x,R){const E=y.value,A=w+"_"+x;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{const I=R[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(y){const w=y.uniforms;let x=0;const R=16;for(let A=0,I=w.length;A<I;A++){const M=Array.isArray(w[A])?w[A]:[w[A]];for(let v=0,T=M.length;v<T;v++){const U=M[v],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,L=N.length;k<L;k++){const B=N[k],j=_(B),W=x%R,ct=W%j.boundary,wt=W+ct;x+=ct,wt!==0&&R-wt<j.storage&&(x+=R-wt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=j.storage}}}const E=x%R;return E>0&&(x+=R-E),y.__size=x,y.__cache={},this}function _(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){const w=y.target;w.removeEventListener("dispose",m);const x=r.indexOf(w.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class RM{constructor(t={}){const{canvas:e=gg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=ds,this.toneMappingExposure=1;const x=this;let R=!1,E=0,A=0,I=null,M=-1,v=null;const T=new We,U=new We;let N=null;const k=new ne(0);let L=0,B=e.width,j=e.height,W=1,ct=null,wt=null;const Et=new We(0,0,B,j),kt=new We(0,0,B,j);let ie=!1;const Q=new zh;let ut=!1,Ct=!1;const _t=new fe,Wt=new fe,te=new F,Jt=new We,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function at(){return I===null?W:1}let D=i;function Vt(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ih}`),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){const O="webgl2";if(D=Vt(O,b),D===null)throw Vt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ht,Nt,xt,Zt,It,C,S,$,Z,lt,tt,zt,St,Lt,ce,pt,Ot,Qt,q,J,ot,et,st,P;function Y(){ht=new Dv(D),ht.init(),et=new vM(D,ht),Nt=new Av(D,ht,t,et),xt=new mM(D,ht),Nt.reverseDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),Zt=new Fv(D),It=new tM,C=new _M(D,ht,xt,It,Nt,et,Zt),S=new Cv(x),$=new Pv(x),Z=new Vg(D),st=new Ev(D,Z),lt=new Uv(D,Z,Zt,st),tt=new kv(D,lt,Z,Zt),q=new Ov(D,Nt,C),pt=new Rv(It),zt=new Qx(x,S,$,ht,Nt,st,pt),St=new TM(x,It),Lt=new nM,ce=new lM(ht),Qt=new bv(x,S,$,xt,tt,f,l),Ot=new fM(x,tt,Nt),P=new AM(D,Zt,Nt,xt),J=new Tv(D,ht,Zt),ot=new Nv(D,ht,Zt),Zt.programs=zt.programs,x.capabilities=Nt,x.extensions=ht,x.properties=It,x.renderLists=Lt,x.shadowMap=Ot,x.state=xt,x.info=Zt}Y();const G=new bM(x,D);this.xr=G,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(B,j,!1))},this.getSize=function(b){return b.set(B,j)},this.setSize=function(b,O,V=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,j=O,e.width=Math.floor(b*W),e.height=Math.floor(O*W),V===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(B*W,j*W).floor()},this.setDrawingBufferSize=function(b,O,V){B=b,j=O,W=V,e.width=Math.floor(b*V),e.height=Math.floor(O*V),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,O,V,X){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,O,V,X),xt.viewport(T.copy(Et).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(kt)},this.setScissor=function(b,O,V,X){b.isVector4?kt.set(b.x,b.y,b.z,b.w):kt.set(b,O,V,X),xt.scissor(U.copy(kt).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(b){xt.setScissorTest(ie=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){wt=b},this.getClearColor=function(b){return b.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(b=!0,O=!0,V=!0){let X=0;if(b){let z=!1;if(I!==null){const ft=I.texture.format;z=ft===Oh||ft===Fh||ft===Nh}if(z){const ft=I.texture.type,At=ft===Bi||ft===Os||ft===Tr||ft===Go||ft===Ph||ft===Dh,Bt=Qt.getClearColor(),Ht=Qt.getClearAlpha(),Rt=Bt.r,Ft=Bt.g,Pt=Bt.b;At?(g[0]=Rt,g[1]=Ft,g[2]=Pt,g[3]=Ht,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Rt,_[1]=Ft,_[2]=Pt,_[3]=Ht,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),V&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Lt.dispose(),ce.dispose(),It.dispose(),S.dispose(),$.dispose(),tt.dispose(),st.dispose(),P.dispose(),zt.dispose(),G.dispose(),G.removeEventListener("sessionstart",ee),G.removeEventListener("sessionend",xe),pe.stop()};function H(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=Zt.autoReset,O=Ot.enabled,V=Ot.autoUpdate,X=Ot.needsUpdate,z=Ot.type;Y(),Zt.autoReset=b,Ot.enabled=O,Ot.autoUpdate=V,Ot.needsUpdate=X,Ot.type=z}function nt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function vt(b){const O=b.target;O.removeEventListener("dispose",vt),it(O)}function it(b){Gt(b),It.remove(b)}function Gt(b){const O=It.get(b).programs;O!==void 0&&(O.forEach(function(V){zt.releaseProgram(V)}),b.isShaderMaterial&&zt.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,V,X,z,ft){O===null&&(O=me);const At=z.isMesh&&z.matrixWorld.determinant()<0,Bt=Yt(b,O,V,X,z);xt.setMaterial(X,At);let Ht=V.index,Rt=1;if(X.wireframe===!0){if(Ht=lt.getWireframeAttribute(V),Ht===void 0)return;Rt=2}const Ft=V.drawRange,Pt=V.attributes.position;let Kt=Ft.start*Rt,Se=(Ft.start+Ft.count)*Rt;ft!==null&&(Kt=Math.max(Kt,ft.start*Rt),Se=Math.min(Se,(ft.start+ft.count)*Rt)),Ht!==null?(Kt=Math.max(Kt,0),Se=Math.min(Se,Ht.count)):Pt!=null&&(Kt=Math.max(Kt,0),Se=Math.min(Se,Pt.count));const Te=Se-Kt;if(Te<0||Te===1/0)return;st.setup(z,X,Bt,V,Ht);let Mn,be=J;if(Ht!==null&&(Mn=Z.get(Ht),be=ot,be.setIndex(Mn)),z.isMesh)X.wireframe===!0?(xt.setLineWidth(X.wireframeLinewidth*at()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(z.isLine){let qt=X.linewidth;qt===void 0&&(qt=1),xt.setLineWidth(qt*at()),z.isLineSegments?be.setMode(D.LINES):z.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else z.isPoints?be.setMode(D.POINTS):z.isSprite&&be.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)be.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))be.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const qt=z._multiDrawStarts,yi=z._multiDrawCounts,Ee=z._multiDrawCount,Kn=Ht?Z.get(Ht).bytesPerElement:1,Ks=It.get(X).currentProgram.getUniforms();for(let Ln=0;Ln<Ee;Ln++)Ks.setValue(D,"_gl_DrawID",Ln),be.render(qt[Ln]/Kn,yi[Ln])}else if(z.isInstancedMesh)be.renderInstances(Kt,Te,z.count);else if(V.isInstancedBufferGeometry){const qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yi=Math.min(V.instanceCount,qt);be.renderInstances(Kt,Te,yi)}else be.render(Kt,Te)};function mt(b,O,V){b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=Cn,b.needsUpdate=!0,dt(b,O,V),b.side=ki,b.needsUpdate=!0,dt(b,O,V),b.side=An):dt(b,O,V)}this.compile=function(b,O,V=null){V===null&&(V=b),p=ce.get(V),p.init(O),w.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==V&&b.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ft=z.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const Bt=ft[At];mt(Bt,V,z),X.add(Bt)}else mt(ft,V,z),X.add(ft)}),w.pop(),p=null,X},this.compileAsync=function(b,O,V=null){const X=this.compile(b,O,V);return new Promise(z=>{function ft(){if(X.forEach(function(At){It.get(At).currentProgram.isReady()&&X.delete(At)}),X.size===0){z(b);return}setTimeout(ft,10)}ht.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Tt=null;function $t(b){Tt&&Tt(b)}function ee(){pe.stop()}function xe(){pe.start()}const pe=new qf;pe.setAnimationLoop($t),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(b){Tt=b,G.setAnimationLoop(b),b===null?pe.stop():pe.start()},G.addEventListener("sessionstart",ee),G.addEventListener("sessionend",xe),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(O),O=G.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,I),p=ce.get(b,w.length),p.init(O),w.push(p),Wt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(Wt),Ct=this.localClippingEnabled,ut=pt.init(this.clippingPlanes,Ct),m=Lt.get(b,y.length),m.init(),y.push(m),G.enabled===!0&&G.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&Ie(ft,O,-1/0,x.sortObjects)}Ie(b,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ct,wt),rt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,rt&&Qt.addToRenderList(m,b),this.info.render.frame++,ut===!0&&pt.beginShadows();const V=p.state.shadowsArray;Ot.render(V,b,O),ut===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ft=O.cameras;if(z.length>0)for(let At=0,Bt=ft.length;At<Bt;At++){const Ht=ft[At];Xt(X,z,b,Ht)}rt&&Qt.render(b);for(let At=0,Bt=ft.length;At<Bt;At++){const Ht=ft[At];_e(m,b,Ht,Ht.viewport)}}else z.length>0&&Xt(X,z,b,O),rt&&Qt.render(b),_e(m,b,O);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,O),st.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],ut===!0&&pt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ie(b,O,V,X){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){X&&Jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Wt);const At=tt.update(b),Bt=b.material;Bt.visible&&m.push(b,At,Bt,V,Jt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){const At=tt.update(b),Bt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Jt.copy(b.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Jt.copy(At.boundingSphere.center)),Jt.applyMatrix4(b.matrixWorld).applyMatrix4(Wt)),Array.isArray(Bt)){const Ht=At.groups;for(let Rt=0,Ft=Ht.length;Rt<Ft;Rt++){const Pt=Ht[Rt],Kt=Bt[Pt.materialIndex];Kt&&Kt.visible&&m.push(b,At,Kt,V,Jt.z,Pt)}}else Bt.visible&&m.push(b,At,Bt,V,Jt.z,null)}}const ft=b.children;for(let At=0,Bt=ft.length;At<Bt;At++)Ie(ft[At],O,V,X)}function _e(b,O,V,X){const z=b.opaque,ft=b.transmissive,At=b.transparent;p.setupLightsView(V),ut===!0&&pt.setGlobalState(x.clippingPlanes,V),X&&xt.viewport(T.copy(X)),z.length>0&&ge(z,O,V),ft.length>0&&ge(ft,O,V),At.length>0&&ge(At,O,V),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Xt(b,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ks(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?zr:Bi,minFilter:Is,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const ft=p.state.transmissionRenderTarget[X.id],At=X.viewport||T;ft.setSize(At.z,At.w);const Bt=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(k),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),rt&&Qt.render(V);const Ht=x.toneMapping;x.toneMapping=ds;const Rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ut===!0&&pt.setGlobalState(x.clippingPlanes,X),ge(b,V,X),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Pt=0,Kt=O.length;Pt<Kt;Pt++){const Se=O[Pt],Te=Se.object,Mn=Se.geometry,be=Se.material,qt=Se.group;if(be.side===An&&Te.layers.test(X.layers)){const yi=be.side;be.side=Cn,be.needsUpdate=!0,ve(Te,V,X,Mn,be,qt),be.side=yi,be.needsUpdate=!0,Ft=!0}}Ft===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}x.setRenderTarget(Bt),x.setClearColor(k,L),Rt!==void 0&&(X.viewport=Rt),x.toneMapping=Ht}function ge(b,O,V){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ft=b.length;z<ft;z++){const At=b[z],Bt=At.object,Ht=At.geometry,Rt=X===null?At.material:X,Ft=At.group;Bt.layers.test(V.layers)&&ve(Bt,O,V,Ht,Rt,Ft)}}function ve(b,O,V,X,z,ft){b.onBeforeRender(x,O,V,X,z,ft),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(x,O,V,X,b,ft),z.transparent===!0&&z.side===An&&z.forceSinglePass===!1?(z.side=Cn,z.needsUpdate=!0,x.renderBufferDirect(V,O,X,z,b,ft),z.side=ki,z.needsUpdate=!0,x.renderBufferDirect(V,O,X,z,b,ft),z.side=An):x.renderBufferDirect(V,O,X,z,b,ft),b.onAfterRender(x,O,V,X,z,ft)}function dt(b,O,V){O.isScene!==!0&&(O=me);const X=It.get(b),z=p.state.lights,ft=p.state.shadowsArray,At=z.state.version,Bt=zt.getParameters(b,z.state,ft,O,V),Ht=zt.getProgramCacheKey(Bt);let Rt=X.programs;X.environment=b.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(b.isMeshStandardMaterial?$:S).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Rt===void 0&&(b.addEventListener("dispose",vt),Rt=new Map,X.programs=Rt);let Ft=Rt.get(Ht);if(Ft!==void 0){if(X.currentProgram===Ft&&X.lightsStateVersion===At)return he(b,Bt),Ft}else Bt.uniforms=zt.getUniforms(b),b.onBeforeCompile(Bt,x),Ft=zt.acquireProgram(Bt,Ht),Rt.set(Ht,Ft),X.uniforms=Bt.uniforms;const Pt=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=pt.uniform),he(b,Bt),X.needsLights=oe(b),X.lightsStateVersion=At,X.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Ft,X.uniformsList=null,Ft}function Mt(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Pa.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function he(b,O){const V=It.get(b);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Yt(b,O,V,X,z){O.isScene!==!0&&(O=me),C.resetTextureUnits();const ft=O.fog,At=X.isMeshStandardMaterial?O.environment:null,Bt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ko,Ht=(X.isMeshStandardMaterial?$:S).get(X.envMap||At),Rt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color;let Te=ds;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Te=x.toneMapping);const Mn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=Mn!==void 0?Mn.length:0,qt=It.get(X),yi=p.state.lights;if(ut===!0&&(Ct===!0||b!==v)){const zn=b===v&&X.id===M;pt.setState(X,b,zn)}let Ee=!1;X.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==yi.state.version||qt.outputColorSpace!==Bt||z.isBatchedMesh&&qt.batching===!1||!z.isBatchedMesh&&qt.batching===!0||z.isBatchedMesh&&qt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&qt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&qt.instancing===!1||!z.isInstancedMesh&&qt.instancing===!0||z.isSkinnedMesh&&qt.skinning===!1||!z.isSkinnedMesh&&qt.skinning===!0||z.isInstancedMesh&&qt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&qt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&qt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&qt.instancingMorph===!1&&z.morphTexture!==null||qt.envMap!==Ht||X.fog===!0&&qt.fog!==ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==pt.numPlanes||qt.numIntersection!==pt.numIntersection)||qt.vertexAlphas!==Rt||qt.vertexTangents!==Ft||qt.morphTargets!==Pt||qt.morphNormals!==Kt||qt.morphColors!==Se||qt.toneMapping!==Te||qt.morphTargetsCount!==be)&&(Ee=!0):(Ee=!0,qt.__version=X.version);let Kn=qt.currentProgram;Ee===!0&&(Kn=dt(X,O,z));let Ks=!1,Ln=!1,tr=!1;const Le=Kn.getUniforms(),ri=qt.uniforms;if(xt.useProgram(Kn.program)&&(Ks=!0,Ln=!0,tr=!0),X.id!==M&&(M=X.id,Ln=!0),Ks||v!==b){xt.buffers.depth.getReversed()?(_t.copy(b.projectionMatrix),vg(_t),xg(_t),Le.setValue(D,"projectionMatrix",_t)):Le.setValue(D,"projectionMatrix",b.projectionMatrix),Le.setValue(D,"viewMatrix",b.matrixWorldInverse);const Hi=Le.map.cameraPosition;Hi!==void 0&&Hi.setValue(D,te.setFromMatrixPosition(b.matrixWorld)),Nt.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Le.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,Ln=!0,tr=!0)}if(z.isSkinnedMesh){Le.setOptional(D,z,"bindMatrix"),Le.setOptional(D,z,"bindMatrixInverse");const zn=z.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Le.setValue(D,"boneTexture",zn.boneTexture,C))}z.isBatchedMesh&&(Le.setOptional(D,z,"batchingTexture"),Le.setValue(D,"batchingTexture",z._matricesTexture,C),Le.setOptional(D,z,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",z._indirectTexture,C),Le.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",z._colorsTexture,C));const er=V.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&q.update(z,V,Kn),(Ln||qt.receiveShadow!==z.receiveShadow)&&(qt.receiveShadow=z.receiveShadow,Le.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ri.envMap.value=Ht,ri.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(ri.envMapIntensity.value=O.environmentIntensity),Ln&&(Le.setValue(D,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&Ut(ri,tr),ft&&X.fog===!0&&St.refreshFogUniforms(ri,ft),St.refreshMaterialUniforms(ri,X,W,j,p.state.transmissionRenderTarget[b.id]),Pa.upload(D,Mt(qt),ri,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Pa.upload(D,Mt(qt),ri,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Le.setValue(D,"center",z.center),Le.setValue(D,"modelViewMatrix",z.modelViewMatrix),Le.setValue(D,"normalMatrix",z.normalMatrix),Le.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const zn=X.uniformsGroups;for(let Hi=0,Gi=zn.length;Hi<Gi;Hi++){const ad=zn[Hi];P.update(ad,Kn),P.bind(ad,Kn)}}return Kn}function Ut(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function oe(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,O,V){It.get(b.texture).__webglTexture=O,It.get(b.depthTexture).__webglTexture=V;const X=It.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const V=It.get(b);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,V=0){I=b,E=O,A=V;let X=!0,z=null,ft=!1,At=!1;if(b){const Ht=It.get(b);if(Ht.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Ht.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(Ht.__hasExternalTextures)C.rebindTextures(b,It.get(b.texture).__webglTexture,It.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Pt=b.depthTexture;if(Ht.__boundDepthTexture!==Pt){if(Pt!==null&&It.has(Pt)&&(b.width!==Pt.image.width||b.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Rt=b.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(At=!0);const Ft=It.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?z=Ft[O][V]:z=Ft[O],ft=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?z=It.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[V]:z=Ft,T.copy(b.viewport),U.copy(b.scissor),N=b.scissorTest}else T.copy(Et).multiplyScalar(W).floor(),U.copy(kt).multiplyScalar(W).floor(),N=ie;if(xt.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&xt.drawBuffers(b,z),xt.viewport(T),xt.scissor(U),xt.setScissorTest(N),ft){const Ht=It.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ht.__webglTexture,V)}else if(At){const Ht=It.get(b.texture),Rt=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,V||0,Rt)}M=-1},this.readRenderTargetPixels=function(b,O,V,X,z,ft,At){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Bt=Bt[At]),Bt){xt.bindFramebuffer(D.FRAMEBUFFER,Bt);try{const Ht=b.texture,Rt=Ht.format,Ft=Ht.type;if(!Nt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-X&&V>=0&&V<=b.height-z&&D.readPixels(O,V,X,z,et.convert(Rt),et.convert(Ft),ft)}finally{const Ht=I!==null?It.get(I).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,O,V,X,z,ft,At){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Bt=Bt[At]),Bt){const Ht=b.texture,Rt=Ht.format,Ft=Ht.type;if(!Nt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-X&&V>=0&&V<=b.height-z){xt.bindFramebuffer(D.FRAMEBUFFER,Bt);const Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(O,V,X,z,et.convert(Rt),et.convert(Ft),0);const Kt=I!==null?It.get(I).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,Kt);const Se=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _g(D,Se,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.deleteBuffer(Pt),D.deleteSync(Se),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,V=0){b.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-V),z=Math.floor(b.image.width*X),ft=Math.floor(b.image.height*X),At=O!==null?O.x:0,Bt=O!==null?O.y:0;C.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,At,Bt,z,ft),xt.unbindTexture()},this.copyTextureToTexture=function(b,O,V=null,X=null,z=0){b.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],O=arguments[2],z=arguments[3]||0,V=null);let ft,At,Bt,Ht,Rt,Ft,Pt,Kt,Se;const Te=b.isCompressedTexture?b.mipmaps[z]:b.image;V!==null?(ft=V.max.x-V.min.x,At=V.max.y-V.min.y,Bt=V.isBox3?V.max.z-V.min.z:1,Ht=V.min.x,Rt=V.min.y,Ft=V.isBox3?V.min.z:0):(ft=Te.width,At=Te.height,Bt=Te.depth||1,Ht=0,Rt=0,Ft=0),X!==null?(Pt=X.x,Kt=X.y,Se=X.z):(Pt=0,Kt=0,Se=0);const Mn=et.convert(O.format),be=et.convert(O.type);let qt;O.isData3DTexture?(C.setTexture3D(O,0),qt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),qt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),qt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const yi=D.getParameter(D.UNPACK_ROW_LENGTH),Ee=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Kn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ks=D.getParameter(D.UNPACK_SKIP_ROWS),Ln=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);const tr=b.isDataArrayTexture||b.isData3DTexture,Le=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const ri=It.get(b),er=It.get(O),zn=It.get(ri.__renderTarget),Hi=It.get(er.__renderTarget);xt.bindFramebuffer(D.READ_FRAMEBUFFER,zn.__webglFramebuffer),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Gi=0;Gi<Bt;Gi++)tr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(b).__webglTexture,z,Ft+Gi),b.isDepthTexture?(Le&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(O).__webglTexture,z,Se+Gi),D.blitFramebuffer(Ht,Rt,ft,At,Pt,Kt,ft,At,D.DEPTH_BUFFER_BIT,D.NEAREST)):Le?D.copyTexSubImage3D(qt,z,Pt,Kt,Se+Gi,Ht,Rt,ft,At):D.copyTexSubImage2D(qt,z,Pt,Kt,Se+Gi,Ht,Rt,ft,At);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Le?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(qt,z,Pt,Kt,Se,ft,At,Bt,Mn,be,Te.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(qt,z,Pt,Kt,Se,ft,At,Bt,Mn,Te.data):D.texSubImage3D(qt,z,Pt,Kt,Se,ft,At,Bt,Mn,be,Te):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Pt,Kt,ft,At,Mn,be,Te.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Pt,Kt,Te.width,Te.height,Mn,Te.data):D.texSubImage2D(D.TEXTURE_2D,z,Pt,Kt,ft,At,Mn,be,Te);D.pixelStorei(D.UNPACK_ROW_LENGTH,yi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Kn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ks),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ln),z===0&&O.generateMipmaps&&D.generateMipmap(qt),xt.unbindTexture()},this.copyTextureToTexture3D=function(b,O,V=null,X=null,z=0){return b.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,b=arguments[2],O=arguments[3],z=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,V,X,z)},this.initRenderTarget=function(b){It.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,xt.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}class Gh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=i}clone(){return new Gh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class CM extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class IM extends fn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Bn,h=Bn,d,u){super(null,r,a,l,c,h,s,o,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _u extends oi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const po=new fe,vu=new fe,ua=[],xu=new qs,LM=new fe,lr=new jt,cr=new Hr;class Xl extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _u(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,LM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),xu.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(xu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),cr.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(i),t.ray.intersectsSphere(cr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,po),vu.multiplyMatrices(i,po),lr.matrixWorld=vu,lr.raycast(t,ua);for(let r=0,a=ua.length;r<a;r++){const l=ua[r];l.instanceId=o,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _u(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new IM(new Float32Array(s*this.count),s,this.count,Uh,pi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vi extends fn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const h=i[s],u=i[s+1]-h,f=(r-h)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new gt:new F);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,s=[],o=[],r=[],a=new F,l=new fe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new F)}o[0]=new F,r[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ln(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ln(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Vh extends wi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class PM extends Vh{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function $h(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const fa=new F,ql=new $h,Yl=new $h,jl=new $h;class DM extends wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(fa.subVectors(s[0],s[1]).add(s[0]),c=fa);const d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(fa.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=fa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ql.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),Yl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),jl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Yl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),jl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ql.calc(l),Yl.calc(l),jl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mu(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function UM(n,t){const e=1-n;return e*e*t}function NM(n,t){return 2*(1-n)*n*t}function FM(n,t){return n*n*t}function yr(n,t,e,i){return UM(n,t)+NM(n,e)+FM(n,i)}function OM(n,t){const e=1-n;return e*e*e*t}function kM(n,t){const e=1-n;return 3*e*e*n*t}function BM(n,t){return 3*(1-n)*n*n*t}function zM(n,t){return n*n*n*t}function Sr(n,t,e,i,s){return OM(n,t)+kM(n,e)+BM(n,i)+zM(n,s)}class tp extends wi{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Sr(t,s.x,o.x,r.x,a.x),Sr(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class HM extends wi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Sr(t,s.x,o.x,r.x,a.x),Sr(t,s.y,o.y,r.y,a.y),Sr(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ep extends wi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class GM extends wi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class np extends wi{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(yr(t,s.x,o.x,r.x),yr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class VM extends wi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(yr(t,s.x,o.x,r.x),yr(t,s.y,o.y,r.y),yr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ip extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Mu(a,l.x,c.x,h.x,d.x),Mu(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var Xc=Object.freeze({__proto__:null,ArcCurve:PM,CatmullRomCurve3:DM,CubicBezierCurve:tp,CubicBezierCurve3:HM,EllipseCurve:Vh,LineCurve:ep,LineCurve3:GM,QuadraticBezierCurve:np,QuadraticBezierCurve3:VM,SplineCurve:ip});class $M extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Xc[s.type]().fromJSON(s))}return this}}class qc extends $M{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ep(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new np(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new tp(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new ip(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new Vh(t,e,i,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wh extends pn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new F,h=new gt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class As extends pn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(f,2));function y(){const x=new F,R=new F;let E=0;const A=(e-t)/i;for(let I=0;I<=o;I++){const M=[],v=I/o,T=v*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,k=N*l+a,L=Math.sin(k),B=Math.cos(k);R.x=T*L,R.y=-v*i+m,R.z=T*B,d.push(R.x,R.y,R.z),x.set(L,A,B).normalize(),u.push(x.x,x.y,x.z),f.push(N,1-v),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<o;M++){const v=_[M][I],T=_[M+1][I],U=_[M+1][I+1],N=_[M][I+1];(t>0||M!==0)&&(h.push(v,T,N),E+=3),(e>0||M!==o-1)&&(h.push(T,U,N),E+=3)}c.addGroup(p,E,0),p+=E}function w(x){const R=g,E=new gt,A=new F;let I=0;const M=x===!0?t:e,v=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;const T=g;for(let U=0;U<=s;U++){const k=U/s*l+a,L=Math.cos(k),B=Math.sin(k);A.x=M*B,A.y=m*v,A.z=M*L,d.push(A.x,A.y,A.z),u.push(0,v,0),E.x=L*.5+.5,E.y=B*.5*v+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){const N=R+U,k=T+U;x===!0?h.push(k,k+1,N):h.push(k+1,k,N),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cl extends qc{constructor(t){super(t),this.uuid=Zo(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new qc().fromJSON(s))}return this}}const WM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=sp(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,u,f;if(i&&(o=KM(n,t,o,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ar(o,r,e,a,l,f,0),r}};function sp(n,t,e,i,s){let o,r;if(s===aw(n,t,e,i)>0)for(o=t;o<e;o+=i)r=wu(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=wu(o,n[o],n[o+1],r);return r&&hl(r,r.next)&&(Cr(r),r=r.next),r}function zs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(hl(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ar(n,t,e,i,s,o,r){if(!n)return;!r&&o&&ew(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?qM(n,i,s,o):XM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Cr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=YM(zs(n),t,e),Ar(n,t,e,i,s,o,2)):r===2&&jM(n,t,e,i,s,o):Ar(zs(n),t,e,i,s,o,1);break}}}function XM(n){const t=n.prev,e=n,i=n.next;if(Ge(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Mo(s,a,o,l,r,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qM(n,t,e,i){const s=n.prev,o=n,r=n.next;if(Ge(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,u=r.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Yc(f,g,t,e,i),y=Yc(_,m,t,e,i);let w=n.prevZ,x=n.nextZ;for(;w&&w.z>=p&&x&&x.z<=y;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==r&&Mo(a,h,l,d,c,u,w.x,w.y)&&Ge(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Mo(a,h,l,d,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==r&&Mo(a,h,l,d,c,u,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Mo(a,h,l,d,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function YM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!hl(s,o)&&op(s,i,i.next,o)&&Rr(s,o)&&Rr(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),Cr(i),Cr(i.next),i=n=o),i=i.next}while(i!==n);return zs(i)}function jM(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&sw(r,a)){let l=rp(r,a);r=zs(r,r.next),l=zs(l,l.next),Ar(r,t,e,i,s,o,0),Ar(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function KM(n,t,e,i){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=sp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(iw(c));for(s.sort(ZM),o=0;o<s.length;o++)e=JM(s[o],e);return e}function ZM(n,t){return n.x-t.x}function JM(n,t){const e=QM(n,t);if(!e)return t;const i=rp(e,n);return zs(i,i.next),zs(e,e.next)}function QM(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Mo(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),Rr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&tw(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function tw(n,t){return Ge(n.prev,n,t.prev)<0&&Ge(t.next,n,n.next)<0}function ew(n,t,e,i){let s=n;do s.z===0&&(s.z=Yc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nw(s)}function nw(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function Yc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function iw(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mo(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function sw(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ow(n,t)&&(Rr(n,t)&&Rr(t,n)&&rw(n,t)&&(Ge(n.prev,n,t.prev)||Ge(n,t.prev,t))||hl(n,t)&&Ge(n.prev,n,n.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function hl(n,t){return n.x===t.x&&n.y===t.y}function op(n,t,e,i){const s=ma(Ge(n,t,e)),o=ma(Ge(n,t,i)),r=ma(Ge(e,i,n)),a=ma(Ge(e,i,t));return!!(s!==o&&r!==a||s===0&&pa(n,e,t)||o===0&&pa(n,i,t)||r===0&&pa(e,n,i)||a===0&&pa(e,t,i))}function pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ma(n){return n>0?1:n<0?-1:0}function ow(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Rr(n,t){return Ge(n.prev,n,n.next)<0?Ge(n,t,n.next)>=0&&Ge(n,n.prev,t)>=0:Ge(n,t,n.prev)<0||Ge(n,n.next,t)<0}function rw(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rp(n,t){const e=new jc(n.i,n.x,n.y),i=new jc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function wu(n,t,e,i){const s=new jc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function aw(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class us{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return us.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];yu(t),Su(i,t);let r=t.length;e.forEach(yu);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Su(i,e[l]);const a=WM.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function yu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Su(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class br extends pn{constructor(t=new cl([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lw;let w,x=!1,R,E,A,I;p&&(w=p.getSpacedPoints(h),x=!0,u=!1,R=p.computeFrenetFrames(h,!1),E=new F,A=new F,I=new F),u||(m=0,f=0,g=0,_=0);const M=a.extractPoints(c);let v=M.shape;const T=M.holes;if(!us.isClockWise(v)){v=v.reverse();for(let rt=0,at=T.length;rt<at;rt++){const D=T[rt];us.isClockWise(D)&&(T[rt]=D.reverse())}}const N=us.triangulateShape(v,T),k=v;for(let rt=0,at=T.length;rt<at;rt++){const D=T[rt];v=v.concat(D)}function L(rt,at,D){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(at,D)}const B=v.length,j=N.length;function W(rt,at,D){let Vt,ht,Nt;const xt=rt.x-at.x,Zt=rt.y-at.y,It=D.x-rt.x,C=D.y-rt.y,S=xt*xt+Zt*Zt,$=xt*C-Zt*It;if(Math.abs($)>Number.EPSILON){const Z=Math.sqrt(S),lt=Math.sqrt(It*It+C*C),tt=at.x-Zt/Z,zt=at.y+xt/Z,St=D.x-C/lt,Lt=D.y+It/lt,ce=((St-tt)*C-(Lt-zt)*It)/(xt*C-Zt*It);Vt=tt+xt*ce-rt.x,ht=zt+Zt*ce-rt.y;const pt=Vt*Vt+ht*ht;if(pt<=2)return new gt(Vt,ht);Nt=Math.sqrt(pt/2)}else{let Z=!1;xt>Number.EPSILON?It>Number.EPSILON&&(Z=!0):xt<-Number.EPSILON?It<-Number.EPSILON&&(Z=!0):Math.sign(Zt)===Math.sign(C)&&(Z=!0),Z?(Vt=-Zt,ht=xt,Nt=Math.sqrt(S)):(Vt=xt,ht=Zt,Nt=Math.sqrt(S/2))}return new gt(Vt/Nt,ht/Nt)}const ct=[];for(let rt=0,at=k.length,D=at-1,Vt=rt+1;rt<at;rt++,D++,Vt++)D===at&&(D=0),Vt===at&&(Vt=0),ct[rt]=W(k[rt],k[D],k[Vt]);const wt=[];let Et,kt=ct.concat();for(let rt=0,at=T.length;rt<at;rt++){const D=T[rt];Et=[];for(let Vt=0,ht=D.length,Nt=ht-1,xt=Vt+1;Vt<ht;Vt++,Nt++,xt++)Nt===ht&&(Nt=0),xt===ht&&(xt=0),Et[Vt]=W(D[Vt],D[Nt],D[xt]);wt.push(Et),kt=kt.concat(Et)}for(let rt=0;rt<m;rt++){const at=rt/m,D=f*Math.cos(at*Math.PI/2),Vt=g*Math.sin(at*Math.PI/2)+_;for(let ht=0,Nt=k.length;ht<Nt;ht++){const xt=L(k[ht],ct[ht],Vt);_t(xt.x,xt.y,-D)}for(let ht=0,Nt=T.length;ht<Nt;ht++){const xt=T[ht];Et=wt[ht];for(let Zt=0,It=xt.length;Zt<It;Zt++){const C=L(xt[Zt],Et[Zt],Vt);_t(C.x,C.y,-D)}}}const ie=g+_;for(let rt=0;rt<B;rt++){const at=u?L(v[rt],kt[rt],ie):v[rt];x?(A.copy(R.normals[0]).multiplyScalar(at.x),E.copy(R.binormals[0]).multiplyScalar(at.y),I.copy(w[0]).add(A).add(E),_t(I.x,I.y,I.z)):_t(at.x,at.y,0)}for(let rt=1;rt<=h;rt++)for(let at=0;at<B;at++){const D=u?L(v[at],kt[at],ie):v[at];x?(A.copy(R.normals[rt]).multiplyScalar(D.x),E.copy(R.binormals[rt]).multiplyScalar(D.y),I.copy(w[rt]).add(A).add(E),_t(I.x,I.y,I.z)):_t(D.x,D.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){const at=rt/m,D=f*Math.cos(at*Math.PI/2),Vt=g*Math.sin(at*Math.PI/2)+_;for(let ht=0,Nt=k.length;ht<Nt;ht++){const xt=L(k[ht],ct[ht],Vt);_t(xt.x,xt.y,d+D)}for(let ht=0,Nt=T.length;ht<Nt;ht++){const xt=T[ht];Et=wt[ht];for(let Zt=0,It=xt.length;Zt<It;Zt++){const C=L(xt[Zt],Et[Zt],Vt);x?_t(C.x,C.y+w[h-1].y,w[h-1].x+D):_t(C.x,C.y,d+D)}}}Q(),ut();function Q(){const rt=s.length/3;if(u){let at=0,D=B*at;for(let Vt=0;Vt<j;Vt++){const ht=N[Vt];Wt(ht[2]+D,ht[1]+D,ht[0]+D)}at=h+m*2,D=B*at;for(let Vt=0;Vt<j;Vt++){const ht=N[Vt];Wt(ht[0]+D,ht[1]+D,ht[2]+D)}}else{for(let at=0;at<j;at++){const D=N[at];Wt(D[2],D[1],D[0])}for(let at=0;at<j;at++){const D=N[at];Wt(D[0]+B*h,D[1]+B*h,D[2]+B*h)}}i.addGroup(rt,s.length/3-rt,0)}function ut(){const rt=s.length/3;let at=0;Ct(k,at),at+=k.length;for(let D=0,Vt=T.length;D<Vt;D++){const ht=T[D];Ct(ht,at),at+=ht.length}i.addGroup(rt,s.length/3-rt,1)}function Ct(rt,at){let D=rt.length;for(;--D>=0;){const Vt=D;let ht=D-1;ht<0&&(ht=rt.length-1);for(let Nt=0,xt=h+m*2;Nt<xt;Nt++){const Zt=B*Nt,It=B*(Nt+1),C=at+Vt+Zt,S=at+ht+Zt,$=at+ht+It,Z=at+Vt+It;te(C,S,$,Z)}}}function _t(rt,at,D){l.push(rt),l.push(at),l.push(D)}function Wt(rt,at,D){Jt(rt),Jt(at),Jt(D);const Vt=s.length/3,ht=y.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);me(ht[0]),me(ht[1]),me(ht[2])}function te(rt,at,D,Vt){Jt(rt),Jt(at),Jt(Vt),Jt(at),Jt(D),Jt(Vt);const ht=s.length/3,Nt=y.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);me(Nt[0]),me(Nt[1]),me(Nt[3]),me(Nt[1]),me(Nt[2]),me(Nt[3])}function Jt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function me(rt){o.push(rt.x),o.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cw(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xc[s.type]().fromJSON(s)),new br(i,t.options)}}const lw={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new gt(o,r),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new gt(r,1-l),new gt(c,1-d),new gt(u,1-g),new gt(_,1-p)]:[new gt(a,1-l),new gt(h,1-d),new gt(f,1-g),new gt(m,1-p)]}};function cw(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xh extends pn{constructor(t=new cl([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(r,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const g=u.holes;us.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];us.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=us.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],w=y[0]+d,x=y[1]+d,R=y[2]+d;i.push(w,x,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return hw(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Xh(i,t.curveSegments)}}function hw(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class wo extends pn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const y=[],w=p/i;let x=0;p===0&&r===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const E=R/e;d.x=-t*Math.cos(s+E*o)*Math.sin(r+w*a),d.y=t*Math.cos(r+w*a),d.z=t*Math.sin(s+E*o)*Math.sin(r+w*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(E+x,1-w),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const w=h[p][y+1],x=h[p][y],R=h[p+1][y],E=h[p+1][y+1];(p!==0||r>0)&&f.push(w,x,E),(p!==i-1||l<Math.PI)&&f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(_,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qh extends pn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new F,d=new F,u=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*o,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(_,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ae extends Gr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ff,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ap extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class dw extends ap{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kl=new fe,bu=new F,Eu=new F;class uw{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zh,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fw extends uw{constructor(){super(new Yf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lp extends ap{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new fw}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Tu=new fe;class pw{constructor(t,e,i=0,s=1/0){this.ray=new kh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Bh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,i=[]){return Kc(t,this,i,e),i.sort(Au),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Kc(t[s],this,i,e);return i.sort(Au),i}}function Au(n,t){return n.distance-t.distance}function Kc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Kc(o[r],t,e,!0)}}class Ru{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ln(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class mw extends Xs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);const Cu={type:"change"},Yh={type:"start"},cp={type:"end"},ga=new kh,Iu=new ei,gw=Math.cos(70*mg.DEG2RAD),Je=new F,yn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zl=1e-6;class _w extends mw{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Io.ROTATE,MIDDLE:Io.DOLLY,RIGHT:Io.PAN},this.touches={ONE:vo.ROTATE,TWO:vo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Bs,this._lastTargetPosition=new F,this._quat=new Bs().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ru,this._sphericalDelta=new Ru,this._scale=1,this._panOffset=new F,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new F,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xw.bind(this),this._onPointerDown=vw.bind(this),this._onPointerUp=Mw.bind(this),this._onContextMenu=Aw.bind(this),this._onMouseWheel=Sw.bind(this),this._onKeyDown=bw.bind(this),this._onTouchStart=Ew.bind(this),this._onTouchMove=Tw.bind(this),this._onMouseDown=ww.bind(this),this._onMouseMove=yw.bind(this),this._interceptControlDown=Rw.bind(this),this._interceptControlUp=Cw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cu),this.update(),this.state=Ce.NONE}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Je.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ga.origin.copy(this.object.position),ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ga.direction))<gw?this.object.lookAt(this.target):(Iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ga.intersectPlane(Iu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Zl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zl||this._lastTargetPosition.distanceToSquared(this.target)>Zl?(this.dispatchEvent(Cu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let o=Je.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function vw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function xw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Mw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cp),this.state=Ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ww(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Io.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case Io.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case Io.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Yh)}function yw(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Sw(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Yh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(cp))}function bw(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Ew(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case vo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case vo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case vo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case vo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Yh)}function Tw(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function Aw(n){this.enabled!==!1&&n.preventDefault()}function Rw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Iw extends an{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new gt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const mo=new F,Lu=new fe,Pu=new fe,Du=new F,Uu=new F;class Lw{constructor(t={}){const e=this;let i,s,o,r;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,_){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Lu.copy(_.matrixWorldInverse),Pu.multiplyMatrices(_.projectionMatrix,Lu),h(g,g,_),f(g)},this.setSize=function(g,_){i=g,s=_,o=i/2,r=s/2,l.style.width=g+"px",l.style.height=_+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let _=0,m=g.children.length;_<m;_++)c(g.children[_])}function h(g,_,m){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){mo.setFromMatrixPosition(g.matrixWorld),mo.applyMatrix4(Pu);const p=mo.z>=-1&&mo.z<=1&&g.layers.test(m.layers)===!0,y=g.element;y.style.display=p===!0?"":"none",p===!0&&(g.onBeforeRender(e,_,m),y.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(mo.x*o+o)+"px,"+(-mo.y*r+r)+"px)",y.parentNode!==l&&l.appendChild(y),g.onAfterRender(e,_,m));const w={distanceToCameraSquared:d(m,g)};a.objects.set(g,w)}for(let p=0,y=g.children.length;p<y;p++)h(g.children[p],_,m)}function d(g,_){return Du.setFromMatrixPosition(g.matrixWorld),Uu.setFromMatrixPosition(_.matrixWorld),Du.distanceToSquared(Uu)}function u(g){const _=[];return g.traverseVisible(function(m){m.isCSS2DObject&&_.push(m)}),_}function f(g){const _=u(g).sort(function(p,y){if(p.renderOrder!==y.renderOrder)return y.renderOrder-p.renderOrder;const w=a.objects.get(p).distanceToCameraSquared,x=a.objects.get(y).distanceToCameraSquared;return w-x}),m=_.length;for(let p=0,y=_.length;p<y;p++)_[p].element.style.zIndex=m-p}}}const Ye=1/25.4,Ze=n=>Math.round(n*100)/100,Ir=150*Ye,Zc=["Hartwell","Foxton","Kilworth","Brampton","Harrington"],cs={loglap:{label:"22mm Loglap",note:"Horizontal boards, hand painted",record:"22mm Loglap",colours:"paint"},heavy:{label:"15mm Heavy Duty",note:"Vertical boards, hand painted",record:"Heavy Duty T&G",colours:"paint"},cedar:{label:"Cedar",note:"Vertical boards, UV clear coat",record:"Western Red Cedar",colours:null},composite:{label:"Composite",note:"Vertical boards, colour through",record:"Composite",colours:"composite"}},yo={essential:{label:"Essential",laminate:!1,includes:n=>["Fully insulated walls, roof and floor","EPDM rubber roof",...n==="composite"?[]:[n==="cedar"?"UV protective clear coat applied":"Hand painted finish"],"Timber lined inside"]},plus:{label:"Plus",laminate:!0,includes:()=>["Everything in Essential","Wall mounted electrical package","Laminate flooring"]},ultimate:{label:"Ultimate",laminate:!0,includes:()=>["Everything in Essential","Spotlight electrical package","Laminate flooring","Plasterboard internals, decorated, with skirting and architrave"]}},Jc={"Portland Oak":10192751,"Terra Oak":9799023,"Everest Oak":11370578,"Nordic Oak":12434098},Qc={Stone:"#7d858c",Granite:"#3e4247",Oak:"#857d73","Silver Birch":"#c4b8ac",Walnut:"#8a6236"},th={Anthracite:"#343643","Battleship Grey":"#515662",Black:"#1e191b","Forest Green":"#5a685c","French Grey":"#c8c8ab",Gardenia:"#fffbe8","Light Grey":"#c4c3c8","Sage Green":"#97a58c"},Pw={model:"Hartwell",length:14,depth:8,clad:"loglap",colour:"Anthracite",pack:"essential",floor:"Portland Oak",base:!1,metres:!1},eh={Hartwell:[14,8],Foxton:[12,8],Kilworth:[12,8],Brampton:[8,8],Harrington:[8,8]},Nu={full:"Fully glazed",half:"Half glazed",solid:"Solid"},nh=n=>n.glass??"full",ih=1930,Jl=(n,t,e={})=>({kind:"door",type:t>1e3?"upvc_french_door":"upvc_door",label:n,widthIn:Ze(t*Ye),heightIn:Ze(ih*Ye),fromLeftIn:0,hinges:"R",...e}),_a=(n,t,e,i={})=>({kind:"window",type:"upvc_window",label:n,widthIn:Ze(t*Ye),heightIn:Ze(e*Ye),fromLeftIn:0,opening:!1,hinges:"R",...i}),on={win1000:{label:"Full height window",size:"1000 × 1930mm",from:"Hartwell and Kilworth",make:()=>_a("Full height window",1e3,ih)},win600:{label:"Slim opening window",size:"600 × 1930mm",from:"Foxton",make:()=>_a("Slim opening window",600,ih,{opening:!0})},winLeaded:{label:"Leaded window",size:"1200 × 1000mm",from:"Harrington",make:()=>_a("Leaded window",1200,1e3,{opening:!0,casement:!0,leaded:!0,sillIn:Ze(930*Ye)})},corner:{label:"Corner window",size:"1200 + 600mm",from:"Brampton",make:()=>_a("Corner window",1200,1e3,{opening:!0,sillIn:Ze(930*Ye),lightIn:Ze(620*Ye)})},doorDouble:{label:"Double doors",size:"1500 × 1930mm",from:"Hartwell, Foxton and Kilworth",make:()=>Jl("Double doors",1500)},doorLeaded:{label:"Leaded double doors",size:"1500 × 1930mm",from:"Harrington",make:()=>Jl("Leaded double doors",1500,{leaded:!0,glass:"half"})},doorSingle:{label:"Single door",size:"762 × 1930mm",from:"Brampton",make:()=>Jl("Single door",762)}};function jh(n,t,e){const i=n.walls.front.frameLengthIn,s=n.walls[t].frameLengthIn,o=t==="right",r={...on.corner.make(),corner:o?"R":"L",id:e},a={...on.corner.make(),widthIn:Ze(600*Ye),opening:!1,corner:o?"L":"R",id:e};delete a.lightIn,r.fromLeftIn=o?Ze(i-r.widthIn):0,a.fromLeftIn=o?0:Ze(s-a.widthIn),n.walls.front.openings.push(r),n.walls[t].openings.push(a)}function Dw(n){const t=n.length*12,e=n.depth*12,i=d=>({frameLengthIn:Ze(d),openings:[]}),s=n.model==="Harrington",o=n.model==="Foxton"?{front:24,back:4,left:0,right:0}:s?{front:24,back:1,left:4,right:4}:{front:6,back:4,left:6,right:6},r={roof:s?"apex":"pent",eavesMm:2019,ridgeMm:s?2310:2223,covering:"EPDM rubber",studio:{model:n.model,overhangIn:o},walls:{front:i(t),back:i(t),left:i(e),right:i(e)}},a=(d,u,f,g)=>{u.fromLeftIn=Ze(f-u.widthIn/2),u.id=g,r.walls[d].openings.push(u)},l=Ir,c=1e3*Ye,h=1500*Ye;if(n.model==="Hartwell"||n.model==="Foxton"){const d=n.model==="Foxton"?"win600":"win1000",u=(t-h)/2;a("front",on[d].make(),u/2,"s1"),a("front",on.doorDouble.make(),t/2,"s0"),a("front",on[d].make(),t-u/2,"s2")}else if(n.model==="Kilworth"){const d=t-l-c/2;a("front",on.doorDouble.make(),Math.min(t/2,d-c/2-l-h/2),"s0"),a("front",on.win1000.make(),d,"s1"),a("right",on.win1000.make(),l+c/2,"s2")}else n.model==="Brampton"?(a("front",on.doorSingle.make(),(t-1200*Ye)/2,"s0"),jh(r,"right","s1")):(a("front",on.doorLeaded.make(),t/2,"s0"),a("left",on.winLeaded.make(),e/2,"s1"));return hp(r,n)}function hp(n,t){const e=n.studio,i=cs[t.clad];return n.cladding=i.record,n.treatment=i.colours?t.colour:"UV protective clear coat",e.boards=t.clad==="loglap"?"horizontal":"vertical",e.pack=t.pack,e.floor=yo[t.pack].laminate?t.floor:"Timber boards",e.groundScrews=t.base,e.units=t.metres?"m":"ft",e.soldFt=[t.length,t.depth],n}function Uw(n,t=Object.keys(th),e=Object.keys(Qc)){const i=cs[n.clad].colours==="paint"?t:cs[n.clad].colours?e:[];i.length&&!i.includes(n.colour)&&(n.colour=i[0])}function sh(n){var o;const t=JSON.parse(JSON.stringify(n)),e={L:"R",R:"L"},i=r=>r==="left"?"right":r==="right"?"left":r,s=r=>({frameLengthIn:t.walls[r].frameLengthIn,openings:t.walls[r].openings.map(a=>({...a,fromLeftIn:Ze(t.walls[r].frameLengthIn-a.fromLeftIn-a.widthIn),hinges:e[a.hinges??""]??a.hinges,...a.corner?{corner:e[a.corner]}:{}}))});return t.walls={front:s("front"),back:s("back"),left:s("right"),right:s("left")},(o=t.studio)!=null&&o.outside&&(t.studio.outside=t.studio.outside.map(r=>({...r,wall:i(r.wall),atIn:Ze(t.walls[i(r.wall)].frameLengthIn-r.atIn)}))),t}const Fu=n=>{var t;return de.map(e=>n.walls[e].openings.map(i=>`${i.label}@${Math.round(i.fromLeftIn*5)}`).sort().join()).join("|")+(((t=n.studio)==null?void 0:t.outside)??[]).map(e=>`${e.kind}${e.wall}${Math.round(e.atIn*5)}`).sort().join()},Ou=n=>Fu(sh(n))!==Fu(n),Rn=n=>({ok:!1,why:n}),Hs={ok:!0},kn={light:{label:"Up/down light",note:"Outside wall light",widthIn:90*Ye,clear:50*Ye,most:12},ac:{label:"Air conditioning",note:"Unit outside and unit inside",widthIn:900*Ye,clear:Ir,most:1}},Lr={front:"front",back:"back",left:"left side",right:"right side"};function Gs(n,t,e,i,s=Ir,o=!1){var h;const r=n.walls[t].frameLengthIn,a=[[-1,0],[r,r+1]];for(const d of n.walls[t].openings)d!==i&&a.push([d.fromLeftIn,d.fromLeftIn+d.widthIn]);if(o){for(const d of((h=n.studio)==null?void 0:h.outside)??[])if(d!==i&&d.wall===t){const u=kn[d.kind].widthIn/2;a.push([d.atIn-u,d.atIn+u])}}a.sort((d,u)=>d[0]-u[0]);const l=[];let c=a[0][1];for(const[d,u]of a.slice(1)){const f=c+s,g=d-s-e;g>=f-.05&&l.push([f,Math.max(f,g)]),c=Math.max(c,u)}return l}const Pr=(n,t)=>n.map(([e,i])=>Math.min(Math.max(t,e),i)).sort((e,i)=>Math.abs(e-t)-Math.abs(i-t))[0]??null,Va=n=>{const t=[...n].sort((e,i)=>i[1]-i[0]-(e[1]-e[0]))[0];return t?(t[0]+t[1])/2:null},Ys=(n,t)=>{for(const e of de){const i=n.walls[e].openings.findIndex(s=>s.id===t);if(i>=0)return{wall:e,i,o:n.walls[e].openings[i]}}return null};function dp(n,t,e,i){var l,c;const s=(c=(l=n.studio)==null?void 0:l.outside)==null?void 0:c.find(h=>h.id===t);if(s){const h=kn[s.kind],d=Gs(n,e,h.widthIn,s,h.clear,!0),u=i===null?Va(d):Pr(d,i);return u===null?Rn("There's no room on that wall, so it stays where it is."):(s.wall=e,s.atIn=Ze(u+h.widthIn/2),Hs)}const o=Ys(n,t);if(!o)return Rn("That's no longer there.");if(o.o.corner)return Rn("A corner window stays on its corner.");const r=Gs(n,e,o.o.widthIn,o.o),a=i===null?Va(r):Pr(r,i);return a===null?Rn("There's no room on that wall, so it stays where it is."):(n.walls[o.wall].openings.splice(o.i,1),o.o.fromLeftIn=Ze(a),n.walls[e].openings.push(o.o),Dr(n),Hs)}function Dr(n){var t;for(const e of[...((t=n.studio)==null?void 0:t.outside)??[]]){const i=kn[e.kind],s=Pr(Gs(n,e.wall,i.widthIn,e,i.clear,!0),e.atIn-i.widthIn/2);s!==null?e.atIn=Ze(s+i.widthIn/2):n.studio.outside.splice(n.studio.outside.indexOf(e),1)}}const $a=(n,t)=>{if(de.some(a=>n.walls[a].openings.some(l=>l.corner)))return!1;const e=n.walls.front.frameLengthIn,i=n.walls[t].frameLengthIn,s=1200*Ye+Ir,o=600*Ye+Ir,r=t==="right";return!n.walls.front.openings.some(a=>r?a.fromLeftIn+a.widthIn>e-s+.05:a.fromLeftIn<s-.05)&&!n.walls[t].openings.some(a=>r?a.fromLeftIn<o-.05:a.fromLeftIn+a.widthIn>i-o+.05)};function Nw(n,t,e,i){var r;const s=["front","right","back","left"],o=s.map((a,l)=>s[(s.indexOf(e)+l)%4]);if(t==="light"||t==="ac"){const a=kn[t],l=(r=n.studio).outside??(r.outside=[]);if(l.filter(c=>c.kind===t).length>=a.most)return Rn(t==="ac"?"Air conditioning is already on this design.":"That's as many lights as we can show. Tell us about any more when you ask for a quote.");for(const c of t==="ac"&&e==="front"?["back","left","right","front"]:o){const h=Gs(n,c,a.widthIn,null,a.clear,!0);if(!h.length)continue;let d=null;if(t==="light")for(const u of n.walls[c].openings.filter(f=>f.kind==="door"))for(const f of[u.fromLeftIn+u.widthIn+500*Ye,u.fromLeftIn-500*Ye]){const g=Pr(h,f-a.widthIn/2);d===null&&g!==null&&Math.abs(g+a.widthIn/2-f)<450*Ye&&!l.some(_=>_.kind==="light"&&_.wall===c&&Math.abs(_.atIn-g)<700*Ye)&&(d=g)}if(d??(d=Va(h)),d!==null)return l.push({kind:t,wall:c,atIn:Ze(d+a.widthIn/2),id:i}),{ok:!0,wall:c}}return Rn("There's no clear wall left for that. Move or take something off first.")}if(t==="corner"){const a=["right","left"].filter(l=>$a(n,l)).sort((l,c)=>e==="left"?l==="left"?-1:1:l==="right"?-1:c==="right"?1:0)[0];return a?(jh(n,a,i),Dr(n),{ok:!0,wall:"front"}):Rn("A corner window needs a clear front corner, and a studio can have one. Move or take something off first.")}for(const a of o){const l=on[t].make(),c=Va(Gs(n,a,l.widthIn,null));if(c!==null)return l.fromLeftIn=Ze(c),l.id=i,n.walls[a].openings.push(l),Dr(n),{ok:!0,wall:a}}return Rn("There's no clear wall left for that. Move or take something off first.")}const Fw=(n,t)=>t==="corner"?$a(n,"left")||$a(n,"right"):de.some(e=>Gs(n,e,on[t].make().widthIn,null).length);function Ow(n,t){var s,o;const e=((o=(s=n.studio)==null?void 0:s.outside)==null?void 0:o.findIndex(r=>r.id===t))??-1;if(e>=0)return n.studio.outside.splice(e,1),Hs;const i=Ys(n,t);if(!i)return Rn("That's no longer there.");if(i.o.kind==="door"&&de.reduce((r,a)=>r+n.walls[a].openings.filter(l=>l.kind==="door").length,0)<2)return Rn("A studio needs at least one door, so this one stays.");for(const r of de)n.walls[r].openings=n.walls[r].openings.filter(a=>a.id!==t);return Hs}function kw(n,t,e){const i=Ys(t,e);if(!i)return Rn("That's no longer there.");if(i.o.corner){const o=["left","right"].find(r=>t.walls[r].openings.some(a=>a.corner));return $a(n,o)?(jh(n,o,e),Dr(n),Hs):Rn("That corner isn't clear. Move or take something off first.")}const s=Pr(Gs(n,i.wall,i.o.widthIn,null),i.o.fromLeftIn);return s===null?Rn("There's no room to put that back. Move or take something off first."):(n.walls[i.wall].openings.push({...i.o,fromLeftIn:Ze(s)}),Dr(n),Hs)}function Bw(n,t,e){const i=Ys(n,t);return!i||i.o.kind!=="door"?Rn("That's not a door."):(i.o.glass=e,Hs)}const up=n=>new Map(de.flatMap(t=>n.walls[t].openings.map(e=>[e.id,{wall:t,o:e}])).reverse()),Ns=n=>de.flatMap(t=>[...n.walls[t].openings].sort((e,i)=>e.fromLeftIn-i.fromLeftIn).map(e=>({wall:t,o:e,id:e.id}))).filter((t,e,i)=>i.findIndex(s=>s.id===t.id)===e),fp=(n,t)=>Ns(n).filter(e=>!up(t).has(e.id));function zw(n,t){var s;const e=up(n),i=[];for(const o of Ns(t)){const r=e.get(o.id);r?!!r.o.opening!=!!o.o.opening&&i.push(`${o.o.opening?"Opening":"Fixed"} window`):i.push(`${o.o.label} added`)}for(const o of fp(n,t))i.push(`${o.o.label} taken out`);for(const o of((s=t.studio)==null?void 0:s.outside)??[])i.push(kn[o.kind].label);return i}const ku=9,Hw=.02;function Gw(n,t,e,i,s,o){const r=[],a=[],l=[],c=Math.max(...t.flatMap(u=>[u.h0,u.h1])),h=(u,f,g)=>{const _=i/2,m=Math.max(-1,Math.min(1,(f-g*i-_)/_)),p=Math.sqrt(Math.max(0,1-m*m));r.push(u,f,Hw+s*p);const y=m*.8/_,w=Math.max(.35,p)/s,x=Math.hypot(y,w);a.push(0,y/x,w/x),l.push((u+g*17.3)/o.w,f/o.h)};for(let u=0;u*i<c;u++){const f=u*i,g=f+i,_=[f,g,...e.flatMap(p=>[p.v0,p.v1]).filter(p=>p>f+.01&&p<g-.01)].sort((p,y)=>p-y),m=Array.from({length:ku+1},(p,y)=>f+i/2*(1-Math.cos(Math.PI*y/ku)));for(let p=0;p<_.length-1;p++){const y=_[p],w=_[p+1],x=(y+w)/2,R=[y,...m.filter(M=>M>y+.01&&M<w-.01),w],E=e.filter(M=>x>M.v0&&x<M.v1).sort((M,v)=>M.u0-v.u0),A=[];let I=0;for(const M of E)M.u0>I&&A.push([I,M.u0]),I=Math.max(I,M.u1);I<n&&A.push([I,n]);for(const[M,v]of A)for(const T of t){const U=Math.max(M,T.u0),N=Math.min(v,T.u1);if(N-U<.01)continue;const k=(T.h1-T.h0)/(T.u1-T.u0),L=j=>T.h0+k*(j-T.u0),B=[U,N,...k?R.map(j=>T.u0+(j-T.h0)/k).filter(j=>j>U+.01&&j<N-.01):[]].sort((j,W)=>j-W);for(let j=0;j<B.length-1;j++){const W=B[j],ct=B[j+1],wt=L(W),Et=L(ct);for(let kt=0;kt<R.length-1;kt++){const ie=Math.min(R[kt],wt),Q=Math.min(R[kt+1],wt),ut=Math.min(R[kt],Et),Ct=Math.min(R[kt+1],Et);Q-ie<1e-4&&Ct-ut<1e-4||(h(W,ie,u),h(ct,ut,u),h(ct,Ct,u),h(W,ie,u),h(ct,Ct,u),h(W,Q,u))}}}}}const d=new pn;return d.setAttribute("position",new we(r,3)),d.setAttribute("normal",new we(a,3)),d.setAttribute("uv",new we(l,2)),d}function Ql(n,t){const e=Math.max(2,Math.round((t-n)/22)+1);return Array.from({length:e},(i,s)=>n+(t-n)*s/(e-1))}const oh=16,rh=120,tc=5.625,Bu=96,Da=1.2;class Fn{constructor(t=1){this.seed=t,this.pos=[],this.nor=[],this.uv=[]}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}jog(){return{board:Math.floor(this.rnd()*oh),at:this.rnd()*rh,up:this.rnd()}}tri(t,e,i,s,o,r,a){this.pos.push(...t,...e,...i),this.nor.push(...s,...s,...s),this.uv.push(...o,...r,...a)}quad(t,e,i,s,o=!1,r=this.jog(),a=0){const l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],h=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],d=Math.hypot(...h)||1,u=h.map(R=>R/d),f=R=>o?R[1]:R[0],g=R=>(o?R[0]:R[1]+a*R[0])+R[2],_=Math.min(g(t),g(e),g(i),g(s)),m=Math.max(g(t),g(e),g(i),g(s))-_,p=tc-.5,y=Math.max(1,m/p),w=r.board*tc+.25+r.up*Math.max(0,p-m/y),x=R=>[(f(R)/y+r.at)/rh,(w+(g(R)-_)/y)/(oh*tc)];this.tri(t,e,i,u,x(t),x(e),x(i)),this.tri(t,i,s,u,x(t),x(i),x(s))}board(t,e,i,s,o,r,a=!1){if(e-t<.01||s-i<.01)return;const l=this.jog();this.quad([t,i,r],[e,i,r],[e,s,r],[t,s,r],a,l),this.quad([t,i,o],[t,i,r],[t,s,r],[t,s,o],a,l),this.quad([e,i,r],[e,i,o],[e,s,o],[e,s,r],a,l),this.quad([t,s,r],[e,s,r],[e,s,o],[t,s,o],a,l),this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],a,l)}slope(t,e,i,s,o,r,a){const l=o,c=[[t,i],[e,i],[e,s],[t,s]],h=[[t+l,i+l],[e-l,i+l],[e-l,s-l],[t+l,s-l]];for(let d=0;d<4;d++){const u=(d+1)%4;this.quad([...c[d],r],[...c[u],r],[...h[u],a],[...h[d],a],d%2===1)}}face(t,e,i,s,o,r=!1){this.quad([t,i,o],[e,i,o],[e,s,o],[t,s,o],r)}mitred(t,e,i,s,o,r,a,l,c,h){const d=[[t-o,i-a],[e+r,i-a],[e+r,s+l],[t-o,s+l]],u=[[t,i],[e,i],[e,s],[t,s]],f=[a,r,l,o];for(let g=0;g<4;g++){if(f[g]<.05)continue;const _=(g+1)%4,m=g%2===1;this.quad([...d[g],h],[...d[_],h],[...u[_],h],[...u[g],h],m),this.quad([...d[g],c],[...d[_],c],[...d[_],h],[...d[g],h],m),this.quad([...u[_],c],[...u[g],c],[...u[g],h],[...u[_],h],m)}}disc(t,e,i,s,o,r=12){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2,h=[t+i*Math.cos(l),e+i*Math.sin(l)],d=[t+i*Math.cos(c),e+i*Math.sin(c)];this.tri([t,e,o],[...h,o],[...d,o],[0,0,1],[0,0],[0,0],[0,0]),this.quad([...h,s],[...d,s],[...d,o],[...h,o])}}poly(t,e,i){for(let s=1;s<t.length-1;s++)this.tri([...t[0],i],[...t[s],i],[...t[s+1],i],[0,0,1],[0,0],[0,0],[0,0]);t.forEach((s,o)=>{const r=t[(o+1)%t.length];this.quad([...s,e],[...r,e],[...r,i],[...s,i])})}get empty(){return!this.pos.length}geometry(){const t=new pn;return t.setAttribute("position",new we(this.pos,3)),t.setAttribute("normal",new we(this.nor,3)),t.setAttribute("uv",new we(this.uv,2)),t}}const ec=(n=1)=>({timber:new Fn(n),glass:new Fn,iron:new Fn,stud:new Fn,dark:new Fn}),Vw={d_elkington:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_welford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_kelmarsh:{stile:3.2,top:3.1,bottom:5.5,glassFrom:5.5,rows:5,cols:2,mid:0,panel:"none",hinges:["strap","butterfly","strap"],hingeAt:[.04,.47,.962]},d_dodd:{stile:3.4,top:3.1,bottom:5.3,glassFrom:33.5,rows:2,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.445,.955]},d_stamford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:30.5,rows:3,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.4,.955]}},$w={w_elkington:{rows:1,cols:1},w_welford:{rows:1,cols:1},w_kelmarsh:{rows:3,cols:2},w_stamford:{rows:2,cols:2},w_dodd:{rows:2,cols:2}},Ki=.85,Ur=.32;function pp(n,t,e,i,s,o,r,a){const l=(e-t-Ki*(r-1))/r,c=(s-i-Ki*(o-1))/o,h=a-.62;for(let f=1;f<r;f++)n.timber.board(t+f*l+(f-1)*Ki,t+f*(l+Ki),i,s,h-.3,a-.06,!0);for(let f=1;f<o;f++)n.timber.board(t,e,i+f*c+(f-1)*Ki,i+f*(c+Ki),h-.3,a-.06);for(let f=0;f<r;f++)for(let g=0;g<o;g++){const _=t+f*(l+Ki),m=i+g*(c+Ki);n.timber.slope(_,_+l,m,m+c,r>1||o>1?.3:.5,a-(r>1||o>1?.06:0),h)}const d=h-.02,u=(f,g)=>[(f-t)/(e-t),(g-i)/(s-i)];n.glass.tri([t,i,d],[e,i,d],[e,s,d],[0,0,1],u(t,i),u(e,i),u(e,s)),n.glass.tri([t,i,d],[e,s,d],[t,s,d],[0,0,1],u(t,i),u(e,s),u(t,s))}function Ww(n,t,e,i,s){const o=Ur,r=n.iron,a=o-.02,l=o+.16,c=(u,f,g,_=l)=>r.board(Math.min(t+i*u,t+i*f),Math.max(t+i*u,t+i*f),e-g,e+g,a-.2,_);c(-1.05,-.12,1.2);for(const u of[-1,1])r.disc(t-i*.58,e+u*1.42,.42,a-.2,l),r.disc(t-i*.58,e+u*1.95,.24,a-.2,l);c(-.16,.16,1.05,l+.16),c(.1,1.5,.62);for(const u of[-1,1])r.disc(t+i*.7,e+u*.85,.46,a,l),r.disc(t+i*1.5,e+u*.62,.4,a,l);for(const[u,f]of[[-.58,.6],[-.58,-.6],[.75,.5],[.75,-.5]])n.stud.disc(t+i*u,e+f,.13,l,l+.07,8);if(!s)return;const h=9.2,d=[[t+i*1.4,e-.34],[t+i*h,e-.24],[t+i*h,e+.24],[t+i*1.4,e+.34]];r.poly(i>0?d:d.reverse(),a,l),r.disc(t+i*(h+.1),e+.42,.36,a,l),r.disc(t+i*(h+.1),e-.42,.36,a,l),r.disc(t+i*(h+.55),e,.34,a,l);for(const u of[2.6,6])n.stud.disc(t+i*u,e,.13,l,l+.07,8)}function ah(n,t,e,i){const s=n.iron,o=Ur-.05,r=Ur+.18;s.board(t-.52,t+.52,e-2.1,e+2.1,o,r);for(const l of[-1,1])s.disc(t,e+l*2.2,.74,o,r),s.disc(t-.55,e+l*2.75,.36,o,r),s.disc(t+.55,e+l*2.75,.36,o,r),s.poly(l>0?[[t-.4,e+2.8],[t+.4,e+2.8],[t,e+4]]:[[t+.4,e-2.8],[t-.4,e-2.8],[t,e-4]],o,r);s.disc(t,e+.55,.5,r,r+.9);const a=[[t-i*.3,e+.25],[t+i*2.2,e+.42],[t+i*3.5,e+.1],[t+i*3.7,e+.45],[t+i*2.3,e+.9],[t-i*.3,e+.85]];s.poly(i>0?a:a.reverse(),r+.75,r+1.1)}function Xw(n,t,e,i,s,o){const r=n.timber,a=Ur,l=-1.3,c=e+t.stile,h=i-t.stile,d=s+t.glassFrom,u=o-t.top;if(r.board(e,c,s,o,l,a,!0),r.board(h,i,s,o,l,a,!0),r.board(c,h,u,o,l,a-.015),r.board(c,h,s,s+t.bottom,l,a-.015),pp(n,c,h,d,u,t.rows,t.cols,a),t.panel==="none")return;const f=s+t.bottom,g=d-t.mid;if(r.board(c,h,g,d,l,a-.015),t.panel==="raised"){const _=a-.62;r.slope(c,h,f,g,.45,a-.015,_),r.slope(c+.45,h-.45,f+.45,g-.45,1.35,_,a-.12),r.face(c+1.8,h-1.8,f+1.8,g-1.8,a-.12)}else{const _=a-.5,m=Math.max(2,Math.round((h-c)/3.7)),p=(h-c)/m;n.dark.face(c,h,f,g,_-.25);for(let y=0;y<m;y++)r.board(c+y*p+.05,c+(y+1)*p-.05,f,g,_-.25,_,!0);r.slope(c,h,f,g,.32,a-.015,_+.02)}}function qw(n,t,e,i,s){const o=Vw[t],r=e.u1-e.u0>36,a=s.left,l=s.right,c=.12;n.timber.board(e.u0-a,e.u0,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u1,e.u1+l,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u0,e.u1,e.v1,e.v1+.9,-.7,.42),n.timber.board(e.u0,e.u1,e.v0-.5,e.v0,-.9,.5),n.timber.board(e.u0-a,e.u1+l,e.v1+.9,e.v1+1.6,-.2,1);const h=(e.u0+e.u1)/2,d=e.v1-e.v0,u=r?[[e.u0+c,h-c/2,!0],[h+c/2,e.u1-c,!1]]:[[e.u0+c,e.u1-c,(i??"R")==="L"]];for(const[f,g,_]of u)Xw(n,o,f,g,e.v0+c,e.v1-c),o.hinges.forEach((m,p)=>Ww(n,_?f:g,e.v0+d*o.hingeAt[p],_?1:-1,m==="strap"));if(r)ah(n,u[1][0]+o.stile/2,e.v0+38.5,1);else{const f=u[0][2];ah(n,f?u[0][1]-o.stile/2:u[0][0]+o.stile/2,e.v0+38.5,f?-1:1)}}function Yw(n,t,e,i,s,o=!1){const r=$w[t],a=n.timber,l=.14,c=1.85;a.mitred(e.u0,e.u1,e.v0,e.v1,s.left,s.right,1.5,1.5,-.7,.5),a.board(e.u0-s.left,e.u1+s.right,e.v0-1.5,e.v0-.75,.4,.95);const h=e.u0+l,d=e.u1-l,u=e.v0+l,f=e.v1-l-(i?.25:0),g=Ur+(i?.12:0),_=-1;i&&!o&&n.dark.face(e.u0,e.u1,e.v1-.6,e.v1,_-.02);const m=[a.pos.length,n.glass.pos.length];if(a.board(h,h+c,u,f,_,g,!0),a.board(d-c,d,u,f,_,g,!0),a.board(h+c,d-c,f-c,f,_,g-.015),a.board(h+c,d-c,u,u+c,_,g-.015),pp(n,h+c,d-c,u+c,f-c,r.rows,r.cols,g),i&&o&&(hi(a,m[0],f,14),hi(n.glass,m[1],f,14)),i)for(const p of[.22,.78]){const y=h+(d-h)*p;n.stud.board(y-1.1,y+1.1,f-.05,f+.42,g-.3,g+.14)}}function hi(n,t,e,i){const s=Math.tan(i*Math.PI/180);for(let o=t;o<n.pos.length;o+=3)n.pos[o+2]+=Math.max(0,e-n.pos[o+1])*s}function jw(n,t,e,i){const s=i*Math.PI/180,o=Math.cos(s),r=Math.sin(s);for(let a=t;a<n.pos.length;a+=3){const l=n.pos[a]-e,c=n.pos[a+2],h=n.nor[a],d=n.nor[a+2];n.pos[a]=e+l*o-c*r,n.pos[a+2]=c*o+l*r,n.nor[a]=h*o-d*r,n.nor[a+2]=d*o+h*r}}function Kw(n,t,e){const i=n.timber,s=-.5,o=.62;i.mitred(t.u0,t.u1,t.v0,t.v1,Math.min(.75,e.left),Math.min(.75,e.right),.9,.75,-.6,.2),i.mitred(t.u0+o,t.u1-o,t.v0+o,t.v1-o,o,o,o,o,-.6,.06),Wa(n,t.u0+o,t.u1-o,t.v0+o,t.v1-o,s)}function Wa(n,t,e,i,s,o){n.glass.tri([t,i,o],[e,i,o],[e,s,o],[0,0,1],[0,0],[1,0],[1,1]),n.glass.tri([t,i,o],[e,s,o],[t,s,o],[0,0,1],[0,0],[1,1],[0,1])}const Zw=n=>n===3?1:n===4?2:0;function Jw(n,t,e,i,s,o=!1){const r=n.timber,a=Math.min(1.1,s.left),l=Math.min(1.1,s.right),c=1.25,h=.34,d=1.7;r.mitred(t.u0+c,t.u1-c,t.v0+c,t.v1-c,c+a,c+l,c+.4,c+.4,-1,h),r.board(t.u0-a-.5,t.u1+l+.5,t.v0-1.1,t.v0-.25,-.5,1.25);const u=t.u0+c,f=t.u1-c,g=t.v0+c,_=t.v1-c,m=(f-u-d*(e-1))/e;for(let p=1;p<e;p++)r.board(u+p*m+(p-1)*d,u+p*(m+d),g,_,-1,h,!0);for(let p=0;p<e;p++){const y=u+p*(m+d),w=y+m;if(!i||p!==Zw(e)){r.slope(y,w,g,_,.35,h,h-.55),Wa(n,y,w,g,_,h-.6);continue}const x=1.75,R=.75,E=y-R,A=w+R,I=g-R,M=_+R*.7,v=h+.75,T=v-.6,U=[r.pos.length,n.glass.pos.length];r.board(E,E+x,I,M,h,v,!0),r.board(A-x,A,I,M,h,v,!0),r.board(E+x,A-x,M-x,M,h,v-.015),r.board(E+x,A-x,I,I+x,h,v-.015),r.slope(E+x,A-x,I+x,M-x,.4,v,T),Wa(n,E+x,A-x,I+x,M-x,T-.02),o&&(hi(r,U[0],M,16),hi(n.glass,U[1],M,16));for(const N of[.22,.78]){const k=E+(A-E)*N;n.stud.board(k-1.1,k+1.1,M-.05,M+.4,v-.4,v+.08)}}}function Qw(n,t,e,i,s,o){const r=n.stud,a=s>12?1.2:1,l=h=>t+i*h;r.board(Math.min(l(-.95),l(-.05)),Math.max(l(-.95),l(-.05)),e-2.1*a,e+2.1*a,o-.1,o+.14),r.board(Math.min(l(-.12),l(.3)),Math.max(l(-.12),l(.3)),e-.95*a,e+.95*a,o,o+.3);const c=[[l(.2),e-.95*a],[l(s-.3),e-.34],[l(s),e-.16],[l(s),e+.16],[l(s-.3),e+.34],[l(.2),e+.95*a]];r.poly(i>0?c:c.reverse(),o-.05,o+.13);for(const[h,d]of[[s*.96,0],[s*.52,0],[s*.2,.4],[s*.2,-.4],[-.5,1.4*a],[-.5,-1.4*a]])n.iron.disc(l(h),e+d,.13,o+.1,o+.17,7)}function ty(n,t,e,i,s,o){const r=n.stud,a=c=>t+i*c,l=(c,h,d,u,f)=>r.board(Math.min(a(c),a(h)),Math.max(a(c),a(h)),d,u,o-.1,f);l(-1.35,.15,e-1.9,e+1.9,o+.12);for(const c of[-1,1])r.disc(a(-.6),e+c*2.2,.75,o-.1,o+.12),r.disc(a(-.6),e+c*1.55,.55,o,o+.75),l(-1,-.2,e+c*1.55-.4,e+c*1.55+.4,o+.6);l(-1,1.2,e-.95,e+.95,o+.62),l(.2,s-.5,e-.95,e+.95,o+.26),r.disc(a(s-.5),e,.95,o-.05,o+.26);for(const c of[2.6,s*.36,s*.68,s-.9])n.iron.disc(a(c),e,c<3?.3:.16,o+.24,o+(c<3?.42:.3),8)}function ey(n,t,e,i){const s=n.timber,o=.22,r=.16,a=(t.u0+t.u1)/2,l=t.v1-t.v0,c=e.ironwork==="tee9"?3.6:4.4;n.dark.face(t.u0,t.u1,t.v0,t.v1,-.72);const h=e.pair?[[t.u0+r,a-r*.6,!0],[a+r*.6,t.u1-r,!1]]:[[t.u0+r,t.u1-r,e.hinges==="L"]],d=1.45,u=x=>x?s.board(t.u0-Math.min(d,i.left),t.u0,t.v0-.4,t.v1+.3,-.5,.24,!0):s.board(t.u1,t.u1+Math.min(d,i.right),t.v0-.4,t.v1+.3,-.5,.24,!0);for(const[x,R,E]of h){e.strips&&u(E);const A=e.stable?[[t.v0+r,t.v0+l*.52],[t.v0+l*.52+.3,t.v1-r]]:[[t.v0+r,t.v1-r]];for(const[T,U]of A)for(let N=0;N<R-x-.05;N+=c){const k=E?x+N:Math.max(x,R-N-c),L=E?Math.min(R,x+N+c):R-N;L-k>.3&&(s.board(k+.05,L-.05,T,U,-.6,o,!0),s.quad([k+.05,T,o],[k+.05,U,o],[k-.02,U,o-.12],[k-.02,T,o-.12],!0))}const I=E?x:R,M=E?1:-1,v=R-x;if(e.ironwork==="band")for(const T of[.06,.94])ty(n,I,t.v0+l*T,M,Math.min(22,v*.76),o);else for(const T of e.stable?[.1,.42,.62,.9]:[.13,.5,.88])Qw(n,I,t.v0+l*T,M,Math.min(e.ironwork==="tee15"?14:9,v*.62),o)}const f=h[h.length-1],g=e.pair?a:f[2]?f[1]:f[0],_=e.pair?1:f[2]?-1:1;if(e.ironwork==="band"){ah(n,g+_*1.9,t.v0+38.5,_);return}const m=n.stud,p=o,y=(x,R,E,A,I)=>m.board(Math.min(g+_*x,g+_*R),Math.max(g+_*x,g+_*R),E,A,p-.1,I),w=t.v0+36;y(.7,3.4,w-.62,w+.62,p+.12),y(-1.3,.8,w-.5,w+.5,p+.2),y(-1.7,-.5,w-.95,w+.95,p+.1),m.disc(g-_*1.05,w,.32,p+.1,p+.7);for(const x of[.1,.9]){const R=t.v0+l*x;y(-1.5,.9,R-.34,R+.34,p+.24),m.disc(g-_*.9,R,.24,p+.2,p+.34,8)}}function va(n,t,e,i,s){for(const o of e)n.timber.board(Math.min(t-i*.5,t+i*3.4),Math.max(t-i*.5,t+i*3.4),o-1.05,o+1.05,s-.1,s+.55),n.timber.disc(t+i*3.4,o,1.05,s-.1,s+.55,14),n.timber.board(t-.42,t+.42,o-1.6,o+1.6,s-.1,s+.95)}function Zi(n,t,e,i,s,o){n.timber.slope(t,e,i,s,.6,o,o-.45),n.dark.mitred(t+.85,e-.85,i+.85,s-.85,.25,.25,.25,.25,o-.8,o-.44),Wa(n,t+.6,e-.6,i+.6,s-.6,o-.55)}function ny(n,t,e,i=!1){const s=n.timber,o=-.1,r=.5,a=1.25,l=t.v0+a,c=-2.8;s.board(t.u0-(e.corner==="L"?1.9:.5),t.u1+(e.corner==="R"?1.9:.5),t.v0,l,c,1.9);const h=(E,A,I,M,v)=>{if(!e.leaded)return;const T=Math.max(2,Math.round((A-E)/6)),U=Math.max(2,Math.round((M-I)/6.6)),N=.13,k=v-.55,L=v-.44;for(let B=1;B<T;B++){const j=E+(A-E)*B/T;n.stud.board(j-N,j+N,I,M,k,L,!0)}for(let B=1;B<U;B++){const j=I+(M-I)*B/U;n.stud.board(E,A,j-N,j+N,k,L)}},d=e.door?1.3:2;s.mitred(t.u0+d,t.u1-d,l+d,t.v1-d,d,d,d,d,c,o);const u=(E,A,I,M,v,T=v)=>{const U=E+v,N=A-v;s.mitred(U,N,I+T,M-v,v,v,T,v,o-.6,r),Zi(n,U,N,I+T,M-v,r),h(U+.9,N-.9,I+T+.9,M-v-.9,r)},f=(E,A,I,M,v,T)=>{const U=E+v,N=A-v,k=I+T,L=M-v,B=t.v0+36;s.mitred(U,N,k,L,v,v,T,v,o-.6,r);const j=(W,ct)=>{s.slope(U,N,W,ct,.6,r,r-.45);const wt=U+.6,Et=N-.6,kt=Math.max(2,Math.round((Et-wt)/3.6));for(let ie=0;ie<kt;ie++)s.board(wt+(Et-wt)*ie/kt+.07,wt+(Et-wt)*(ie+1)/kt-.07,W+.6,ct-.6,o-.6,r-.45,!0);n.dark.board(wt,Et,W+.6,ct-.6,o-.7,r-.62)};if(e.glass==="solid"){j(k,L);return}s.board(U,N,B-1.9,B+1.9,o-.6,r),j(k,B-1.9),Zi(n,U,N,B+1.9,L,r),h(U+.9,N-.9,B+2.8,L-.9,r)},g=(E,A,I,M,v,T)=>(e.glass&&e.glass!=="full"?f:u)(E,A,I,M,v,T),_=()=>[s,n.glass,n.dark,n.stud],m=()=>_().map(E=>E.pos.length),p=(E,A,I)=>{e.ajar&&_().forEach((M,v)=>jw(M,E[v],A,I))},y=(E,A,I)=>{n.stud.board(E-.55,E+.55,A-5.6,A+3.4,r-.05,r+.35),n.stud.board(E-.4,E+.4,A-.4,A+.4,r+.3,r+1.5),n.stud.board(Math.min(E-I*.35,E+I*4.6),Math.max(E-I*.35,E+I*4.6),A-.38,A+.38,r+1.25,r+1.75)};if(e.door&&e.midrailIn){const E=l+1.1,A=t.v1-1.1,I=e.hinge??1,M=3.7,v=t.v0+e.midrailIn,T=t.u0+1.1,U=t.u1-1.1;s.mitred(T+M,U-M,E+4.4,A-M,M,M,4.4,M,o-.6,r),s.board(T+M,U-M,v-1.9,v+1.9,o-.6,r),Zi(n,T+M,U-M,v+1.9,A-M,r),s.slope(T+M,U-M,E+4.4,v-1.9,.6,r,r-.45),s.board(T+M+.6,U-M-.6,E+5,v-2.5,o-.6,r-.45),va(n,I>0?t.u0+1:t.u1-1,[9.4,37.4,65.1].map(N=>t.v1-N),I,r-.2),y(I>0?U-1.75:T+1.75,t.v0+41.5,-I);return}if(e.corner){const A=e.corner==="R",I=A?t.u1:t.u0,M=A?t.u0+2:t.u0+4.7,v=A?t.u1-4.7:t.u1-2;if(s.board(A?I-4.7:I-.9,A?I+.9:I+4.7,l,t.v1,c,.9,!0),e.lightIn){const T=A?t.u0+e.lightIn:t.u1-e.lightIn;s.board(T-1.1,T+1.1,l+2,t.v1-2,c,o,!0),Zi(n,A?T+1.1:M,A?v:T-1.1,l+2,t.v1-2,o),u(A?t.u0+1:T-.4,A?T+.4:t.u1-1,l+1,t.v1-1,2.7)}else Zi(n,M,v,l+2,t.v1-2,o);return}if(e.casement){const E=(t.u0+t.u1)/2;s.board(E-1.3,E+1.3,l+d,t.v1-d,c,o),u(t.u0+1,E-.5,l+1,t.v1-1,2.7),u(E+.5,t.u1-1,l+1,t.v1-1,2.7);return}if(e.topHung){const E=[s.pos.length,n.glass.pos.length,n.dark.pos.length],A=t.v1-1;u(t.u0+1,t.u1-1,l+1,A,2.7),i&&(hi(s,E[0],A,14),hi(n.glass,E[1],A,14),hi(n.dark,E[2],A,14));return}if(e.door){const E=(t.u0+t.u1)/2,A=l+1.1,I=t.v1-1.1,M=[9.4,37.4,65.1].map(v=>t.v1-v).filter(v=>v>l+4);if(t.u1-t.u0<45){const v=e.hinge??1,T=m();g(t.u0+1.1,t.u1-1.1,A,I,3.7,4.4),y(v>0?t.u1-2.85:t.u0+2.85,t.v0+41.5,-v),p(T,v>0?t.u0+1.1:t.u1-1.1,v*78),va(n,v>0?t.u0+1:t.u1-1,M,v,r-.2);return}for(const v of[-1,1]){const T=m();g(v<0?t.u0+1.1:E+.06,v<0?E-.06:t.u1-1.1,A,I,3.7,4.4),y(E+v*1.75,t.v0+41.5,v),p(T,v<0?t.u0+1.1:t.u1-1.1,-v*78)}e.ajar||(va(n,t.u0+1,M,1,r-.2),va(n,t.u1-1,M,-1,r-.2));return}const w=e.opening||e.transomIn?t.v0+(e.transomIn??(t.v1-t.v0)/2):null;if(w===null){Zi(n,t.u0+d,t.u1-d,l+d,t.v1-d,o);return}if(s.board(t.u0+d,t.u1-d,w-1.2,w+1.2,c,o),Zi(n,t.u0+d,t.u1-d,l+d,w-1.2,o),!e.opening){Zi(n,t.u0+d,t.u1-d,w+1.2,t.v1-d,o);return}const x=[s.pos.length,n.glass.pos.length,n.dark.pos.length],R=t.v1-.9;u(t.u0+1,t.u1-1,w-.2,R,3.2),i&&(hi(s,x[0],R,14),hi(n.glass,x[1],R,14),hi(n.dark,x[2],R,14))}const iy=""+new URL("timber-D3LakhHl.webp",import.meta.url).href;let Ls=null;const sy=new Promise(n=>{const t=new Image;t.onload=()=>{Ls=t,n()},t.onerror=()=>n(),t.src=iy}),Ae=1/25.4,hr=.75,oy=3,zu=4,ry=1.5,Ne=1.2,Hu=68.5,dr=.5,is=new F(0,1,0);function ay(){Xa.clear(),qa.clear()}const ly=()=>[...[...Xa.values()].map(n=>n.tex),...qa.values(),...lh.values(),...[vr,ss].filter(n=>!!n)],cy=[[/anthracite/i,3816778],[/battleship/i,5528167],[/black/i,2433060],[/forest/i,5991009],[/french/i,13159339],[/gardenia|cream/i,16776168],[/light grey|light gray/i,12895692],[/sage/i,9741453],[/green/i,5991009],[/grey|gray/i,9080207]],Gu=[[/silver birch/i,12892332],[/walnut/i,9069110],[/granite/i,4080199],[/oak/i,8748403],[/stone/i,8226188]],hy=[[/silver birch/i,11049870],[/walnut/i,7294506],[/granite/i,3093303],[/oak/i,7235422],[/stone/i,6581363]],dy={Anthracite:3685954,White:15921645,Black:1513498},uy=11893066,xa={Anthracite:2500651,White:15658214,Black:1382170},fy=14268810,py=12748122;function my(n){const t=n.treatment??"";if(xh(n)){for(const[e,i]of Gu)if(e.test(`${t} ${n.cladding}`))return{colour:i,painted:!0};return{colour:Gu[4][1],painted:!0}}for(const[e,i]of cy)if(e.test(t))return{colour:i,painted:!0};return mp(n)?{colour:uy,painted:!1}:/golden|complete/i.test(t)?{colour:py,painted:!1}:{colour:fy,painted:!1}}function gy(n){const t=nf(n).toLowerCase();return t.includes("green")?5661775:t.includes("epdm")?2500650:3882303}const mp=n=>/cedar/i.test(n.cladding??"");function _y(n){const t=n.cladding??"";return xh(n)?"composite":mp(n)?"cedar":/weather|feather/i.test(t)?"weatherboard":/super|loglap/i.test(t)?"loglap":/heavy/i.test(t)?"tg":"shiplap"}const dl={shiplap:4.5,weatherboard:4.5,tg:4.5,loglap:4.5,composite:150*Ae,cedar:3.5},Ji=.5,Vu={weatherboard:[38,19],shiplap:[31,12],tg:[34,15],loglap:[62,22]};function Qo(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Vs=n=>`#${n.getHexString()}`,Xa=new Map;function Qi(n,t,e,i=!1){const s=[n,t,e,i].join("|");let o=Xa.get(s);o||Xa.set(s,o=My(n,t,e,i));const r=o.tex.clone();return r.version++,{...o,tex:r}}function gp(n,t,e,i){const s=new ne(i),o=a=>Math.min(255,Math.round(a*255*Da)),r={r:0,g:0,b:0};s.getRGB(r,ze),n.globalCompositeOperation="multiply",n.fillStyle=`rgb(${o(r.r)},${o(r.g)},${o(r.b)})`,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over"}const _p=`rgb(${Math.round(255/Da)},${Math.round(255/Da)},${Math.round(255/Da)})`,vp=n=>n==="cedar"?.85:1;function vy(n,t,e,i){const s=oh,o=2048,r=77,a=s*r,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),h=Qo(t.length*131+(i?991:0));c.fillStyle=_p,c.fillRect(0,0,o,a),c.globalAlpha=vp(t);for(let u=0;u<s;u++){const f=(u*7+3)%s,g=Math.round(h()*o),_=h()>.5;c.save(),_?(c.translate(o,u*r),c.scale(-1,1)):c.translate(0,u*r);for(const m of[g-o,g])c.drawImage(Ls,0,f*Bu+(Bu-r)/2,o,r,m,0,o,r);c.restore()}if(c.globalAlpha=1,t==="cedar")for(let u=0;u<s;u++){const f=h();c.fillStyle=f>.5?`rgba(70,32,14,${(f-.5)*.55})`:`rgba(255,226,190,${(.5-f)*.34})`,c.fillRect(0,u*r,o,r)}gp(c,o,a,n);for(let u=0;u<s;u++)Kh(c,t,e,u*r,r,o);const d=new vi(l);return d.wrapS=d.wrapT=Wn,d.colorSpace=ze,d.anisotropy=8,i&&(d.rotation=Math.PI/2,d.center.set(0,0)),{tex:d,tileW:rh,tileH:s*dl[t]}}function Kh(n,t,e,i,s,o){let r;if(t==="weatherboard")r=n.createLinearGradient(0,i,0,i+s),r.addColorStop(0,"rgba(0,0,0,0.38)"),r.addColorStop(.14,"rgba(0,0,0,0.16)"),r.addColorStop(.5,"rgba(0,0,0,0.02)"),r.addColorStop(.95,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.06)"),n.fillStyle=r,n.fillRect(0,i,o,s),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,i+s-3,o,3);else if(t==="shiplap"){const a=s*.2;r=n.createLinearGradient(0,i,0,i+a),r.addColorStop(0,"rgba(0,0,0,0.34)"),r.addColorStop(.55,"rgba(0,0,0,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.07)"),n.fillStyle=r,n.fillRect(0,i,o,a),n.fillStyle="rgba(0,0,0,0.34)",n.fillRect(0,i+s-3,o,2),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,i+s-1,o,1)}else if(t==="loglap"){r=n.createLinearGradient(0,i,0,i+s);const a=[[0,.62],[.035,.4],[.1,.14],[.2,.02],[.8,.02],[.9,.12],[.965,.36],[1,.62]];for(const[l,c]of a)r.addColorStop(l,`rgba(0,0,0,${e?c*.72:c})`);n.fillStyle=r,n.fillRect(0,i,o,s)}else n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(0,i+s-6,o,2),n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(0,i+s-4,o,3),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,i+s-1,o,1),n.fillRect(0,i,o,2)}function xy(n,t,e){const r=document.createElement("canvas");r.width=16,r.height=8*77;const a=r.getContext("2d");a.fillStyle=Vs(new ne(n)),a.fillRect(0,0,16,8*77);for(let c=0;c<8;c++)Kh(a,t,!0,c*77,77,16);const l=new vi(r);return l.wrapS=l.wrapT=Wn,l.colorSpace=ze,l.anisotropy=8,e&&(l.rotation=Math.PI/2,l.center.set(0,0)),{tex:l,tileW:60,tileH:8*dl[t]}}function My(n,t,e,i){if(e&&t!=="composite")return xy(n,t,i);if(Ls&&t!=="composite")return vy(n,t,e,i);const s=10,o=1024,r=o/s,a=document.createElement("canvas");a.width=a.height=o;const l=a.getContext("2d"),c=Qo(n^(e?77:3)^(i?991:0)^t.length*131),h=new ne(n),d=e?.05:.11;for(let _=0;_<s;_++){const m=Math.round(_*r),p=1+(c()-.5)*(e?.05:t==="cedar"?.34:.14),y=(c()-.5)*(e?0:.035),w=h.clone().multiplyScalar(p);w.r=Math.min(1,w.r+y),w.b=Math.max(0,w.b-y),l.fillStyle=Vs(w),l.fillRect(0,m,o,r+1);for(let x=0;x<46;x++){const R=m+4+c()*(r-8),E=c()*o,A=160+c()*700,I=d*(.3+c()*.9);l.fillStyle=c()>.3?`rgba(60,36,14,${I})`:`rgba(255,244,220,${I*.8})`;const M=c()>.85?2:1;l.fillRect(E,R,A,M),E+A>o&&l.fillRect(E-o,R,A,M)}if(!e&&t!=="cedar"&&c()<.3){const x=40+c()*(o-80),R=m+r*(.3+c()*.4),E=5+c()*7,A=l.createRadialGradient(x,R,0,x,R,E*2.2);A.addColorStop(0,"rgba(70,40,15,0.55)"),A.addColorStop(.45,"rgba(80,48,20,0.25)"),A.addColorStop(1,"rgba(80,48,20,0)"),l.fillStyle=A,l.beginPath(),l.ellipse(x,R,E*2.6,E*1.5,0,0,Math.PI*2),l.fill()}Kh(l,t,e,m,r,o)}const u=new vi(a);u.wrapS=u.wrapT=Wn,u.colorSpace=ze,u.anisotropy=8;const f=60,g=s*dl[t];return i&&(u.rotation=Math.PI/2,u.center.set(0,0)),{tex:u,tileW:f,tileH:g}}const qa=new Map;function wy(n,t){const e=`${n}|${t}`;let i=qa.get(e);return i||qa.set(e,i=yy(n,t)),i=i.clone(),i.version++,i}function yy(n,t){if(t){const c=document.createElement("canvas");c.width=c.height=8;const h=c.getContext("2d");h.fillStyle=Vs(new ne(n)),h.fillRect(0,0,8,8);const d=new vi(c);return d.wrapS=d.wrapT=Wn,d.colorSpace=ze,d}if(Ls){const c=document.createElement("canvas");c.width=Ls.width,c.height=Ls.height;const h=c.getContext("2d");h.fillStyle=_p,h.fillRect(0,0,c.width,c.height),h.globalAlpha=vp(null),h.drawImage(Ls,0,0),h.globalAlpha=1,gp(h,c.width,c.height,n);const d=new vi(c);return d.wrapS=d.wrapT=Wn,d.colorSpace=ze,d.anisotropy=8,d}const e=1024,i=document.createElement("canvas");i.width=e,i.height=e/2;const s=i.getContext("2d"),o=Qo(n^4242),r=i.height,a=t?.035:.12;s.fillStyle=Vs(new ne(n)),s.fillRect(0,0,e,r);for(let c=0;c<26&&!t;c++)s.fillStyle=o()>.5?`rgba(120,66,20,${.05*o()})`:`rgba(255,236,200,${.08*o()})`,s.fillRect(0,o()*r,e,8+o()*40);for(let c=0;c<900;c++){const h=o()*r,d=o()*e,u=120+o()*640,f=a*(.25+o());s.fillStyle=o()>.32?`rgba(88,46,14,${f})`:`rgba(255,240,212,${f*.8})`,s.fillRect(d,h,u,o()>.9?2:1),d+u>e&&s.fillRect(d-e,h,u,1)}if(!t)for(let c=0;c<7;c++){const h=o()*e,d=o()*r,u=5+o()*5,f=s.createRadialGradient(h,d,0,h,d,u*2);f.addColorStop(0,"rgba(84,42,12,0.6)"),f.addColorStop(.5,"rgba(96,52,18,0.26)"),f.addColorStop(1,"rgba(96,52,18,0)"),s.fillStyle=f,s.beginPath(),s.ellipse(h,d,u*2.4,u*1.4,0,0,Math.PI*2),s.fill()}const l=new vi(i);return l.wrapS=l.wrapT=Wn,l.colorSpace=ze,l.anisotropy=8,l}let vr=null;function Sy(){if(!vr){const t=document.createElement("canvas");t.width=4,t.height=128;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(112,126,134,0.5)"),i.addColorStop(.35,"rgba(58,66,70,0.44)"),i.addColorStop(1,"rgba(26,28,28,0.42)"),e.fillStyle=i,e.fillRect(0,0,4,128),vr=new vi(t),vr.colorSpace=ze}const n=vr.clone();return n.version++,n}let ss=null;function by(){if(!ss){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=Qo(909),o=512/4;for(let r=0;r<4;r++){const a=new ne(10259047).multiplyScalar(.94+s()*.12);i.fillStyle=Vs(a),i.fillRect(0,r*o,512,o);for(let l=0;l<90;l++)i.fillStyle=`rgba(${s()>.5?"60,48,28":"240,226,196"},${.03+s()*.07})`,i.fillRect(s()*512,r*o+s()*o,60+s()*260,1);for(let l=9;l<o-8;l+=9)i.fillStyle="rgba(38,28,14,0.3)",i.fillRect(0,r*o+l,512,3),i.fillStyle="rgba(255,246,222,0.13)",i.fillRect(0,r*o+l+3,512,2);i.fillStyle="rgba(22,16,8,0.8)",i.fillRect(0,r*o+o-5,512,5)}ss=new vi(e),ss.wrapS=ss.wrapT=Wn,ss.colorSpace=ze,ss.anisotropy=8}const n=ss.clone();return n.version++,n}function Ey(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=Qo(n),o=512/4;for(let a=0;a<4;a++)for(let l=0;l<2;l++){const c=(a*.37+l*.5)%1*512,h=Vs(new ne(n).multiplyScalar(.93+s()*.14));for(const d of[c,c-512])i.fillStyle=h,i.fillRect(d,a*o,512/2,o);for(let d=0;d<60;d++){const u=a*o+s()*o,f=60+s()*180,g=c+s()*(512/2-f);i.fillStyle=`rgba(${s()>.4?"60,42,26":"255,246,226"},${.03+s()*.06})`;for(const _ of[g,g-512])i.fillRect(_,u,f,1+s())}i.fillStyle="rgba(40,28,18,0.35)";for(const d of[c,c-512])i.fillRect(d,a*o,1.5,o);i.fillRect(0,a*o,512,1.5)}const r=new vi(e);return r.wrapS=r.wrapT=Wn,r.colorSpace=ze,r.anisotropy=8,r}const lh=new Map;function Ty(n){let t=lh.get(n);return t||lh.set(n,t=Ay(n)),t}function Ay(n){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=Qo(n);i.fillStyle=Vs(new ne(n)),i.fillRect(0,0,256,256);for(let r=0;r<5200;r++)i.fillStyle=s()>.5?`rgba(255,255,255,${.03+s()*.07})`:`rgba(0,0,0,${.04+s()*.1})`,i.fillRect(s()*256,s()*256,1+s(),1+s());const o=new vi(e);return o.wrapS=o.wrapT=Wn,o.colorSpace=ze,o}function Li(n,t,e,i,s,o){if(Be(n)){if(t==="front")return o;if(t==="back")return s;const r=e/i;return t==="left"?s+r*(o-s):o-r*(o-s)}return t==="left"||t==="right"?s:e<=i/2?s+e/(i/2)*(o-s):s+(i-e)/(i/2)*(o-s)}function Ry(n,t,e,i,s){return!Be(n)&&(t==="front"||t==="back")?[{u0:0,u1:e/2,h0:i,h1:s},{u0:e/2,u1:e,h0:s,h1:i}]:[{u0:0,u1:e,h0:Li(n,t,0,e,i,s),h1:Li(n,t,e,e,i,s)}]}function Cy(n,t,e,i,s,o=0){const r=new cl,a=o,l=e-o,c=h=>Li(n,t,h,e,i,s);return r.moveTo(a,0),r.lineTo(l,0),r.lineTo(l,c(l)),!Be(n)&&(t==="front"||t==="back")&&r.lineTo(e/2,s),r.lineTo(a,c(a)),r.lineTo(a,0),r}function $u(n,t=!1,e=null){if(e){const s=dr+Kp(e);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:s+n.heightIn}}if(t&&(n.kind==="door"||vh(n))){const s=dr+(n.sillIn??0);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:n.heightIn+s}}if(n.kind==="door")return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:dr,v1:Math.min(n.heightIn,Hu)+dr};const i=Hu+dr;return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:i-n.heightIn,v1:i}}function Iy(n,t,e){const i={front:{o:new F(-t/2,0,e/2),u:new F(1,0,0),n:new F(0,0,1)},back:{o:new F(t/2,0,-e/2),u:new F(-1,0,0),n:new F(0,0,-1)},left:{o:new F(-t/2,0,-e/2),u:new F(0,0,1),n:new F(-1,0,0)},right:{o:new F(t/2,0,e/2),u:new F(0,0,-1),n:new F(1,0,0)}}[n],s=new fe().makeBasis(i.u,is,i.n.clone().negate());return s.setPosition(i.o),{...i,m:s}}function Ly(n,t="lbl"){const e=document.createElement("div");return e.className=t,e.textContent=n,new Iw(e)}function Py(n,t,e=!1){var zt,St,Lt,ce,pt,Ot,Qt;const i=new ci,s=[],o=un(n)?0:ry,r=n.walls.front.frameLengthIn+(Be(n)?o*2:0),a=n.walls.left.frameLengthIn+(Be(n)?0:o*2),l=(n.eavesMm??1880)*Ae,c=(n.ridgeMm??2184)*Ae,h=_y(n),d=h==="tg"||h==="loglap",{colour:u,painted:f}=my(n),g=new ne(u),_=q=>g.clone().multiplyScalar(q),m=f?.7:.86,p=Qi(u,h,f,((zt=n.studio)==null?void 0:zt.boards)==="vertical");p.tex.repeat.set(1/p.tileW,1/p.tileH);const y=h==="loglap",w=y?new ae({color:_(.42),roughness:1}):new ae({map:p.tex,roughness:m}),x=new ae({map:p.tex,roughness:m}),R=new ae({color:_(.72),roughness:.95}),E=new ae({color:2893859,roughness:1}),A=new ae({color:13225168,roughness:.38,metalness:.55}),I=new ae({color:dy[Co(n)],roughness:.45,side:e?An:ki}),M=un(n),v=!!n.summer,T=(q,J,ot,et)=>{const st=$u(q,M,v?cd(q,n):null);if(st.u0+=et,st.u1+=et,M||v||q.kind==="door")return st;const P=Math.max(0,st.v1-(Math.min(Li(n,J,st.u0,ot,l,c),Li(n,J,st.u1,ot,l,c))-1.2));return{...st,v0:st.v0-P,v1:st.v1-P}},U=y?Ji+.1:.12,N=v?Zp(n):U,k=(St=n.summer)!=null&&St.verandahFt?n.summer.verandahFt*12:0,L=wy(_(f?1:1.03).getHex(),f),B=new ae({map:L,roughness:f?.62:.74,side:An}),j=new ae({color:1776153,roughness:.48,metalness:.35}),W=new ae({map:Sy(),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.2,side:An}),ct=Qi(13081187,"tg",!1);ct.tex.repeat.set(1/ct.tileW,1/ct.tileH);const Et=!un(n)||!!n.studio.pack&&n.studio.pack!=="ultimate"?new ae({map:ct.tex,color:11577500,roughness:.95,side:An}):new ae({color:n.studio.pack?14210509:12170926,roughness:1,side:An}),kt=h==="composite",ie=((Lt=hy.find(([q])=>q.test(`${n.treatment??""} ${n.cladding??""}`)))==null?void 0:Lt[1])??6581363,Q=new ae({color:kt?ie:_(h==="cedar"?.9:1),roughness:m}),ut=50*Ae,Ct=y?Ji+.08:14*Ae,_t=y?100*Ae:50*Ae,Wt=y?19*Ae:14*Ae,te=[],Jt={},me=!!((ce=n.studio)!=null&&ce.pack),rt=110*Ae,at=(q,J=!0)=>(q.castShadow=J,q.receiveShadow=!0,i.add(q),q);for(const q of de){let J=function(dt){const Mt=P(dt),he=Mt.u1-Mt.u0,Yt=Mt.v1-Mt.v0;Mt.u0+he/2,Mt.v0+Yt/2;const Ut=ot.openings.filter(Rt=>Rt!==dt).map(P),oe=(Rt,Ft,Pt)=>{const Kt=Math.min(1e9,...Rt.filter(Se=>Se>-.01));return Kt<Ft?Kt<Pt?Kt/2:1.5:Ft<3?Ft:1.5},b=Rt=>Math.min(1e9,...xe.map(Rt).filter(Ft=>Ft>-.01)),O=et?Vu[h][0]*Ae:0,V=Rt=>({left:Math.min(oe(Ut.map(Ft=>Mt.u0-Ft.u1),Mt.u0-O,Rt),b(Ft=>Mt.u0-Ft[1])),right:Math.min(oe(Ut.map(Ft=>Ft.u0-Mt.u1),st-Mt.u1-O,Rt),b(Ft=>Ft[0]-Mt.u1))}),X=Rt=>{const Ft=y?Ji-.1:0;for(const[Pt,Kt]of[[Rt.dark,E],[Rt.timber,B],[Rt.glass,W],[Rt.iron,j],[Rt.stud,A]])Pt.empty||Tt(Pt.geometry(),Kt,Ft)},z=11+de.indexOf(q)*977+ot.openings.indexOf(dt)*131,ft=!!t&&dt.id===t,At=v?cd(dt,n):null;if(At){const Rt=ec(z),Ft=V(5.2);dt.kind==="door"?qw(Rt,At,Mt,dt.hinges,Ft):Yw(Rt,At,Mt,!!dt.opening,Ft,ft),X(Rt);return}if(M){const Rt=(Kt,Se)=>Math.max(.3,Math.min(ut,Se-_t,...Kt.filter(Te=>Te>=0).map(Te=>Te/2))),Ft=dt.corner==="L"?0:Rt(Ut.map(Kt=>Mt.u0-Kt.u1),Mt.u0),Pt=dt.corner==="R"?0:Rt(Ut.map(Kt=>Kt.u0-Mt.u1),st-Mt.u1);{const Kt=new Fn(90+K*7+ot.openings.indexOf(dt));Kt.mitred(Mt.u0,Mt.u1,Mt.v0,Mt.v1,Ft,Pt,dt.sillIn?ut:0,ut,0,Ct),Tt(Kt.geometry(),kt?Q:B)}if(kt){for(const Kt of Ql(Mt.v0+6,Mt.v1-4))Ft>1&&$t(Mt.u0-Ft/2,Kt,Ct),Pt>1&&$t(Mt.u1+Pt/2,Kt,Ct);for(const Kt of Ql(Mt.u0+4,Mt.u1-4))$t(Kt,Mt.v1+ut/2,Ct),dt.sillIn&&$t(Kt,Mt.v0-ut/2,Ct)}}if(vh(dt)){const Rt=ec();ny(Rt,Mt,{door:dt.kind==="door",opening:!!dt.opening,transomIn:dt.transomIn,casement:dt.casement,topHung:dt.topHung,midrailIn:dt.midrailIn,hinge:dt.hinges==="L"?1:-1,glass:dt.glass,leaded:dt.leaded,corner:dt.corner,lightIn:dt.lightIn,ajar:e},ft);for(const[Ft,Pt]of[[Rt.timber,I],[Rt.glass,W],[Rt.dark,E],[Rt.stud,Co(n)==="White"?I:A]])Ft.empty||Tt(Ft.geometry(),Pt);return}const Bt=ec(z),Ht=V(3.2);dt.kind==="door"?ey(Bt,Mt,{pair:he>40,hinges:dt.hinges,strips:!M,stable:/stable/i.test(`${dt.type} ${dt.label}`),ironwork:y||/sd/i.test(dt.type??"")?"band":h==="tg"?"tee15":"tee9"},Ht):d||dt.panes||dt.opening?Jw(Bt,Mt,dt.panes??1,!!dt.opening,Ht,ft):Kw(Bt,Mt,Ht),X(Bt)};const ot=n.walls[q],et=(q==="front"||q==="back")===Be(n)?o:0,st=ot.frameLengthIn+et*2,P=dt=>T(dt,q,st,et),Y=dt=>{const Mt=Cy(n,q,st,l,c,dt);for(const he of ot.openings){const Yt=P(he),Ut=new qc;he.corner&&(Yt.u0=Math.max(dt+.03,Yt.u0),Yt.u1=Math.min(st-dt-.03,Yt.u1)),Ut.moveTo(Yt.u0,Yt.v0),Ut.lineTo(Yt.u1,Yt.v0),Ut.lineTo(Yt.u1,Yt.v1),Ut.lineTo(Yt.u0,Yt.v1),Ut.lineTo(Yt.u0,Yt.v0),Mt.holes.push(Ut)}return Mt},G=Y(0),H=new br(G,{depth:hr,bevelEnabled:!1}),K=de.indexOf(q),nt=dt=>{var he;const Mt=dt.clone();if(dt.map){Mt.map=dt.map.clone(),Mt.map.version++;const Yt=((he=n.studio)==null?void 0:he.boards)==="vertical",Ut=K*.29,oe=K*5/16;Mt.map.offset.set(Yt?oe:Ut,Yt?Ut:oe)}return Mt},vt=new jt(H,[nt(w),R]),it=Iy(q,r,a);Jt[q]={o:it.o.clone().addScaledVector(it.u,et),u:it.u.clone(),n:it.n.clone()},vt.applyMatrix4(it.m),at(vt);const Gt=new jt(me?new br(Y(hr+.1),{depth:rt-hr,bevelEnabled:!1}):new Xh(G),Et);Gt.applyMatrix4(new fe().makeTranslation(0,0,hr+.05)),Gt.applyMatrix4(it.m),at(Gt);const mt=(dt,Mt,he,Yt,Ut,oe,b,O=!0)=>{const V=new jt(new ue(dt,Mt,he),Yt);return V.applyMatrix4(new fe().makeBasis(it.u,is,it.n)),V.position.copy(it.o).addScaledVector(it.u,Ut).addScaledVector(is,oe).addScaledVector(it.n,b),at(V,O)},Tt=(dt,Mt,he=0)=>{const Yt=new jt(dt,Mt);return Yt.applyMatrix4(new fe().makeBasis(it.u,is,it.n)),Yt.position.copy(it.o).addScaledVector(it.n,he),at(Yt,Mt!==W)},$t=(dt,Mt,he)=>te.push(it.o.clone().addScaledVector(it.u,dt).addScaledVector(is,Mt).addScaledVector(it.n,he));y&&Tt(Gw(st,Ry(n,q,st,l,c),ot.openings.map(dt=>P(dt)),dl.loglap,Ji,{w:1,h:1}),nt(x));const ee=q==="front"||q==="back";for(const dt of[0,1]){const Mt=Li(n,q,dt*st,st,l,c),he=Yt=>dt?st-Yt:Yt;if(M){const Yt=ee?Wt:0,Ut=_t-(ee?0:Wt),oe=new Fn(60+K*7+dt),b=dt?st-Ut+Yt:-Yt,O=ot.openings.find(z=>z.corner===(dt?"R":"L")),V=O&&P(O),X=V?[[0,V.v0],[V.v1,Mt]]:[[0,Mt]];for(const[z,ft]of X)oe.board(b,b+Ut,z,ft,0,Wt,!0);if(Tt(oe.geometry(),kt?Q:B),kt)for(const z of Ql(7,Mt-9))(!V||z<V.v0-1||z>V.v1+1)&&$t(he(_t*.42),z,Wt)}else if(ee===Be(n)){const[Yt,Ut]=Vu[h].map(O=>O*Ae),oe=y?Ji+.05:.1,b=new Fn(60+K*7+dt);b.board(dt?st-Yt:-oe,dt?st+oe:Yt,0,Mt,-Ut,oe,!0),Tt(b.geometry(),B),mt(.12,Mt,.06,R,he(Yt+.05),Mt/2,(y?Ji*.6:0)+.03,!1)}}const xe=Yp(n,q).map(dt=>[et+dt-Sa.w/2,et+dt+Sa.w/2]);xe.forEach(([dt,Mt],he)=>{const Yt=new Fn(90+K*7+he),Ut=Math.min(Li(n,q,dt,st,l,c),Li(n,q,Mt,st,l,c));Yt.board(dt,Mt,0,Ut,0,Sa.d+(y?Ji:0),!0),Tt(Yt.geometry(),B)}),ot.openings.forEach((dt,Mt)=>{const he=i.children.length;J(dt);for(let Yt=he;Yt<i.children.length;Yt++)i.children[Yt].userData.opening={wall:q,idx:Mt}});const pe=Be(n)?{front:"Front · high side",back:"Back · low side",left:"Left end",right:"Right end"}[q]:q[0].toUpperCase()+q.slice(1),Ie=15+(q==="front"?k:0),_e=new Ga({color:5989458}),Xt=new ci,ge=(dt,Mt,he,Yt)=>{const Ut=new jt(new ue(dt,.12,Mt),_e);Ut.position.set(he,0,Yt),Xt.add(Ut)};ge(st,.7,0,0),ge(.7,9,-st/2,0),ge(.7,9,st/2,0),Xt.applyMatrix4(new fe().makeBasis(it.u,is,it.n)),Xt.position.copy(it.o).addScaledVector(it.u,st/2).addScaledVector(it.n,Ie).setY(-3.3),Xt.userData.normal=it.n.clone(),i.add(Xt);const ve=Ly(`${pe} · ${ls(n,q)}${(pt=n.studio)!=null&&pt.onSite&&(q==="front"||q==="back")?` · ${n.studio.onSite}`:""}`);ve.position.copy(it.o).addScaledVector(it.u,st/2).addScaledVector(it.n,Ie+9).setY(-3.3),ve.userData.normal=it.n.clone(),i.add(ve)}if(te.length){const q=new Xl(new wo(.14,8,6),new ae({color:new ne(ie).multiplyScalar(.6),roughness:.6}),te.length);te.forEach((J,ot)=>q.setMatrixAt(ot,new fe().makeTranslation(J))),i.add(q)}const D=new ae({color:8219216,roughness:1}),Vt=at(new jt(new ue(r+.6,1.1,a+.6),new ae({color:_(.7),roughness:1})));Vt.position.y=-.55;const ht=Jc[((Ot=n.studio)==null?void 0:Ot.floor)??""],Nt=ht?(()=>{const q=Ey(ht);return q.repeat.set(r/48,a/32),new ae({map:q,roughness:.75})})():Et,xt=at(new jt(new ue(r-1.6,.06,a-1.6),Nt),!1);xt.position.y=.04;{const q=v?2.4:.4,J=r/2-.85,ot=a/2-.85,et=[],st=[],P=G=>{for(const H of[0,1,2,0,2,3])et.push(...G[H]),st.push(G[H][0],G[H][2])};if(Be(n))P([[-J,l-q,-ot],[J,l-q,-ot],[J,c-q,ot],[-J,c-q,ot]]);else for(const G of[-1,1])P([[0,c-q,-ot],[0,c-q,ot],[G*J,l-q,ot],[G*J,l-q,-ot]]);const Y=new pn;Y.setAttribute("position",new we(et,3)),Y.setAttribute("uv",new we(st,2)),Y.computeVertexNormals(),s.push(at(new jt(Y,Et),!1))}if(M&&tt(),M){const q=new ae({color:9077848,roughness:.95}),J=45*Ae,ot=45*Ae,et=-1.1-J/2,st=[];for(let P=0;P<a-ot-.5;P+=12)st.push(P);st.push(a-ot);for(const P of st)at(new jt(new ue(r-ot*2,J,ot),q)).position.set(0,et,-a/2+ot/2+P);for(const P of[-1,1])at(new jt(new ue(ot,J,a),q)).position.set(P*(r/2-ot/2),et,0)}else{const q=Be(n),J=q?r:a,ot=q?a:r,et=Math.max(3,Math.round(ot/12)+1);for(let st=0;st<et;st++){const P=at(new jt(q?new ue(J+.2,2.4,1.6):new ue(1.6,2.4,J+.2),D)),Y=-ot/2+1+st*(ot-2)/(et-1);q?P.position.set(0,-2.3,Y):P.position.set(Y,-2.3,0)}}let Zt=400;const It=(q,J,ot)=>{const et=new Fn(++Zt),st=q>=ot,P=st?q:ot,Y=st?ot:q;et.board(-P/2,P/2,-J/2,J/2,-Y/2,Y/2),et.quad([P/2,-J/2,-Y/2],[-P/2,-J/2,-Y/2],[-P/2,J/2,-Y/2],[P/2,J/2,-Y/2]);const G=new jt(et.geometry(),B);return st||(G.rotation.y=Math.PI/2),G},C=Ty(gy(n)),S=(q,J)=>{const ot=C.clone();return ot.version++,ot.repeat.set(q/26,J/26),new ae({map:ot,roughness:.97})},$=.4,Z=125*Ae;if(Be(n)&&M){const q={front:24,back:4,left:0,right:0,...((Qt=n.studio)==null?void 0:Qt.overhangIn)??{}},J=c-l,ot=a,et=Math.atan2(J,ot),st=Math.cos(et),P=190*Ae,Y=Math.sqrt(J*J+ot*ot)+(q.front+q.back)/st,G=r+q.left+q.right,H=new ae({color:2434858,roughness:.82}),K=Ro(n),nt=new ae({color:_(f?.95:.8),roughness:m}),vt=K==="Match cladding"?nt:new ae({color:xa[K],roughness:.55}),it=new ci;it.add(new jt(new ue(G,Ne,Y),H));const Gt=Ut=>{const oe=Qi(u,"tg",!1);return oe.tex.repeat.set(Ut/oe.tileW,.25),oe.tex.offset.y=Ut%7/8,new ae({map:oe.tex,roughness:m})},mt=(Ut,oe,b,O)=>{const V=new jt(new ue(Ut,P,oe),h==="cedar"&&K==="Match cladding"?Gt(Math.max(Ut,oe)):vt);V.position.set(b,-P/2+Ne/2+.4,O),it.add(V)};mt(G+1.6,.8,0,Y/2+.4),mt(G+1.6,.8,0,-Y/2-.4),mt(.8,Y+1.6,-G/2-.4,0),mt(.8,Y+1.6,G/2+.4,0);const Tt=Ne/2+.4-P;if(kt&&K!=="Match cladding"){const Ut=Ne/2+.4-P/2,oe=[];for(const V of[-1,1])for(const X of[-1,1]){const z=new jt(new ue(2.4,P+.1,2.4),vt);z.position.set(V*(G/2-.3),Ut,X*(Y/2-.3)),it.add(z)}const b=V=>Array.from({length:Math.max(2,Math.round(V/30))},(X,z,ft=Math.max(2,Math.round(V/30)))=>-V/2+7+z*(V-14)/(ft-1));for(const V of[-.7,.7]){for(const X of b(G))for(const z of[-1,1])oe.push(new F(X,Ut+V,z*(Y/2+.82)));for(const X of b(Y))for(const z of[-1,1])oe.push(new F(z*(G/2+.82),Ut+V,X))}const O=new Xl(new wo(.24,10,6),vt,oe.length);oe.forEach((V,X)=>O.setMatrixAt(X,new fe().makeTranslation(V))),it.add(O)}const $t=new ae({color:kt&&K!=="Match cladding"?xa[K]:xa.Anthracite,roughness:.55}),ee=38*Ae,xe=28*Ae,pe=-Y/2-.8,Ie=new jt(new ue(G+1.6,ee,xe),$t);Ie.position.set(0,Tt+ee/2,pe-xe/2),it.add(Ie);const _e=new jt(new ue(G+1.6,xe,32*Ae),$t);_e.rotation.x=Math.PI/5,_e.position.set(0,Tt+.24,pe-xe/2-.6),it.add(_e);const Xt=kt&&K!=="Match cladding",ge=(Ut,oe,b=!1)=>{const O=Qi(u,"tg",f,b);return O.tex.repeat.set((b?oe:Ut)/O.tileW,(b?Ut:oe)/O.tileH),new jt(new ue(Ut,.7,oe),Xt?vt:new ae({map:O.tex,roughness:m}))},ve=q.front/st,dt=q.back/st,Mt=Y-ve-dt;for(const[Ut,oe]of[[q.left,-1],[q.right,1]])if(Ut>0){const b=ge(Ut,Mt,!0);b.position.set(oe*(G/2-Ut/2),Tt+.35,(dt-ve)/2),it.add(b)}if(ve>0){const Ut=ge(G,ve);Ut.position.set(0,Tt+.35,Y/2-ve/2),it.add(Ut)}if(dt>0){const Ut=ge(G,dt);Ut.position.set(0,Tt+.35,-Y/2+dt/2),it.add(Ut)}it.rotation.x=-et;const he=.4,Yt=new F((q.right-q.left)/2,(c+l)/2-he-Tt/st,0).add(new F(0,Math.sin(et),Math.cos(et)).multiplyScalar((q.front-q.back)/st/2));it.position.copy(Yt),it.traverse(Ut=>{Ut.isMesh&&(Ut.castShadow=!0,Ut.receiveShadow=!0)}),i.add(it),s.push(it)}else if(M)lt();else if(Be(n)){const q=c-l,J=a,ot=Math.atan2(q,J),et=(N-zu)/2,st=(J+N+zu)/Math.cos(ot),P=r+U*2,Y=.8,G=new ci,H=(mt,Tt,$t,ee)=>{mt.position.set(Tt,$t,ee),G.add(mt)};H(new jt(new ue(P,Ne,st),S(P,st)),0,0,0),H(It(P+Y*2,Z,Y),0,Ne/2+$-Z/2,st/2+Y/2);for(const mt of[-1,1])H(It(Y,Z,st+1.4),mt*(P/2+Y/2),Ne/2+$-Z/2,-.7);H(new jt(new ue(P,3.7,.4),S(P,3.7)),0,Ne/2-1.8,-st/2-.2);const K=P,nt=st+.4,vt=-.2;H(new jt(new ue(K,.1,nt),S(K,nt)),0,Ne/2+.05,vt),H(new jt(new ue(K,.1,nt/2),S(K,nt/2)),0,Ne/2+.14,vt+nt/4),G.rotation.x=-ot;const it=1;if(G.position.set(0,(c+l)/2+it+Ne/(2*Math.cos(ot))+Math.tan(ot)*et,et),v){const mt=Qi(u,"tg",f);mt.tex.repeat.set(P/mt.tileW,st/mt.tileH);const Tt=new jt(new ue(P-.9,.3,st-.9),new ae({map:mt.tex,roughness:m}));Tt.position.y=-Ne/2-.15,G.add(Tt);const $t=N/Math.cos(ot)+.6,ee=Qi(u,"tg",f);ee.tex.repeat.set(P/ee.tileW,$t/ee.tileH);const xe=new jt(new ue(P,.5,$t),new ae({map:ee.tex,roughness:m}));xe.position.set(0,Ne/2-Z+.35,st/2-$t/2),G.add(xe)}const Gt=new ae({color:_(.78),roughness:.95});for(const[mt,Tt]of[[a/2-.75,c],[-a/2+.75,l]])at(new jt(new ue(r,it,1.5),Gt)).position.set(0,Tt+it/2,mt);for(const mt of[-r/2+.75,r/2-.75]){const Tt=at(new jt(new ue(1.5,it,Math.hypot(q,J)),Gt));Tt.rotation.x=-ot,Tt.position.set(mt,(c+l)/2+it/2,0)}G.traverse(mt=>{mt.isMesh&&(mt.castShadow=!0,mt.receiveShadow=!0)}),i.add(G)}else{const q=c-l,J=r/2,ot=Math.atan2(q,J),et=Math.sqrt(q*q+J*J)+oy,st=U,P=N,Y=a+st+P,G=(P-st)/2,H=.8,K=Y,nt=v?Qi(u,"tg",f):null;nt&&nt.tex.repeat.set(et/nt.tileW,Y/nt.tileH);const vt=nt?new ae({map:nt.tex,roughness:m}):null,it=new ae({color:_(f?.9:.8),roughness:.9}),Gt=[];for(const mt of[-1,1]){const Tt=new ci;Tt.add(new jt(new ue(et,Ne,Y),S(et,Y)));const $t=new jt(new ue(.35,3.8,Y),S(3.8,Y));$t.position.set(mt*(et/2+.15),Ne/2-1.85,0),$t.rotation.z=mt*ot,Tt.add($t);const ee=Math.cos(ot),xe=Math.sin(ot),pe=ee*et+.4,Ie=c-xe*et+Ne/2-1.6;for(let Xt=-Y/2+3;Xt<Y/2;Xt+=6)Gt.push(new F(mt*pe,Ie,Xt+G));if(v){const Xt=new jt(new ue(et-.6,.5,Y-1),vt);Xt.position.set(0,-Ne/2-.2,0),Tt.add(Xt);for(const ge of[.06,.36,.68,.95]){const ve=new jt(new ue(1.75,1.75,Y-1.6),it);ve.position.set(mt*et*(ge-.5),-Ne/2-1.3,0),Tt.add(ve)}}const _e=(Xt,ge,ve)=>{const dt=Math.tan(ot)*(Ne/2+ve+.1),Mt=ge+dt,he=new jt(new ue(Mt,.1,K),S(Mt,K));he.position.set(mt*(-et/2+Xt-dt+Mt/2),Ne/2+ve,0),Tt.add(he)};_e(0,et+.3,.05),_e(0,Math.min(19.7,et*.48),.14),Tt.rotation.z=-mt*ot,Tt.position.set(mt*Math.cos(ot)*(et/2),c-Math.sin(ot)*(et/2)+Ne/2+.2,G),Tt.traverse(Xt=>{Xt.isMesh&&(Xt.castShadow=!0,Xt.receiveShadow=!0)}),i.add(Tt)}{const mt=Math.tan(ot),Tt=Math.cos(ot)*et+.4+1,$t=c+Ne/2+.2+(Ne/2+$)/Math.cos(ot),ee=(v?5.3:Z)/Math.cos(ot);for(const xe of[1,-1])for(const pe of[-1,1]){const Ie=new Fn(++Zt),_e=(Mt,he,Yt)=>[Mt,$t-Math.abs(Mt)*mt-(he?ee:0),Yt],[Xt,ge]=pe<0?[-Tt,-.02]:[.02,Tt],ve=pe<0?Xt:ge;Ie.quad(_e(Xt,!0,H),_e(ge,!0,H),_e(ge,!1,H),_e(Xt,!1,H),!1,void 0,mt*pe),Ie.quad(_e(Xt,!0,0),_e(Xt,!1,0),_e(ge,!1,0),_e(ge,!0,0),!1,void 0,mt*pe),Ie.quad(_e(Xt,!1,H),_e(ge,!1,H),_e(ge,!1,0),_e(Xt,!1,0),!1,void 0,mt*pe),Ie.quad(_e(Xt,!0,0),_e(ge,!0,0),_e(ge,!0,H),_e(Xt,!0,H),!1,void 0,mt*pe),Ie.quad(_e(ve,!0,0),_e(ve,!0,H),_e(ve,!1,H),_e(ve,!1,0),!0);const dt=at(new jt(Ie.geometry(),B));dt.position.z=xe*(Y/2)+G,xe<0&&(dt.rotation.y=Math.PI)}}if(h!=="weatherboard")for(const mt of[1,-1]){const Tt=new Fn(++Zt),$t=[[0,-5.2],[2.1,0],[0,5.2],[-2.1,0]],ee=.6;Tt.quad([...$t[0],ee],[...$t[1],ee],[...$t[2],ee],[...$t[3],ee],!0);for(let pe=0;pe<4;pe++){const Ie=(pe+1)%4;Tt.quad([...$t[pe],0],[...$t[Ie],0],[...$t[Ie],ee],[...$t[pe],ee],!0)}const xe=at(new jt(Tt.geometry(),B));xe.position.set(0,c-1.2,mt*(Y/2+H)+G),mt<0&&(xe.rotation.y=Math.PI)}if(Gt.length){const mt=new Xl(new wo(.2,6,4),new ae({color:12172477,roughness:.5,metalness:.4}),Gt.length);Gt.forEach((Tt,$t)=>mt.setMatrixAt($t,new fe().makeTranslation(Tt))),i.add(mt)}}if(k){const q=a/2+.2,J=-.15,ot=n.summer.model!=="Kelmarsh",et=by();ot?(et.rotation=Math.PI/2,et.repeat.set(k/40,Math.round(r/4.9)/4)):et.repeat.set(r/40,Math.round(k/4.9)/4);const st=new ae({color:9732703,roughness:.95});at(new jt(new ue(r,1.1,k),[st,st,new ae({map:et,roughness:.92}),st,st,st])).position.set(0,J-.55,q+k/2);for(const[Y,G,H,K]of[[r,1.7,0,k-.85],[r,1.7,0,k/2],[1.7,k,-r/2+.85,k/2],[1.7,k,r/2-.85,k/2]])at(new jt(new ue(Y,2.2,G),st)).position.set(H,J-2.2,q+K);{const G=(vt,it,Gt,mt,Tt,$t,ee=!1)=>{const xe=new Fn;xe.board(-Gt/2,Gt/2,-it/2,it/2,-vt/2,vt/2,ee),xe.quad([-Gt/2,it/2,-vt/2],[Gt/2,it/2,-vt/2],[Gt/2,-it/2,-vt/2],[-Gt/2,-it/2,-vt/2],ee);const pe=new jt(xe.geometry(),B);return pe.rotation.y=Math.PI/2,pe.position.set(mt,Tt,$t),at(pe)},H=(c-l)/a,K=vt=>c+1+(vt-a/2)*H+(Ne-Z+.1)*Math.hypot(1,H),nt=vt=>Be(n)?K(q+k-2.75/2)+.15:l+(c-l)*(1-Math.abs(vt)/(r/2))-.3;for(const vt of[-1,1]){const it=vt*(r/2-1.375),Gt=q+k-2.75/2,mt=nt(it)-J;G(2.75,mt,2.75,it,J+mt/2,Gt,!0);const Tt=k-2.75,$t=q+Tt/2,ee=29;G(2.75,1.9,Tt,it,J+ee,$t),G(2.75,1.9,Tt,it,J+1,$t);const xe=Math.max(1,Math.round(Tt/9)-1);for(let pe=0;pe<=xe;pe++)G(1.9,ee-2.8,1.9,it,J+1.9+(ee-2.8)/2,q+.95+(Tt-1.9)*pe/(xe+1),!0)}}}function lt(){var _e;const q={front:24,back:1,left:4,right:4,...((_e=n.studio)==null?void 0:_e.overhangIn)??{}},J=190*Ae,ot=.4,et=.8,st=r/2,P=(c-l)/st,Y=Math.cos(Math.atan(P)),G=J/Y,H=a/2+q.front,K=-a/2-q.back,nt=H-K,vt=(H+K)/2,it=st+q.left,Gt=st+q.right,mt=Xt=>c-Math.abs(Xt)*P-ot,Tt=new ci,$t=Ro(n),ee=$t==="Match cladding",xe=new ae({color:ee?_(f?.95:.8):xa[$t],roughness:ee?m:.55}),pe=new ae({color:2434858,roughness:.82}),Ie=(Xt,ge,ve,dt,Mt,he,Yt)=>{const Ut=new cl;Ut.moveTo(-ve,Xt(ve)),Ut.lineTo(0,Xt(0)),Ut.lineTo(dt,Xt(dt)),Ut.lineTo(dt,ge(dt)),Ut.lineTo(0,ge(0)),Ut.lineTo(-ve,ge(ve)),Ut.closePath();const oe=new jt(new br(Ut,{depth:he,bevelEnabled:!1}),Yt);oe.position.z=Mt,Tt.add(oe)};Ie(mt,Xt=>mt(Xt)+G,it+et,Gt+et,H,et,xe),Ie(mt,Xt=>mt(Xt)+G,it+et,Gt+et,K-et,et,xe),Ie(Xt=>mt(Xt)+G-1.6,Xt=>mt(Xt)+G-.35,it,Gt,K,nt,pe);for(const[Xt,ge]of[[it,-1],[Gt,1]]){const ve=new jt(new ue(et,G,nt),xe);ve.position.set(ge*(Xt+et/2),mt(Xt)+G/2,vt),Tt.add(ve)}for(const[Xt,ge]of[[it,-1],[Gt,1]]){const ve=Xt/Y,dt=-ge*Math.atan(P),Mt=(Yt,Ut,oe,b)=>{const O=Qi(u,"tg",f);O.tex.repeat.set(Yt/O.tileW,Ut/O.tileH);const V=new jt(new ue(Yt,.6,Ut),!ee&&kt?xe:new ae({map:O.tex,roughness:m}));V.rotation.z=dt,V.position.set(ge*oe*Y,mt(oe*Y)+.35,b),Tt.add(V)};Mt(ve,q.front,ve/2,a/2+q.front/2);const he=ge<0?q.left:q.right;he>0&&Mt(he/Y,a,ve-he/Y/2,0)}Tt.traverse(Xt=>{Xt.isMesh&&(Xt.castShadow=!0,Xt.receiveShadow=!0)}),i.add(Tt),s.push(Tt)}function tt(){const q=n.studio.pack,J=new ae({color:15921644,roughness:.6}),ot=new Ga({color:16774358}),et=(H,K,nt,vt,it,Gt,mt,Tt)=>{const $t=Jt[H],ee=new jt(Tt??new ue(...it),Gt);return ee.applyMatrix4(new fe().makeBasis($t.u,is,$t.n)),ee.position.copy($t.o).addScaledVector($t.u,K).addScaledVector(is,nt).addScaledVector($t.n,vt),mt&&(ee.userData.outside={wall:H,id:mt}),at(ee)},st=-((me?rt:hr)+.4),P=(H,K,nt,vt=9)=>!n.walls[H].openings.some(it=>{const Gt=$u(it,!0);return K>Gt.u0-vt&&K<Gt.u1+vt&&nt>Gt.v0-vt&&nt<Gt.v1+vt});if(q==="plus"||q==="ultimate"){for(let H=0;H<4;H++){const K=r*(H+.5)/4;P("back",K,450*Ae)&&et("back",K,450*Ae,st,[5.8,3.4,.5],J)}if(P("back",r-600*Ae,1600*Ae)&&et("back",r-600*Ae,1600*Ae,st-1,[9,8,3],J),q==="plus")for(const H of["left","right"]){const K=a/2,nt=1750*Ae;P(H,K,nt,5)&&(et(H,K,nt,st-.6,[4.5,4.5,1],J),et(H,K,nt+2.4,st-2.4,[3.6,3.6,3.6],ot,void 0,new wo(2,16,12)))}else for(const H of[-r/3,0,r/3])for(const K of[-a/4,a/4]){const nt=Be(n)?l+(K+a/2)/a*(c-l):c-Math.abs(H)/(r/2)*(c-l),vt=new jt(new As(1.7,1.7,.4,20),ot);vt.position.set(H,nt-.7,K),i.add(vt),s.push(vt)}}if(q==="ultimate")for(const H of de){let K=1;const nt=n.walls[H].frameLengthIn,vt=n.walls[H].openings.filter(it=>!it.sillIn).map(it=>[it.fromLeftIn,it.fromLeftIn+it.widthIn]).sort((it,Gt)=>it[0]-Gt[0]);for(const[it,Gt]of[...vt,[nt-1,nt]])it-K>1&&et(H,(it+K)/2,2.4,st,[it-K,4.8,.7],J),K=Gt}const Y=new ae({color:15001059,roughness:.55}),G=h==="loglap"?Ji:.1;for(const H of n.studio.outside??[])if(H.kind==="light"){const K=1800*Ae;et(H.wall,H.atIn,K,G+.3,[0,0,0],j,H.id,new As(1.5,1.5,.6,20)).rotateX(Math.PI/2),et(H.wall,H.atIn,K,G+1,[.9,.9,1.6],j,H.id),et(H.wall,H.atIn,K,G+2.7,[0,0,0],j,H.id,new As(1.45,1.45,6.6,24));for(const vt of[-1,1])et(H.wall,H.atIn,K+vt*3.32,G+2.7,[0,0,0],ot,H.id,new As(1.1,1.1,.06,20))}else{const Gt=G+4+5.75;et(H.wall,H.atIn,9.6,Gt,[32,22,11.5],Y,H.id),et(H.wall,H.atIn-5,9.6,Gt+11.5/2+.05,[0,0,0],E,H.id,new As(8.6,8.6,.3,32)).rotateX(Math.PI/2);for(let ee=0;ee<4;ee++)et(H.wall,H.atIn-5,9.6,Gt+11.5/2+.3,[0,0,0],Y,H.id,new qh(2.2+ee*2.1,.13,6,36));for(const ee of[-1,1])et(H.wall,H.atIn+ee*11,-2.2,Gt,[2,1.8,11.5+1],E,H.id);const Tt=n.walls[H.wall].frameLengthIn,$t=Li(n,H.wall,H.atIn,Tt,l,c)-11;et(H.wall,H.atIn,$t,st-4,[33,11,8],J)}}return{group:i,width:r,depth:a,ridge:c,eaves:l,walls:Jt,porch:k,lid:s,low:v}}const Ps=25.4,Vn=115,ur=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ai="#243f34",go="#5b6452",Dy="#e6e7e1",Wu="#cfe3ee",Uy="#e05f24",Ny="#f5c542",Rs={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function Fy(n,t,e){const i=n.walls[t].frameLengthIn*Ps,s=e.fromLeftIn*Ps,o=s+e.widthIn*Ps;return t==="back"||t==="right"?[i-o,i-s]:[s,o]}function Oy(n){var s,o,r,a,l,c,h;const t=d=>Number(d)||0,e=d=>({...d,x:t(d.x),y:t(d.y),w:t(d.w),d:t(d.d)}),i=d=>[t(d[0]),t(d[1])];return{partitions:(s=n.partitions)==null?void 0:s.map(e),fittings:(o=n.fittings)==null?void 0:o.map(e),doors:(r=n.doors)==null?void 0:r.filter(d=>d.open in Rs&&d.shut in Rs).map(d=>({...d,x:t(d.x),y:t(d.y),w:t(d.w)})),rooms:(a=n.rooms)==null?void 0:a.map(d=>({...d,x:t(d.x),y:t(d.y)})),sockets:(l=n.sockets)==null?void 0:l.map(i),spots:(c=n.spots)==null?void 0:c.map(i),switches:(h=n.switches)==null?void 0:h.map(i),consumer:n.consumer&&i(n.consumer)}}const ky={left:900,right:900,top:800,bottom:1150};function By(n){var f,g;const t=n.walls.front.frameLengthIn*Ps,e=n.walls.left.frameLengthIn*Ps,i=Oy(((f=n.studio)==null?void 0:f.plan)??{}),s=[],o=ky,r=(_,m,p,y,w,x="")=>s.push(`<rect x="${_}" y="${m}" width="${p}" height="${y}" fill="${w}" ${x}/>`),a=(_,m,p,y=105,w="")=>s.push(`<text x="${_}" y="${m}" font-size="${y}" text-anchor="middle" fill="${ai}" ${w}>${ur(p)}</text>`),l=(_,m="",p=ai)=>s.push(`<path d="${_}" fill="none" stroke="${p}" stroke-width="12" ${m}/>`);r(0,0,t,e,ai),r(Vn,Vn,t-2*Vn,e-2*Vn,"#fbf7ee");for(const _ of i.fittings??[]){const m=_.notIncluded?'stroke="#a3a69b" stroke-width="10" stroke-dasharray="46 34"':'stroke="#9a9d92" stroke-width="12"',p=_.notIncluded?"none":Dy;if(_.kind==="wc"?(r(_.x+_.w*.08,_.y,_.w*.84,_.d*.3,p,`rx="25" ${m}`),s.push(`<ellipse cx="${_.x+_.w/2}" cy="${_.y+_.d*.64}" rx="${_.w*.4}" ry="${_.d*.36}" fill="${p}" ${m}/>`)):_.kind==="basin"?s.push(`<circle cx="${_.x+_.w/2}" cy="${_.y+_.d/2}" r="${_.w/2}" fill="${p}" ${m}/>`):r(_.x,_.y,_.w,_.d,p,m),_.kind==="shower"&&l(`M${_.x} ${_.y+_.d} L${_.x+_.w} ${_.y}`,_.notIncluded?'stroke-dasharray="46 34"':"","#a3a69b"),_.label){const y=_.x+_.w/2+35,w=_.y+_.d/2;s.push(`<text transform="translate(${y} ${w}) rotate(-90)" font-size="105" font-weight="700" text-anchor="middle" fill="${ai}">${ur(_.label)}</text>`,`<text transform="translate(${y+125} ${w}) rotate(-90)" font-size="88" text-anchor="middle" ${_.notIncluded?'font-weight="700" fill="#b3402a">NOT INCLUDED':`fill="${go}">`}</text>`)}}for(const _ of i.partitions??[])r(_.x,_.y,_.w,_.d,go);const c=(_,m,p,y,w)=>{const[x,R]=[_+y[0]*p,m+y[1]*p],[E,A]=[_+w[0]*p,m+w[1]*p];l(`M${_} ${m} L${x} ${R}`),l(`M${x} ${R} A${p} ${p} 0 0 ${y[0]*w[1]-y[1]*w[0]>0?1:0} ${E} ${A}`,'stroke-dasharray="40 30"')};for(const _ of i.doors??[])c(_.x,_.y,_.w,Rs[_.open],Rs[_.shut]);for(const _ of["front","back","left","right"])for(const m of n.walls[_].openings){const[p,y]=Fy(n,_,m),w=_==="front"||_==="back",x=(p+y)/2,R=`${Math.round(m.widthIn*Ps)} x ${Math.round(m.heightIn*Ps)}`,E=_==="front"?e-Vn:_==="right"?t-Vn:0,A=(M,v="")=>w?r(p,E,y-p,Vn,M,v):r(E,p,Vn,y-p,M,v);if(m.kind==="door"){A("#fbf7ee");const M=m.hinges==="L";_==="front"&&c(M?p:y,e,y-p,Rs.down,M?Rs.right:Rs.left)}else A("#fff"),w?r(p,E+22,y-p,Vn-44,Wu,`stroke="${ai}" stroke-width="10"`):r(E+22,p,Vn-44,y-p,Wu,`stroke="${ai}" stroke-width="10"`),m.casement&&l(w?`M${x} ${E+22} v${Vn-44}`:`M${E+22} ${x} h${Vn-44}`);const I=_==="front"?e+(m.kind==="door"?y-p+130:150):-75;w?(a(x,I,R),m.kind==="door"&&a(x,I+115,`opens out, hinged ${m.hinges==="L"?"left":"right"}`,88,'fill-opacity="0.75"')):s.push(`<text transform="translate(${_==="left"?-70:t+150} ${x}) rotate(-90)" font-size="105" text-anchor="middle" fill="${ai}">${R}</text>`)}for(const[_,m]of i.spots??[])s.push(`<circle cx="${_}" cy="${m}" r="62" fill="${Ny}" stroke="#8a6d00" stroke-width="10"/>`);(i.sockets??[]).forEach(([_,m],p)=>{r(_-68,m-68,136,136,Uy,'rx="22"'),s.push(`<text x="${_}" y="${m+36}" font-size="100" font-weight="700" text-anchor="middle" fill="#fff">${p+1}</text>`)});for(const[_,m]of i.switches??[])s.push(`<circle cx="${_}" cy="${m}" r="58" fill="#fff" stroke="${ai}" stroke-width="14"/><text x="${_}" y="${m+30}" font-size="82" font-weight="700" text-anchor="middle" fill="${ai}">S</text>`);if(i.consumer){const[_,m]=i.consumer;r(_-95,m-66,190,132,go,'rx="14"'),s.push(`<text x="${_}" y="${m+32}" font-size="86" font-weight="700" text-anchor="middle" fill="#fff">CU</text>`)}for(const _ of i.rooms??[]){if(_.x<0){s.push(`<text transform="translate(-70 ${_.y}) rotate(-90)" font-size="100" font-weight="700" text-anchor="middle" fill="${ai}">${ur(_.name)}</text>`),(_.lines??[]).forEach((m,p)=>s.push(`<text transform="translate(${-200-p*120} ${_.y}) rotate(-90)" font-size="82" text-anchor="middle" fill="${go}">${ur(m)}</text>`));continue}a(_.x,_.y,_.name,150,'font-weight="700"'),(_.lines??[]).forEach((m,p)=>a(_.x,_.y+150+p*125,m,100,'fill-opacity="0.75"'))}const h=`stroke="${go}" stroke-width="9"`,d=`fill="${go}"`;s.push(`<path d="M0 -330 H${t} M0 -380 v100 M${t} -380 v100 M${t+420} 0 V${e} M${t+370} 0 h100 M${t+370} ${e} h100" fill="none" ${h}/>`);const u=_=>Math.round(_).toLocaleString("en-GB");return s.push(`<text x="${t/2}" y="-400" font-size="125" text-anchor="middle" ${d}>${u(t)}${(g=n.studio)!=null&&g.onSite?` (${ur(n.studio.onSite)})`:""}</text>`,`<text transform="translate(${t+580} ${e/2}) rotate(-90)" font-size="125" text-anchor="middle" ${d}>${u(e)}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 -800 ${t+o.left+o.right} ${e+o.top+o.bottom}" font-family="Inter, 'Segoe UI', Arial, sans-serif">${s.join("")}</svg>`}const xp={kind:"shed",model:"Kelmarsh",roof:"apex",clad:"shiplap",length:8,gable:6,extraIn:0,door:"single",treatment:"complete",paint:null,felt:"20kg",verandahFt:0,picks:{},metres:!1},Vr={single:{type:"d_std",label:"Standard Shed Door",widthIn:25.98,button:"26 Inch"},stable:{type:"d_stable",label:"Stable Door (26in)",widthIn:25.98,button:"26 Inch Stable"},wide:{type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,button:"30 Inch"},double:{type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,button:"53 Inch Double"},sd2:{type:"d_sd_dbl",label:"Super Duty Double Door",widthIn:60.5,button:"60 Inch Double, standard"},sd:{type:"d_sd",label:"Super Duty Door",widthIn:30,button:"30 Inch Single"}},Ya={weatherboard:{button:"Weatherboard (Overlap)",record:"Weatherboard"},shiplap:{button:"Shiplap T&G",record:"Shiplap T&G"},heavy:{button:"Heavy Duty T&G (Flat)",record:"Heavy Duty T&G"},super:{button:"Super Duty 22mm Loglap",record:"22mm Loglap (Super Duty)"}},zy={pent:"Pent",rpent:"Reverse Pent",apex:"Apex",rapex:"Reverse Apex"},Hy=[[0,"Standard Height"],[4,"+4in Extra Height"],[8,"+8in Extra Height"],[12,"+12in Extra Height"]],So={Kelmarsh:{length:8,gable:8,roof:"apex"},Elkington:{length:8,gable:8,roof:"apex"},Welford:{length:12,gable:8,roof:"pent"},Stamford:{length:6,gable:8,roof:"apex"}},Mp=n=>n.roof==="apex"?n.gable:n.length,wp=n=>n.roof==="apex"?n.length:n.gable;function Gy(n,t){n.roof==="apex"?n.gable=t:n.length=t}function Vy(n,t){n.roof==="apex"?n.length=t:n.gable=t}const Xu=n=>n.roof==="pent"||n.roof==="rpent",$y=n=>(n.roof==="apex"?wh(n.gable):Mh(n.length))-2*Dt,ch=(n,t)=>Vr[t].widthIn<=$y(n)+.01&&(t!=="double"||n.kind!=="potting"),yp=n=>n.clad==="weatherboard"&&n.kind==="shed"&&n.gable<10&&n.extraIn<8;function os(n){const t=[];if(n.kind==="summer"&&(n.clad!=="heavy"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),n.kind==="potting"&&(n.clad==="weatherboard"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),(n.roof==="rpent"||n.roof==="rapex")&&yp(n)&&(n.roof=n.roof==="rpent"?"pent":"apex",t.push("The low side of a weatherboard shed is too low for a door, so the door has gone back on the high side. Add 8in of height to have it reversed.")),n.kind!=="summer"){const e=n.clad==="super"&&n.kind==="shed";if(e&&!/^sd/.test(n.door)?n.door="sd2":!e&&/^sd/.test(n.door)&&(n.door="single"),!ch(n,n.door)){const i=(e?["sd","single"]:["wide","single"]).find(s=>ch(n,s))??"single";i!==n.door&&(n.door=i,t.push("That door is too wide for this size, so it's gone back to a smaller one."))}}return n.kind==="shed"&&n.clad==="super"&&n.felt==="20kg"&&(n.felt="40kg"),(n.kind!=="summer"||n.model==="Stamford")&&(n.verandahFt=0),t}function hh(n,t){n.cladding=t.kind==="summer"&&t.model==="Stamford"&&t.clad==="heavy"?"15mm Loglap":Ya[t.clad].record,n.treatment=t.paint??(t.treatment==="complete"||t.kind==="summer"?"Complete 'golden brown' treatment":t.treatment==="base"?"Base Only":"No"),n.covering=t.felt==="epdm"?"EPDM rubber":t.felt==="40kg"?"Black 40kg felt":"Green mineral felt",t.metres?n.metres=!0:delete n.metres,n.summer&&(t.verandahFt?n.summer.verandahFt=t.verandahFt:delete n.summer.verandahFt);const e=Sp(t);return n.eavesMm=e.eavesMm+t.extraIn*25.4,n.ridgeMm=e.ridgeMm+t.extraIn*25.4,n}const Wy=n=>({...n,extraIn:0});function Sp(n){if(n.kind==="summer")return hf({model:n.model,lengthFt:n.length,widthFt:n.gable,cladding:Ya[n.clad].record,roof:Xu(n)?"pent":"apex"});const t=`${n.length} x ${n.gable}`,e=Vr[n.door],i=a=>Xy(Ch({size:t,roof:a,cladding:Ya[n.clad].record,door:e}));if(n.kind==="potting")return qy(n,i(Xu(n)?"pent":"apex"));if(n.roof==="apex"||n.roof==="pent")return i(n.roof);const s=i("pent"),o=s.walls.front.openings;if(n.roof==="rpent")return s.roof="reverse pent",s.walls.front.openings=[],s.walls.back.openings=o,s;const r=i("apex");return r.walls.front.openings=[],r.walls.right.openings=o,r}function Xy(n){for(const t of de)for(let e=0;e<12&&n.walls[t].openings.some(i=>i.kind==="window")&&!(!of(n).some(a=>a.startsWith(t))&&!Ah(n).some(a=>a.startsWith(t)));e++){const i=Yn(n);if(Eh(i,t,"left").ok){n.walls[t].openings=i.walls[t].openings;break}const s=n.walls[t].openings,o=s.filter(a=>a.kind==="window").sort((a,l)=>a.fromLeftIn-l.fromLeftIn).pop(),r=(o.panes??1)-1;r?Object.assign(o,{panes:r,widthIn:Math.round(vn[r]*100)/100,type:`joinery_window_${r}_pane`,label:`${r}-pane window`}):s.splice(s.indexOf(o),1)}return n}function qy(n,t){const e=n.roof==="pent"?"front":"left",i={kind:"door",...Vr[n.door],heightIn:68.5,fromLeftIn:0,hinges:"R"};delete i.button,t.potting=!0;for(const c of de)t.walls[c].openings=[];const s=n.roof==="pent"?"right":"front",o=n.roof==="pent"?"left":"back",r=Dt,a=t.walls[s].frameLengthIn,l=c=>({...mf(!1),fromLeftIn:Math.round(c*100)/100});i.fromLeftIn=Math.round((a-r-i.widthIn)*100)/100,t.walls[s].openings=[...i.fromLeftIn-2*r>=ba?[l(r)]:[],i],a>=ba+2*r&&(t.walls[o].openings=[l(a-r-ba)]);for(let c=4;c>0&&(t.walls[e].openings=Array.from({length:c},(h,d)=>l(d*1e3)),!Eh(t,e,"middle").ok);c--)t.walls[e].openings=[];return t}const Yy=n=>xf(hh(Sp(Wy(n)),n)),ja="https://insheds.co.uk/products/",jy={"weatherboard apex":"weatherboard-apex","weatherboard pent":"weatherboard-pent","shiplap apex":"shiplap-apex","shiplap pent":"shiplap-pent","heavy apex":"heavy-duty-apex","heavy pent":"heavy-duty-pent","super apex":"super-duty-apex","super pent":"super-duty-apex","potting apex":"potting-shed-apex-1","potting pent":"potting-shed-pent",Kelmarsh:"summerhouse-kelmarsh-summer-room-shiplap",Elkington:"summerhouse-elkington-summer-room",Welford:"welford-summerhouse",Stamford:"summerhouse-stamford"};function Ky(n){const t=n.roof==="pent"||n.roof==="rpent"?"pent":"apex";return jy[n.kind==="summer"?n.model:n.kind==="potting"?`potting ${t}`:`${n.clad} ${t}`]??null}function Zy(n,t){let e=t;const i=()=>{throw new Error(`can't read the options at ${e}`)},s=()=>{for(;;){for(;/\s/.test(n[e]??"");)e++;if(n.startsWith("//",e))for(;e<n.length&&n[e]!==`
`;)e++;else if(n.startsWith("/*",e)){const a=n.indexOf("*/",e);e=a<0?i():a+2}else return}},o=()=>{const a=n[e++];let l="";for(;;){e>=n.length&&i();const c=n[e++];if(c===a)return l;if(c!=="\\"){l+=c;continue}const h=n[e++];h==="u"?(l+=String.fromCharCode(parseInt(n.slice(e,e+4),16)),e+=4):h==="x"?(l+=String.fromCharCode(parseInt(n.slice(e,e+2),16)),e+=2):h!==`
`&&(l+={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"}[h]??h)}},r=()=>{s();const a=n[e];if(a==="["){const c=[];for(e++;;){if(s(),n[e]==="]")return e++,c;if(n[e]===","){e++;continue}c.push(r()),s(),n[e]!==","&&n[e]!=="]"&&i()}}if(a==="{"){const c=Object.create(null);for(e++;;){if(s(),n[e]==="}")return e++,c;if(n[e]===","){e++;continue}let h;if(n[e]==='"'||n[e]==="'")h=o();else{const d=/^[\w$-]+/.exec(n.slice(e,e+80));d||i(),h=d[0],e+=h.length}s(),n[e++]!==":"&&i(),c[h]=r(),s(),n[e]!==","&&n[e]!=="}"&&i()}}if(a==='"'||a==="'"||a==="`")return o();const l=/^-?[\w.+$]+/.exec(n.slice(e,e+60));return l||i(),e+=l[0].length,{true:!0,false:!1,null:null,undefined:void 0}[l[0]]??(isNaN(Number(l[0]))?null:/^(true|false|null|undefined)$/.test(l[0])?!1:Number(l[0]))};return r()}const qu=n=>{try{return JSON.parse(String(n??""))}catch{return null}};function bp(n,t,e){var s,o,r,a;const i="option_sets_searchable";for(let l=n.indexOf(i);l>=0;l=n.indexOf(i,l+i.length)){const c=n.indexOf("=",l+i.length);if(c<0||c-l-i.length>9)continue;const h=n.indexOf("[",c);let d;try{d=Zy(n,h)}catch{continue}const u=(s=d.find(m=>{var p,y,w;return(w=(y=(p=m==null?void 0:m.conditions)==null?void 0:p.option_set_products)==null?void 0:y.some)==null?void 0:w.call(y,x=>(x==null?void 0:x.product_id)===`gid://shopify/Product/${t}`)}))==null?void 0:s.data;if(!Array.isArray(u==null?void 0:u.options))continue;const f=m=>Array.isArray(m==null?void 0:m.option_types)&&m.option_types.length>0,g=m=>{const p=String(m.title??"").replace(/balcony/gi,"Verandah"),y=m.option_types.length===1,w=m.type==="checkbox"||+m.multi_select==1||!+m.is_required&&y&&!/paint/i.test(p);return{title:p,multi:w,values:m.option_types.filter(x=>!(w&&/opening window/i.test(x.label??""))).map(x=>{var R;return{label:String(x.label??"").replace(/balcony/gi,"Verandah"),price:+x.additional_price||0,def:!!x.is_default,colour:(R=/#[0-9a-f]{6}/i.exec(String(x.color_code??x.colour_code??"")))==null?void 0:R[0]}})}},_={};for(const m of u.options){if(m.type!=="group")continue;const p=(r=(((o=qu(m.conditions_serialized))==null?void 0:o.conditionOptions)??[]).find(w=>w.id==="variant"))==null?void 0:r.value;if(!p)continue;const y=((a=qu(m.metadata))==null?void 0:a.childOptions)??[];_[p]=y.map(w=>u.options.find(x=>x.id===w)).filter(f).map(g)}if(!Object.keys(_).length&&!u.options.some(m=>m.type==="group"))for(const m of e)_[m]=u.options.filter(p=>p.is_active_option!==0&&f(p)).map(g);return _}return null}const Ma={};function Jy(n){return Ma[n]??(Ma[n]=(async()=>{const t=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[e,i]=await Promise.all([t(`${ja}${n}.js`).then(r=>r.json()),t(`${ja}${n}`).then(r=>r.text())]),s=(e.variants??[]).flatMap(r=>{const a=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(r.title??"");return a?[{title:r.title,a:Math.max(+a[1],+a[2]),b:Math.min(+a[1],+a[2]),pounds:r.price/100}]:[]}),o=bp(i,e.id,s.map(r=>r.title));if(!s.length||!o)throw new Error("no prices on the page");return{variants:s,groups:o}})().catch(t=>{throw delete Ma[n],t}))}function Zh(n,t){const e=Math.max(t.length,t.gable),i=Math.min(t.length,t.gable);return n.variants.find(s=>s.a===e&&s.b===i)??n.variants.filter(s=>s.a>=e&&s.b>=i).sort((s,o)=>s.a*s.b-o.a*o.b||s.pounds-o.pounds)[0]??null}function ul(n,t){const e=Zh(n,t),i=t.length*t.gable;if(e)return n.groups[e.title]??[];const s=[...n.variants].sort((o,r)=>Math.abs(o.a*o.b-i)-Math.abs(r.a*r.b-i))[0];return(n.groups[s==null?void 0:s.title]??[]).map(o=>({...o,values:o.values.map(r=>({...r,price:0}))}))}const Un=(n,t)=>t.test(n.title.trim()),bo=(n,t)=>n.find(e=>Un(e,t)),$e={treatment:/^treatment/i,paint:/paint/i,door:/^door$/i,felt:/roof(ing)? felt/i,roof:/^roof ?type$/i,opening:/opening window/i,verandah:/verandah|veranda/i,cladding:/^(cladding|type)$/i},Jh=n=>/stable/i.test(n)?"stable":/53|double/i.test(n)?"double":/\b30\b/.test(n)?"wide":/\b26\b/.test(n)?"single":null,Ka=n=>/epdm|rubber/i.test(n)?"epdm":/40|heavy/i.test(n)?"40kg":"20kg",Za=n=>/15\s*mm\s*heavy\s*duty/i.test(n.label),Ep=(n,t)=>t.values.find(e=>n.clad==="heavy"?/heavy|15\s*mm\s*loglap/i.test(e.label):n.clad==="super"?/super|loglap/i.test(e.label):/shiplap/i.test(e.label)),Qy={"4x3":[1,0],"4x4":[1,1],"5x5":[2,1],"6x4":[2,2],"7x5":[3,2],"6x6":[2,1],"8x5":[4,2],"8x6":[4,3],"7x7":[3,2],"9x7":[4,3],"10x6":[4,3],"8x8":[4,3],"10x8":[4,3],"12x8":[6,4],"12x5":[4,4],"14x8":[6,5]},Tp=n=>/toughened/i.test(n.label);function Ap(n,t,e){var s;const i=t?(s=Qy[`${t.a}x${t.b}`])==null?void 0:s[e.roof==="pent"||e.roof==="rpent"?1:0]:0;return i&&n.price?Math.round(n.price/i*100)/100:n.price?8:0}const Yu=n=>de.reduce((t,e)=>t+n.walls[e].openings.reduce((i,s)=>i+(s.kind==="window"?s.panes??1:0),0),0),t1=n=>de.some(t=>n.walls[t].openings.some(e=>e.kind==="window"&&e.opening));function Qh(n,t){const e=ul(n,t),i=[],s=bo(e,$e.paint),o=bo(e,$e.door),r=bo(e,$e.felt),a=bo(e,$e.verandah);return e.length&&(t.paint&&!(s!=null&&s.values.some(l=>l.label===t.paint))&&(t.paint=null,i.push("We don't hand paint this one, so the paint has come off.")),o&&!/^sd/.test(t.door)&&!o.values.some(l=>Jh(l.label)===t.door)&&(t.door="single",i.push("That door isn't offered at this size, so it's gone back to the 26 inch one.")),r&&!r.values.some(l=>Ka(l.label)===t.felt)&&(t.felt=Ka(r.values[0].label),i.push("That roof covering isn't offered on this one, so it's gone back to the standard felt.")),t.verandahFt&&!(a!=null&&a.values.some(l=>parseInt(l.label,10)===t.verandahFt))&&(t.verandahFt=0,i.push("There's no verandah on this one."))),i}function e1(n,t,e,i){var f;const s=Zh(n,t);if(!s)return{total:null,lines:[],why:"This is bigger than our standard sizes. We'll quote for your complete design."};const o=ul(n,t),r=t.kind==="summer"?`${t.model} summer house`:t.kind==="potting"?"Potting shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy duty",super:"Super Duty"}[t.clad]} shed`,a=`${Math.max(t.length,t.gable)} x ${Math.min(t.length,t.gable)}`,l=s.a===Math.max(t.length,t.gable)&&s.b===Math.min(t.length,t.gable),c=[{label:`${r}, ${a}${l?"":", made to size"}`,price:s.pounds}],h=(g,_)=>{_>0&&c.push({label:g,price:Math.round(_*100)/100})};t.extraIn&&h(`${t.extraIn}in extra height`,s.pounds*.05*(t.extraIn/4));let d;for(const g of o){let _;if(!Un(g,$e.roof)){if(Un(g,$e.opening)){t.kind==="summer"&&t.model==="Stamford"&&t1(i)&&h("Opening windows",((f=g.values.find(m=>/^yes/i.test(m.label)))==null?void 0:f.price)??0);continue}if(Un(g,$e.paint))_=t.paint?g.values.find(m=>m.label===t.paint):void 0;else if(Un(g,$e.treatment))_=t.paint?void 0:g.values.find(m=>(t.treatment==="complete"?/complete/i:t.treatment==="base"?/base/i:/^no\b/i).test(m.label));else if(Un(g,$e.door))_=g.values.find(m=>Jh(m.label)===t.door);else if(Un(g,$e.felt))_=g.values.find(m=>Ka(m.label)===t.felt);else if(Un(g,$e.verandah))_=t.verandahFt?g.values.find(m=>parseInt(m.label,10)===t.verandahFt):void 0;else if(Un(g,$e.cladding))_=Ep(t,g);else{const m=t.picks[g.title]??(g.multi?[]:g.values.filter(p=>p.def).map(p=>p.label));for(const p of g.values)m.includes(p.label)&&(Tp(p)?h(`Toughened glass, ${Yu(i)} panes`,Ap(p,s,t)*Yu(i)):h(g.multi||/delivery/i.test(g.title)?p.label:`${g.title}: ${p.label}`,p.price));if(t.kind==="summer"&&t.clad==="heavy"){const p=g.values.find(Za);p&&h("15mm heavy duty cladding",p.price)}continue}_&&h(Un(g,$e.paint)?`Hand painted ${_.label}`:Un(g,$e.felt)?t.felt==="epdm"?"EPDM rubber roof":`${_.label} felt`:Un(g,$e.door)?`${_.label} door`:_.label,_.price)}}t.kind==="summer"&&t.model!=="Stamford"&&t.clad==="heavy"&&!o.some(g=>g.values.some(Za))&&(d="Heavy duty on this summer house is priced by the office.");const u=Rh(e,i,{openers:!(t.kind==="summer"&&t.model==="Stamford")});for(const g of u.priced??[])c.push(g);return d?{total:null,lines:[],why:d}:{total:Math.round(c.reduce((g,_)=>g+_.price,0)*100)/100,lines:c}}const Wo=n=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`,n1=n=>/loglap/i.test(n)?"loglap":/heavy/i.test(n)?"heavy":/cedar/i.test(n)?"cedar":/composite/i.test(n)?"composite":null,wa={};function i1(n){const t=`${n.toLowerCase()}-studio`;return wa[t]??(wa[t]=(async()=>{const e=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[i,s]=await Promise.all([e(`${ja}${t}.js`).then(r=>r.json()),e(`${ja}${t}`).then(r=>r.text())]),o=s1(i);if(!o.length)throw new Error("no sizes");return{variants:o,groups:bp(s,i.id,[...new Set(o.map(r=>`${r.length}x${r.depth}`))])??{}}})().catch(e=>{throw delete wa[t],e}))}function s1(n){return(n.variants??[]).flatMap(t=>{var o;const e=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(t.option1??""),i=n1(t.option2??""),s=(o=/^\s*(essential|plus|ultimate)/i.exec(t.option3??""))==null?void 0:o[1].toLowerCase();return e&&i&&s&&t.available!==!1?[{length:+e[1],depth:+e[2],clad:i,pack:s,pounds:+t.price/100,was:(+t.compare_at_price||0)/100}]:[]})}const Rp=(n,t,e=t.pack)=>n.variants.find(i=>i.length===t.length&&i.depth===t.depth&&i.clad===t.clad&&i.pack===e)??null,fl=(n,t)=>!n||n.variants.some(e=>e.length===t.length&&e.depth===t.depth);function Cp(n,t){const e=[...n.variants].sort((i,s)=>Math.abs(i.length-t.length)+Math.abs(i.depth-t.depth)-Math.abs(s.length-t.length)-Math.abs(s.depth-t.depth))[0];return e?n.groups[`${e.length}x${e.depth}`]??[]:[]}const Ip=(n,t)=>Cp(n,t).flatMap(e=>e.values).find(e=>/ground\s*screw/i.test(e.label))??null,Ua=(n,t,e)=>{var i;return n?((i=Cp(n,t).find(s=>e.test(s.title)))==null?void 0:i.values)??[]:[]},Eo=n=>`£${n.toLocaleString("en-GB",Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2})}`,Nn=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),qe=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${Nn(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,Tn=(n,t="")=>`<div class="optrow${t}">${n}</div>`,On=n=>`<div class="plbl">${Nn(n)}</div>`,Xo=n=>`<div class="tip">${n}</div>`,_o=n=>n>0?` <span class="pr">+${Wo(n)}</span>`:"",fr=(n,t,e,i)=>`<details class="acc" ${n.open.has(t)?"open":""} data-sec="${t}"><summary>${e}</summary><div class="accbody">${i}</div></details>`;function Lp(n){return`<div class="topchoice">${On("Building type")}${Tn(qe("kind","shed","Shed",n==="shed")+qe("kind","summer","Summer House",n==="summer")+qe("kind","potting","Potting Shed",n==="potting"))}
    ${Tn(qe("kind","garden","Garden Rooms",n==="garden"))}</div>`}function o1(n,t,e){if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!n.product)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const i=e1(n.product,n.c,t,n.rec);return i.total===null?`<b class="big-price">Contact us for a quote</b><small>${Nn(i.why)}</small>`:`<b class="big-price">${Wo(i.total)}</b><button type="button" class="link" data-c="summary" aria-expanded="${e}">${e?"Hide what's included ▴":"See what's included ▾"}</button>
    ${e?`<div class="sum">${i.lines.map(s=>`<div><span>${Nn(s.label)}</span><span>${Wo(s.price)}</span></div>`).join("")}</div>`:""}`}function r1(n){const{c:t}=n,e=t.metres,i=o=>e?(o*.3048).toFixed(2):String(Math.round(o*100)/100),s=(o,r,a)=>`<label class="field"><span>${r} (${e?"m":"ft"})</span><input type="number" name="${o}" value="${i(a)}" min="${e?.9:3}" max="${e?12:40}" step="${e?.1:1}" inputmode="decimal"></label>`;return Tn(qe("unit","ft","Feet",!e)+qe("unit","m","Metres",e))+`<div class="fields">${s("width","Width",Mp(t))}${s("depth","Depth",wp(t))}</div>`}function a1(n){const{rec:t,c:e}=n,i=hm(t),s=dm(t),o=Br(t)&&!t.summer&&!t.potting,r=(c,h,d,u)=>Tn(`${qe(c,"-1","−",!1,` aria-label="${d}"`)}<span class="optbtn sel count" aria-live="polite">${h}</span>${qe(c,"1","+",!1,` aria-label="${u}"`)}`);let a=On("Windows")+r("windows",`${i} window${i===1?"":"s"}`,"One fewer window","One more window")+Xo(o?"Windows side by side are made as one frame of up to four. Drag a window along its wall to move it.":"Use + and − to change how many, then drag them along the walls to where you want them.");const l=de.filter(c=>t.walls[c].openings.some(h=>h.kind==="window"));if(l.length){const c=h=>Be(t)&&(h==="left"||h==="right")?`${h==="left"?"Left":"Right"} end`:`${h[0].toUpperCase()}${h.slice(1)} wall`;a+=`<div class="aligns">${On("Position windows")}${l.map(h=>{const d=t.walls[h].openings.reduce((f,g)=>f+(g.kind==="window"?o?g.panes??1:1:0),0),u=h==="left"?[["right","Towards front"],["middle","Centre"],["left","Towards back"]]:h==="right"?[["left","Towards front"],["middle","Centre"],["right","Towards back"]]:[["left","Towards left"],["middle","Centre"],["right","Towards right"]];return`<div class="atitle">${c(h)} · ${d} window${d===1?"":"s"}</div>${Tn(u.map(([f,g])=>qe("align",`${h}:${f}`,g)).join(""))}`}).join("")}</div>`,a+=On("Opening windows")+r("openers",`${s} of ${t.summer||t.potting||!o?i:de.reduce((h,d)=>h+t.walls[d].openings.filter(u=>u.kind==="window").length,0)} opening`,"One fewer opening window","One more opening window")+Xo(`Click any window on the building to choose which ones open.${e.kind==="shed"&&!o?" Standard windows are fixed, so an opening one is made as a joinery window.":""}`)}return a}const l1={No:"None"};function c1(n){var u;const{c:t,product:e}=n,i=e?ul(e,t):h1(t),s=e?Zh(e,t):null;let o=a1(n);const r=f=>bo(i,f),a=f=>f>4?" wrap":"",l=r($e.treatment),c=r($e.paint);if(t.kind==="summer"?o+=On("Treatment")+Xo("Every summer house is treated before it leaves us, so there's nothing to add."):l&&(o+=On(l.title)+(t.paint?Tn('<span class="optbtn sel">Full treatment, included with paint</span>'):Tn(l.values.map(f=>{const g=/complete/i.test(f.label)?"complete":/base/i.test(f.label)?"base":"no";return qe("treatment",g,Nn(f.label)+_o(f.price),t.treatment===g)}).join("")))),c){const f=((u=c.values[0])==null?void 0:u.price)??0;o+=On(c.title)+Tn(qe("paint","","None",!t.paint))+`<div class="swatches">${c.values.map(g=>`<button type="button" class="sw${t.paint===g.label?" sel":""}" data-c="paint" data-v="${Nn(g.label)}" style="background:${g.colour??"#ccc"}" title="${Nn(g.label)}" aria-label="${Nn(g.label)}"${t.paint===g.label?' aria-pressed="true"':""}></button>`).join("")}</div>`+Xo(`${t.paint?`<b>${Nn(t.paint)}.</b> `:""}${t.kind==="summer"||t.paint||t.treatment!=="complete"?"":"Treated golden brown to start with; choose No to leave it untreated. "}${f?`Hand painting is +${Wo(f)} at this size${t.kind==="summer"?"":", and includes full treatment"}.`:""}`)}if(t.kind!=="summer"){const f=r($e.door),g=t.clad==="super"&&t.kind==="shed"?["sd2","sd"]:["single","stable","wide","double"],_=f&&!/^sd/.test(g[0])?f.values.flatMap(m=>{const p=Jh(m.label);return p?[{k:p,label:m.label,price:m.price}]:[]}):g.map(m=>({k:m,label:Vr[m].button,price:0}));o+=On("Door")+Tn(_.filter(m=>ch(t,m.k)).map(m=>qe("door",m.k,Nn(m.label)+_o(m.price),t.door===m.k)).join(""))}const h=r($e.verandah);h&&t.kind==="summer"&&t.model!=="Stamford"&&(o+=On(h.title)+Tn(h.values.map(f=>{const g=parseInt(f.label,10)||0;return qe("verandah",String(g),Nn(g?`${g}ft`:"None")+_o(f.price),t.verandahFt===g)}).join("")));const d=r($e.felt);d&&(o+=On(d.title)+Tn(d.values.map(f=>{const g=Ka(f.label);return qe("felt",g,Nn(f.label.replace(/ upgrade$/i,""))+_o(f.price),t.felt===g)}).join("")));for(const f of i){if(Object.values($e).some(m=>Un(f,m)))continue;const g=f.values.filter(m=>!Za(m));if(!g.length)continue;const _=t.picks[f.title]??[];o+=On(f.title)+Tn(g.map(m=>{const p=f.multi||_.length?_.includes(m.label):m.def||!g.some(w=>w.def)&&m===g[0],y=Tp(m)?m.price?` <span class="pr">+${Wo(Ap(m,s,t))} per window</span>`:"":_o(m.price);return qe("pick",`${f.multi?"m":"s"}:${f.title}:${m.label}`,Nn(l1[m.label]??m.label)+y,p)}).join(""),a(g.length))}return o}const h1=n=>{const t=(s,o,...r)=>({title:s,multi:o,values:r.map((a,l)=>({label:a,price:0,def:!o&&l===0}))}),e={title:"Hand Painted",multi:!1,values:[["Anthracite","#343643"],["Battleship Grey","#515662"],["Black","#1e191b"],["Forest Green","#5a685c"],["French Grey","#c8c8ab"],["Gardenia","#fffbe8"],["Light Grey","#c4c3c8"],["Sage Green","#97a58c"]].map(([s,o])=>({label:s,price:0,def:!1,colour:o}))},i=[t("Delivery and Assembly",!1,"Delivery Only","Delivery & Assembly"),t("Groundworks",!0,"Groundscrew Base")];return n.kind==="summer"?[e,t("Verandah",!1,"No Verandah","2' Verandah","3' Verandah","4' Verandah"),t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),...i]:[t("Treatment",!1,"No","Base Only","Complete 'golden brown' treatment"),e,t("Roofing Felt",!1,...n.clad==="super"?[]:["20kg"],"40kg","EPDM Rubber roof upgrade"),t("Full Length Shelf",!1,"No","1","2"),t("Add-ons",!0,"3×3 Treated Bearers","Internal Breathable Lining","Toughened Glass"),...i]};function d1(n){const{c:t}=n,e=h=>`<div class="optstack">${h}</div>`,i=yp(t),s=t.kind==="shed"?["pent","rpent","apex","rapex"]:["pent","apex"],o=n.product?ul(n.product,t):[],r=bo(o,$e.cladding),a=o.flatMap(h=>h.values).find(Za),l=h=>{var d;return _o(r&&((d=Ep({...t,clad:h},r))==null?void 0:d.price)||(t.kind==="summer"&&h==="heavy"?(a==null?void 0:a.price)??0:0))};let c=Lp(t.kind)+fr(n,"size","Size",r1(n))+fr(n,"height","Height",e(Hy.map(([h,d])=>qe("height",String(h),d,t.extraIn===h)).join(""))+Xo("Extra height adds 5% of the building price for every 4in."))+fr(n,"roof","Roof type",e(s.map(h=>qe("roof",h,zy[h],t.roof===h,i&&/^r/.test(h)?" disabled":"")).join(""))+(t.kind==="shed"?Xo(i?"The low side of a weatherboard shed is 5ft 6in, too low for a door. Add 8in of height to have the roof reversed.":"Reverse Pent has the door on the low side. Reverse Apex has it on the long side, under the eaves."):""));return t.kind==="summer"?c+=`<div class="topchoice">${On("Summer house")}${Tn(["Kelmarsh","Elkington","Welford","Stamford"].map(h=>qe("model",h,h,t.model===h)).join(""))}
      ${On("Cladding")}${Tn(qe("clad","shiplap","Shiplap 12mm",t.clad!=="heavy")+qe("clad","heavy",(t.model==="Stamford"?"Loglap 15mm":"Heavy Duty 15mm")+l("heavy"),t.clad==="heavy"))}</div>`:c+=fr(n,"clad","Cladding",e((t.kind==="potting"?["shiplap","heavy","super"]:["weatherboard","shiplap","heavy","super"]).map(h=>qe("clad",h,Ya[h].button+l(h),t.clad===h)).join(""))),c+fr(n,"options","Options &amp; extras",c1(n))}const En=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ts=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${En(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,es=n=>`<div class="plbl">${En(n)}</div>`,ju=n=>`<div class="tip">${n}</div>`,Na=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},Fa=n=>`${(n*.3048).toFixed(2)}m`,dh=n=>{const t=n.metres?Fa:Na;return`${t(n.length)} x ${t(n.depth)}`},Pp=n=>[...fl(n.product,n.c)?[]:["Your own size"],...zw(n.standard,n.rec)];function u1(n){const{c:t,product:e}=n,i=Pp(n);if(i.length)return`<b class="big-price">Contact us for a quote</b><small>We price these ourselves: ${En([...new Set(i)].join(", ").toLowerCase())}. Carry on until it's how you want it, then call us on <a href="tel:01858575618">01858 575618</a> and we'll quote for the lot.</small>`;if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!e)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const s=Rp(e,t),o=t.base?Ip(e,t):null;return s?`<b class="big-price">${Eo(s.pounds+((o==null?void 0:o.price)??0))}</b><small>${t.model} Studio ${dh(t)}, ${cs[t.clad].label}, ${yo[t.pack].label}${o?` (${Eo(s.pounds)} + ${En(o.label.toLowerCase())} ${Eo(o.price)})`:""}.${s.was>s.pounds?` Was ${Eo(s.was+((o==null?void 0:o.price)??0))}.`:""} Includes VAT.</small>`:`<b class="big-price">Contact us for a price</b><small>We don't have a price for this combination. Try another cladding or package.</small>`}const Ri=n=>`<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 8h64v48H0z" fill="#e4e5df"/><path d="M0 16h64M0 24h64M0 32h64M0 40h64M0 48h64" stroke="#cfd1c8"/><path d="M0 0h64v8H0z" fill="#5b6452"/>${n}</svg>`,Ss=(n,t,e,i,s="")=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" fill="#a9bcc0" stroke="#2f3639" stroke-width="2.6"/>${s}`,ns=(n,t=2.2)=>`<path d="${n}" stroke="#2f3639" stroke-width="${t}" fill="none"/>`,ya=(n,t,e,i)=>{let s="";for(let o=1;o<3;o++)s+=`M${n+e*o/3} ${t}v${i}`;for(let o=1;o<3;o++)s+=`M${n} ${t+i*o/3}h${e}`;return`<path d="${s}" stroke="#eef1ef" stroke-width=".8"/>`},f1={win1000:Ri(Ss(21,14,22,41)),win600:Ri(Ss(25,14,14,41,ns("M25 34h14"))),winLeaded:Ri(Ss(17,17,30,22,ya(19,19,12,18)+ya(33,19,12,18)+ns("M32 17v22"))),corner:Ri(`<path d="M44 8h20v48H44z" fill="#d3d5cd"/>${Ss(14,18,30,21,ns("M29 18v21"))}<path d="M44 18l14 2v17l-14 2z" fill="#8fa3a8" stroke="#2f3639" stroke-width="2.4"/>${ns("M44 17v23",4)}`),doorDouble:Ri(Ss(16,14,32,41,ns("M32 14v41",4)+ns("M29 35v4M35 35v4",1.6))),doorLeaded:Ri(Ss(16,14,32,41,ya(18,16,12,17)+ya(34,16,12,17)+'<path d="M16 35h32v20H16z" fill="#3c4447"/>'+ns("M32 14v41",3))),doorSingle:Ri(Ss(23,14,18,41,ns("M38 35v4",1.8))),light:Ri('<path d="M29 24h6v14h-6z" fill="#1c1b1a"/><path d="M29 24l-5-11h16l-5 11zM29 38l-6 14h18l-6-14z" fill="#fff0c2" opacity=".85"/>'),ac:Ri('<rect x="13" y="28" width="38" height="24" rx="2" fill="#f3f4f2" stroke="#9aa09c"/><circle cx="26" cy="40" r="9" fill="#3a3d3c"/><circle cx="26" cy="40" r="5.5" fill="none" stroke="#e8eae7"/><path d="M40 33h8M40 37h8M40 41h8" stroke="#b9beb9"/>')},uh=(n,t,e)=>e?`at the front ${e==="R"?"right":"left"} corner`:`on the ${Lr[t]}`;function p1(n){var k;const{c:t,product:e,rec:i}=n,s=(L,B,j)=>`<details class="acc" ${n.open.has(L)?"open":""} data-sec="${L}"><summary>${B}</summary><div class="accbody">${j}</div></details>`,o=cs[t.clad],r=Pp(n);let a=Lp("garden")+`<div class="topchoice">${es("Studio")}<div class="optgrid three">${Zc.map(L=>ts("studio",L,L,t.model===L)).join("")}</div></div>`;const l=L=>t.metres?`${Fa(L)}<small>${Na(L)}</small>`:`${Na(L)}<small>${Fa(L)}</small>`,c=(L,B)=>L-B,h=e?[...new Set(e.variants.map(L=>L.length))].sort(c):[t.length],d=e?[...new Set(e.variants.filter(L=>L.length===t.length||!h.includes(t.length)).map(L=>L.depth))].sort(c):[t.depth],u=Er(e,t),f=L=>t.metres?(L*.3048).toFixed(2):String(Math.round(L*100)/100),g=t.metres?"m":"ft",_=t.metres?Fa:Na,m=(L,B,j)=>`<label class="field"><span>${B} (${g})</span><input type="number" name="${L}" value="${f(j)}" step="${t.metres?.1:.5}" inputmode="decimal"></label>`;a+=s("size","Size",`<div class="optrow">${ts("runit","ft","Feet",!t.metres)}${ts("runit","m","Metres",t.metres)}</div>
    ${es("Length, across the front")}<div class="optgrid five">${h.map(L=>ts("rlength",String(L),l(L),t.length===L)).join("")}</div>
    ${es("Depth, front to back")}<div class="optgrid five">${d.map(L=>ts("rdepth",String(L),l(L),t.depth===L)).join("")}</div>
    ${es("Or type your own size")}<div class="fields">${m("rlength","Length",t.length)}${m("rdepth","Depth",t.depth)}</div>
    <p class="note">${fl(e,t)?`Any size from ${_(u[0])} x ${_(u[1])} up to ${_(40)} x ${_(40)}. We quote for anything that isn't one of the sizes above.`:"This is your own size, so we'll quote for it. Press a size above to go back to a priced one."}</p>`);const p=Ua(e,t,/paint/i),y=Ua(e,t,/composite/i),w=(L,B,j,W)=>`<button type="button" class="sw${W?" sel":""}" data-c="${L}" data-v="${En(B)}" style="background:${j}" title="${En(B)}" aria-label="${En(B)}"${W?' aria-pressed="true"':""}></button>`,x=o.colours==="paint"?p.length?p.map(L=>[L.label,th[L.label]??L.colour??"#ccc"]):Object.entries(th):o.colours?y.length?y.map(L=>[L.label,Qc[L.label]??"#999"]):Object.entries(Qc):[];a+=s("clad","Cladding and colour",`<div class="optgrid two">${Object.keys(cs).map(L=>ts("rclad",L,`${cs[L].label}<small>${cs[L].note}</small>`,t.clad===L)).join("")}</div>
    ${x.length?`${es("Colour")}<div class="swatches">${x.map(([L,B])=>w("rcolour",L,B,t.colour===L)).join("")}</div><div class="swname">${En(t.colour)}</div>`:'<p class="note">Cedar has a UV protective clear coat, which keeps its colour.</p>'}`);const R=Ua(e,t,/laminate/i).map(L=>L.label),E=L=>`#${L.toString(16).padStart(6,"0")}`;a+=s("pack","Package",`<div class="packs">${Object.keys(yo).map(L=>{const B=!r.length&&e?Rp(e,t,L):null;return`<button type="button" class="pack${t.pack===L?" sel":""}" data-c="rpack" data-v="${L}"${t.pack===L?' aria-pressed="true"':""}><span class="pk"><b>${yo[L].label}</b><b>${B?Eo(B.pounds):""}</b></span><ul>${yo[L].includes(t.clad).map(j=>`<li>${j}</li>`).join("")}</ul></button>`}).join("")}</div>${yo[t.pack].laminate?`${es("Laminate floor")}<div class="swatches">${(R.length?R:Object.keys(Jc)).map(L=>w("rfloor",L,E(Jc[L]??12101004),t.floor===L)).join("")}</div><div class="swname">${En(t.floor)}</div>`:""}
    <p class="note">Electrical packages are the wiring inside. Connecting it to your house is arranged separately. Press Roof off to see inside.</p>`);const A=e?Ip(e,t):null;a+=s("base","Base",`<button type="button" class="tickrow${t.base?" sel":""}" data-c="rbase" data-v="" role="checkbox" aria-checked="${t.base}"><i></i><span>${En((A==null?void 0:A.label)??"Groundscrew Base")}</span><b>${A&&!r.includes("Your own size")?`+ ${Eo(A.price)}`:""}</b></button>
    <p class="note">${t.base?"On a timber frame on ground screws, which we supply and fit.":"It needs a firm, level base. Add the ground screw base and we'll supply and fit it."}</p>`);const I=new Map(Ns(n.standard).map(L=>[L.id,L])),M=Ns(i).map(L=>{const B=I.get(L.id),j=B&&(B.wall!==L.wall||Math.abs(B.o.fromLeftIn-L.o.fromLeftIn)>.2),W=L.o.corner?"1200 + 600":`${Math.round(L.o.widthIn*25.4)} × ${Math.round(L.o.heightIn*25.4)}`;return`<div class="placed${n.selected===L.id?" sel":""}"><div class="row" data-c="rselect" data-v="${L.id}"><span class="nm">${En(L.o.label??L.o.kind)}<br><small>${W}mm, ${uh(n,L.wall,L.o.corner)}${B?j?" · moved":"":" · added"}</small></span>
      ${L.o.kind==="door"?Dp(L.id,L.o):""}<button type="button" class="rm" data-c="rremove" data-v="${L.id}">Remove</button></div></div>`}).join(""),v=fp(n.standard,i),T=(L,B,j,W,ct)=>`<button type="button" class="tile${ct?" off":""}" data-c="radd" data-v="${L}"${ct?' aria-disabled="true"':""}>${f1[L]}<b>${B}</b><small>${j}</small>${W?`<small class="fr">${W}</small>`:""}${ct?`<small class="why">${ct}</small>`:""}</button>`,U=r.some(L=>L!=="Your own size")||Ns(i).some(L=>{const B=I.get(L.id);return!B||B.wall!==L.wall||Math.abs(B.o.fromLeftIn-L.o.fromLeftIn)>.2||nh(B.o)!==nh(L.o)});a+=s("items","Doors and windows",`${ju("Drag a door or window along the wall, or round the corner onto the next one. Moving them doesn't change your price. Adding one or taking one out means we'll quote for it.")}
    <div class="gaptop">${M}</div>
    ${v.length?es("Taken out")+v.map(L=>`<div class="placed"><div class="row still"><span class="nm">${En(L.o.label??L.o.kind)}<br><small>was ${uh(n,L.wall,L.o.corner)}</small></span><button type="button" class="b" data-c="rback" data-v="${L.id}">Put back</button></div></div>`).join(""):""}
    ${Ou(i)||U?`<div class="optrow gaptop">${Ou(i)?ts("rflip","","Flip left to right"):""}${U?ts("rreset","","Back to the standard layout"):""}</div>`:""}
    ${es("Add a door or window")}<p class="note">Press one to put it on the wall you're looking at, then drag it where you want it.</p>
    <div class="tiles">${Object.keys(on).map(L=>T(L,on[L].label,on[L].size,on[L].from,Fw(i,L)?"":L==="corner"?"Needs a clear front corner":"No room left")).join("")}</div>`);const N=((k=i.studio)==null?void 0:k.outside)??[];return a+=s("extras","Lights and air conditioning",`${ju("We price these ourselves, so adding one means we'll quote for it.")}
    <div class="gaptop">${N.map(L=>`<div class="placed${n.selected===L.id?" sel":""}"><div class="row" data-c="rselect" data-v="${L.id}"><span class="nm">${kn[L.kind].label}<br><small>${L.kind==="ac"?"unit outside and unit inside, ":"outside, "}on the ${Lr[L.wall]}</small></span><button type="button" class="rm" data-c="rremove" data-v="${L.id}">Remove</button></div></div>`).join("")}</div>
    <div class="tiles">${["light","ac"].map(L=>T(L,kn[L].label,kn[L].note,"",N.filter(B=>B.kind===L).length>=kn[L].most?L==="ac"?"Already added":"No more can be shown":"")).join("")}</div>`),a}const Er=(n,t)=>n?[Math.min(...n.variants.map(e=>e.length)),Math.min(...n.variants.map(e=>e.depth))]:eh[t.model],Dp=(n,t)=>`<select class="glass" data-glass="${n}" aria-label="Glass in the ${En(t.label??"door").toLowerCase()}">${Object.keys(Nu).map(e=>`<option value="${e}"${nh(t)===e?" selected":""}>${Nu[e]}</option>`).join("")}</select>`;function m1(n){var r,a;const t=(a=(r=n.rec.studio)==null?void 0:r.outside)==null?void 0:a.find(l=>l.id===n.selected),e=Ns(n.rec).find(l=>l.id===n.selected);if(!t&&!e)return null;const i=(t==null?void 0:t.wall)??e.wall,s=e==null?void 0:e.o.corner,o=[["front","Front"],["right","Right"],["back","Back"],["left","Left"]];return`<div class="bar-h"><b>${En(t?kn[t.kind].label:e.o.label??e.o.kind)}</b> <span>${uh(n,i,s)}.${s?"":" Drag it to move it."}</span><button type="button" class="rm" data-c="rremove" data-v="${n.selected}">Remove</button><button type="button" class="x" data-c="rselect" data-v="${n.selected}" aria-label="Close">&times;</button></div>
    ${s?"":`<div class="op-c"><div class="fld"><span>Wall</span><div class="seg">${o.map(([l,c])=>`<button type="button" class="s${l===i?" on":""}" data-c="rwall" data-v="${n.selected}:${l}">${c}</button>`).join("")}</div></div>${(e==null?void 0:e.o.kind)==="door"?`<div class="fld"><span>Glass</span>${Dp(e.id,e.o)}</div>`:""}</div>`}`}const g1={roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Kelmarsh"},walls:{front:{frameLengthIn:118,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_kelmarsh",label:"Kelmarsh double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:37.35,hinges:"R"},{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:96.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:118,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:69.54,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},_1={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"},{kind:"door",type:"d_elkington",label:"Elkington double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:25.35,hinges:"R"},{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:70.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},v1={roof:"pent",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Welford"},walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:6.82,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:27.33,opening:!0,hinges:"R"},{kind:"door",type:"d_welford",label:"Welford double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:47.85,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:92.65,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:113.17,opening:!0,hinges:"R"}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Sage",covering:"Green mineral felt"},x1={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Stamford"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_stamford",label:"Stamford door",widthIn:29.92,heightIn:70.08,fromLeftIn:32.04,hinges:"R"},{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:74.07,opening:!1,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},M1={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Dodd"},walls:{front:{frameLengthIn:142,openings:[{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_dodd",label:"Dodd double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:49.35,hinges:"R"},{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:120.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:142,openings:[]},left:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]},right:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},w1={2693:{job:"2693",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Stone",eavesMm:2089,ridgeMm:2388,studio:{model:"Hartwell",overhangIn:{front:5,back:5,left:6,right:6},fascia:"Anthracite",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:216,openings:[{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:20.44,opening:!1,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:78.47,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:156.19,opening:!1,hinges:"R"}]},back:{frameLengthIn:216,openings:[]},left:{frameLengthIn:132,openings:[]},right:{frameLengthIn:132,openings:[]}}},3551:{job:"3551",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Oak",eavesMm:2019,ridgeMm:2223,studio:{model:"Kilworth",overhangIn:{front:6,back:4,left:6,right:6},fascia:"White",upvc:"White",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:138,openings:[{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:32.97,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:95.82,opening:!1,hinges:"R"}]},back:{frameLengthIn:138,openings:[]},left:{frameLengthIn:96,openings:[]},right:{frameLengthIn:96,openings:[{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:39.37,heightIn:75.98,fromLeftIn:4.57,opening:!0,hinges:"R",transomIn:51.18}]}}},3734:{job:"3734",roof:"pent",cladding:"22mm Loglap",covering:"EPDM rubber",treatment:"Gardenia",eavesMm:2019,ridgeMm:2223,studio:{model:"Foxton",overhangIn:{front:24,back:4,left:0,right:0},partitionsFromLeftIn:[98.43],rooms:["Storage","Garden room"]},walls:{front:{frameLengthIn:236.22,openings:[{kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:18.74,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:111.77,opening:!0,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:141.3,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:206.26,opening:!0,hinges:"R"}]},back:{frameLengthIn:236.22,openings:[]},left:{frameLengthIn:118.11,openings:[]},right:{frameLengthIn:118.11,openings:[]}}},"example-1":{roof:"reverse apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Forest Green",walls:{front:{frameLengthIn:166,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:4},{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:84.5,hinges:"R",opening:!1,panes:1},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:111,hinges:"R",opening:!1}]},back:{frameLengthIn:166,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:36,hinges:"R",opening:!1,panes:1}]},right:{frameLengthIn:91,openings:[]}}},"example-2":{roof:"pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Base Only",walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:15.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:34.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:53.8,hinges:"R",opening:!1},{kind:"door",type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,heightIn:68.5,fromLeftIn:107.5,hinges:"R",opening:!1}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-3":{roof:"pent",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_2_pane",label:"2-pane window",widthIn:38.58,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:2},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:61,hinges:"R",opening:!1}]},back:{frameLengthIn:116,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-4":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"No",walls:{front:{frameLengthIn:47,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:10.5,hinges:"R",opening:!1}]},back:{frameLengthIn:47,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:28,hinges:"R",opening:!0}]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}}},"example-5":{roof:"reverse pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:80,openings:[]},back:{frameLengthIn:80,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:16.9,hinges:"R",opening:!0},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:49.4,hinges:"R",opening:!1}]},left:{frameLengthIn:59,openings:[]},right:{frameLengthIn:59,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:1.5,hinges:"L",opening:!1}]}}},kelmarsh:g1,elkington:_1,welford:v1,stamford:x1,dodd:M1,"shiplap 8x6":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:8.21,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:27.23,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:46.25,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:65.27,opening:!1,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"heavy duty 8x6":{roof:"apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:7.67,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"super duty 10x8":{roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1981,ridgeMm:2286,walls:{front:{frameLengthIn:94,openings:[{kind:"door",type:"d_sd_dbl",label:"Super Duty double doors",widthIn:60.5,heightIn:68.5,fromLeftIn:16.75,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:116,openings:[]},right:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:20.17,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Black 40kg felt"}},To=w1,zi=document.getElementById("view"),si=document.getElementById("info"),Up=15855850,jn=new CM;jn.background=new ne(Up);jn.fog=new Gh(Up,900,2600);const dn=new $n(34,1,1,6e3),De=new RM({antialias:!0,preserveDrawingBuffer:!0});De.setPixelRatio(Math.min(2,window.devicePixelRatio));De.shadowMap.enabled=!0;De.shadowMap.type=Sf;De.toneMapping=Ef;De.toneMappingExposure=1.05;zi.appendChild(De.domElement);const pl=new Lw;pl.domElement.className="labels";zi.appendChild(pl.domElement);const xn=new _w(dn,De.domElement);xn.enableDamping=!0;xn.maxPolarAngle=Math.PI*.49;xn.minDistance=90;xn.maxDistance=900;jn.add(new dw(16777215,14275268,1.45));const xi=new lp(16774108,2.6);xi.castShadow=!0;xi.shadow.mapSize.set(2048,2048);xi.shadow.bias=-4e-4;xi.shadow.normalBias=.6;xi.shadow.radius=5;jn.add(xi,xi.target);const Np=new lp(14674162,.55);Np.position.set(260,160,-220);jn.add(Np);const ml=new jt(new Wh(3e3,64),new ae({color:15133401,roughness:1}));ml.rotation.x=-Math.PI/2;ml.position.y=-3.7;ml.receiveShadow=!0;jn.add(ml);const Nr=new jt(new ue(1,.3,1),new ae({color:14276301,roughness:1}));Nr.position.y=-3.55;Nr.receiveShadow=!0;jn.add(Nr);let tn=null,Pe=null,ti=null;const y1={front:[0,1],back:[0,-1],left:[-1,0],right:[1,0]};function mi(n,t=!0,e=-.6){if(!Pe)return;const[i,s]=y1[n],r=Math.max(Pe.width,Pe.depth+Pe.porch*.6,Pe.ridge*1.2)*1.55/Math.tan(dn.fov*Math.PI/360)/Math.max(1,Math.min(dn.aspect,1.6))+40,a=e,l=i*Math.cos(a)-s*Math.sin(a),c=i*Math.sin(a)+s*Math.cos(a),h=new F(l*r*.6,Pe.ridge*.55+r*(Pe.low?.09:.17),c*r*.6);xn.target.set(0,Pe.ridge*.42,0),t?ti={from:dn.position.clone(),to:h,t:0}:(dn.position.copy(h),xn.update())}function S1(){if(!Pe)return;const n=Math.max(Pe.width,Pe.depth,Pe.ridge),t=Math.atan2(dn.position.x-xn.target.x,dn.position.z-xn.target.z),e=n*1.5;ti={from:dn.position.clone(),to:new F(Math.sin(t)*e,Pe.ridge+n*1.4,Math.cos(t)*e),t:0}}const Ja=new URLSearchParams(location.search);let ye=null,Fr=!1,se=null,gn=null,Oa="loading",qo=!1,Fs=!1,$s=!1,Ui=null,pr="",xr="loading",Or=!1;const Ao=document.getElementById("pricetag"),gi=document.createElement("div"),Uo=document.createElement("div"),$r=document.createElement("div");gi.id="selbar";gi.hidden=!0;Uo.id="toast";Uo.setAttribute("role","status");$r.id="links";$r.innerHTML='<button type="button" data-link="again">Start again</button><button type="button" data-link="doors" class="roomonly" aria-pressed="false">Open doors</button><button type="button" data-link="roof" class="roomonly" aria-pressed="false">Roof off</button><button type="button" data-link="front">Front view</button><button type="button" data-link="reset">Reset view</button>';zi.append(gi,Uo,$r);let Ku=0;function In(n){Uo.textContent=n,Uo.classList.toggle("on",!!n),clearTimeout(Ku),n&&(Ku=window.setTimeout(()=>Uo.classList.remove("on"),5e3))}function Fp(){const n=ye&&Ky(ye);!n||n===pr&&xr!=="missing"||(pr=n,xr="loading",Ui=null,Jy(n).then(t=>{pr===n&&(Ui=t,xr="ready")},()=>{pr===n&&(xr="missing")}).then(()=>{if(pr!==n||!ye||Fr)return;const t=ye.door,e=Ui?Qh(Ui,ye):[];ye.door!==t?di(e,!0):e.length?mh(e):Qa()}))}let td=!1,fh=!1;function Qa(){td?fh=!0:yt&&Ve(yt,!0,!0)}document.querySelector("aside").addEventListener("pointerdown",()=>{td=!0});for(const n of["pointerup","pointercancel"])window.addEventListener(n,()=>setTimeout(()=>{td=!1,fh&&(fh=!1,Qa())}));function di(n=[],t=!1){if(!ye)return;const e=$s;Qe=!0,kp(),$s=!1,He=null,_i="",Fp();const i=Ui?Qh(Ui,ye):[];Xe=Yy(ye),yt=Yn(Xe),Ve(yt,t),In([...n,...i,e?"The doors and windows are back to our standard layout for this building.":""].filter(Boolean).join(" "))}function ed(n={}){document.body.classList.add("designing"),document.querySelector(".sb-title").textContent="Build your garden building",ye={...xp,picks:{},...n},$s=!1,os(ye),di()}let b1=0,Yo=!1;const Op=n=>({length:eh[n][0],depth:eh[n][1]});function kp(){Fr=!1,se=null,qo=Fs=!1,document.body.classList.remove("room")}const E1=()=>({c:se,rec:yt,standard:Xe,product:gn,state:Oa,open:as(),selected:He});function Bp(n=!0){const t=se.model;Oa="loading",gn=null,i1(t).then(e=>{(se==null?void 0:se.model)===t&&(gn=e,Oa="ready")},()=>{(se==null?void 0:se.model)===t&&(Oa="missing")}).then(()=>{if((se==null?void 0:se.model)!==t||!gn){(se==null?void 0:se.model)===t&&Qa();return}const e=se,i=Er(gn,e),s=gn.variants;if(n&&!fl(gn,e)||e.length<i[0]||e.depth<i[1]){const o=a=>Math.abs(a.length-e.length)+Math.abs(a.depth-e.depth),r=[...s].sort((a,l)=>o(a)-o(l))[0];e.length=r.length,e.depth=r.depth,kr();return}nd(),Qa()})}function nd(){se&&Uw(se,Zu(/paint/i),Zu(/composite/i))}const Zu=n=>{const t=se?Ua(gn,se,n).map(e=>e.label):[];return t.length?t:void 0};function kr(n="",t=!1){if(!se)return;const e=Yo;nd(),Xe=Dw(se),yt=Yn(Xe),He=null,_i="",Yo=!1,Ve(yt,t),In([n,e?"The doors and windows are back to the standard layout for this studio.":""].filter(Boolean).join(" "))}function id(n={}){document.body.classList.add("designing","room"),document.querySelector(".sb-title").textContent="Build your garden building",ye??(ye={...xp,picks:{}}),Fr=!0,$s=!1,Qe=!0,qo=Fs=!1,Yo=!1,Or=!1,se={...Pw,...n},kr(),Bp()}function Mr(n,t=""){if(!yt)return!1;const e=Yn(yt),i=n(e);return i.ok?(yt=e,Yo=!0,In(t),Ve(yt,!0),!0):(In(i.why),Ve(yt,!0,!0),!1)}function nc(){const n=dn.position.clone().sub(xn.target);return Math.abs(n.x)>Math.abs(n.z)?n.x>0?"right":"left":n.z>=0?"front":"back"}function ph(n,t,e=""){!se||se.length===n&&se.depth===t||(se.length=n,se.depth=t,kr(e))}function T1(n,t){var s,o,r,a,l,c,h;const e=se,i=()=>{nd();for(const d of[Xe,yt])hp(d,e);In(""),Ve(yt,!0)};if(n==="studio"){if(e.model===t)return;const d=fl(gn,e);e.model=t,kr(),Bp(d)}else if(n==="rlength"){const d=Number(t),u=(gn==null?void 0:gn.variants.filter(f=>f.length===d).map(f=>f.depth))??[];ph(d,!u.length||u.includes(e.depth)?e.depth:u[0])}else if(n==="rdepth")ph(e.length,Number(t));else if(n==="runit")e.metres=t==="m",i();else if(n==="rclad")e.clad=t,i();else if(n==="rcolour")e.colour=t,i();else if(n==="rpack")e.pack=t,i();else if(n==="rfloor")e.floor=t,i();else if(n==="rbase")e.base=!e.base,i();else if(n==="rselect"){He=He===t?null:t;const d=He&&(((s=Ys(yt,t))==null?void 0:s.wall)??((a=(r=(o=yt.studio)==null?void 0:o.outside)==null?void 0:r.find(u=>u.id===t))==null?void 0:a.wall));d&&d!==nc()&&mi(d),Ve(yt,!0,!0)}else if(n==="rremove"){const d=(c=(l=yt.studio)==null?void 0:l.outside)==null?void 0:c.find(f=>f.id===t),u=((h=Ns(yt).find(f=>f.id===t))==null?void 0:h.o.label)??(d?kn[d.kind].label:"That");He===t&&(He=null),Mr(f=>Ow(f,t),`${u} taken out.`)}else if(n==="rback")Mr(d=>kw(d,Xe,t),"Put back.");else if(n==="rwall"){const[d,u]=t.split(":");Mr(f=>dp(f,d,u,null))&&mi(u)}else if(n==="rreset")Yo=!1,kr("Back to the standard studio.",!0);else if(n==="rflip"){Xe=sh(Xe),yt=sh(yt),He=null,In(""),Ve(yt,!0);const d=de.find(u=>yt.walls[u].openings.some(f=>f.kind==="window")&&u!=="front");mi("front",!0,d==="left"?.6:-.6)}else if(n==="radd"){const d=`a${++b1}`;let u;const f=t==="light"||t==="ac"?kn[t].label:on[t].label;Mr(g=>{const _=Nw(g,t,nc(),d);return _.ok&&(u=_.wall),_})&&(He=d,In(`${f} added to the ${Lr[u]}. Drag it where you want it.`),u&&u!==nc()&&mi(u),Ve(yt,!0,!0))}}function A1(n,t){if(!ye)return;if(n==="summary"){Or=!Or,yt&&Ve(yt,!0,!0);return}if(n==="kind"&&t==="garden"){Fr||id();return}if(se&&n!=="kind"){T1(n,t);return}const e=ye,i={...e};if(n==="kind"){if(e.kind===t&&!Fr)return;e.kind!==t&&(e.clad="shiplap"),e.felt==="40kg"&&(e.felt="20kg"),e.kind=t,e.extraIn=0,e.verandahFt=0,t==="summer"?Object.assign(e,So[e.model]):Object.assign(e,{roof:"apex",length:8,gable:6}),di(os(e));return}if(n==="model"){if(e.model===t)return;e.model=t,e.verandahFt=0,e.clad="shiplap",Object.assign(e,So[t]),di(os(e));return}if(n==="roof"){if(e.roof===t)return;e.roof=t,di(os(e));return}if(n==="clad"){if(e.clad===t)return;const o=a=>a==="weatherboard"||a==="shiplap"||e.kind!=="shed";e.clad=t,i.clad==="super"&&e.felt==="40kg"&&(e.felt="20kg");const r=os(e);if($s&&o(i.clad)&&o(e.clad)&&e.roof===i.roof){mh(r);return}di(r,e.roof===i.roof);return}if(n==="door"){const o=t;if(e.door===o||!yt||!Xe)return;if(!$s){e.door=o,di(os(e),!0);return}const{button:r,...a}=Vr[o],l=Yn(yt),c=mm(l,a);if(!c.ok){In(c.why);return}e.door=o,yt=l;for(const h of de){const d=Xe.walls[h].openings.find(u=>u.kind==="door");if(d){Object.assign(d,a);break}}Ve(yt,!0);return}if(n==="windows"||n==="openers"||n==="align"){sd(o=>n==="windows"?t==="1"?um(o):fm(o):n==="openers"?pm(o,t==="1"?1:-1):Eh(o,t.split(":")[0],t.split(":")[1]));return}if(n==="unit")e.metres=t==="m";else if(n==="height")e.extraIn=Number(t);else if(n==="treatment")e.treatment=t;else if(n==="paint")e.paint=t||null;else if(n==="felt")e.felt=t;else if(n==="verandah")e.verandahFt=Number(t);else if(n==="pick"){const[o,r,...a]=t.split(":"),l=a.join(":"),c=e.picks[r]??[];e.picks[r]=o==="s"?[l]:c.includes(l)?c.filter(h=>h!==l):[...c,l],yt&&Ve(yt,!0,!0);return}const s=os(e);e.roof!==i.roof?di(s):(mh(s),e.verandahFt!==i.verandahFt&&mi("front"))}function mh(n=[]){if(!ye||!yt||!Xe)return;Fp();const t=ye.door,e=Ui?Qh(Ui,ye):[];if(ye.door!==t){di([...n,...e],!0);return}hh(Xe,ye),hh(yt,ye),In([...n,...e].join(" ")),Ve(yt,!0)}let Qe=Ja.get("embed")!=="1"||Ja.get("edit")==="1",Xe=null,yt=null,_i="";function No(n,t){ye=null,kp(),document.body.classList.remove("designing"),Qe=t,Xe=xf(jp(Yn(n))),yt=Yn(Xe),_i="",He=null,Ve(yt,!1)}function sd(n){if(!yt)return;const t=Yn(yt),e=n(t);e.ok?(yt=t,_i="",$s=!0):_i=e.why,ye&&(In(_i),_i=""),Ve(yt,!0),e.ok&&(R1(),ka==null||ka())}let gh=null,ka=null;function R1(){if(!gh||!yt||!Xe||!Qe)return;const n=Rh(Xe,yt);window.parent.postMessage({type:"insheds-design-change",record:Mf(yt),extrasTotal:n.total,extrasLines:n.lines,warnings:Ah(yt)},gh)}function zp(){tn&&(jn.remove(tn),tn.traverse(n=>{var e;n.element&&n.element.remove();const t=n;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material])(e=i.map)==null||e.dispose(),i.dispose()}}),tn=null)}const tl=new Set;function gl(n){const t=Py(n,Qe&&!se?He:null,qo);if(Fs)for(const e of t.lid)e.visible=!1;for(const e of ly())tl.has(e)||(De.initTexture(e),tl.add(e));return zp(),tn=t.group,jn.add(tn),Pe=t,t}const fs=document.createElement("div");fs.id="plan";fs.hidden=!0;const gs=document.createElement("button");gs.id="planbtn";gs.hidden=!0;gs.textContent="Floor plan";zi.append(fs,gs);gs.addEventListener("click",()=>{fs.hidden=!fs.hidden,gs.textContent=fs.hidden?"Floor plan":"Back to 3D"});function C1(n){var e;const t=!!((e=n.studio)!=null&&e.plan);gs.hidden=!t,fs.innerHTML=t?By(n):"",t||(fs.hidden=!0,gs.textContent="Floor plan")}function I1(n){const t=Math.max(1,n/200);xn.maxDistance=900*t,Object.assign(jn.fog,{near:900*t,far:2600*t})}function Ju(){const n=document.activeElement;return!n||!(si.contains(n)||Ao.contains(n))?"":n.getAttribute("name")?`[name="${n.getAttribute("name")}"]`:n.dataset.glass?`[data-glass="${n.dataset.glass}"]`:n.dataset.c?`[data-c="${n.dataset.c}"][data-v="${CSS.escape(n.dataset.v??"")}"]`:""}function L1(){for(const n of Array.from($r.querySelectorAll("[data-link=doors],[data-link=roof]"))){const t=n.dataset.link==="doors"?qo:Fs;n.textContent=n.dataset.link==="doors"?t?"Close doors":"Open doors":t?"Roof on":"Roof off",n.setAttribute("aria-pressed",String(t))}}function Ve(n,t=!1,e=!1){var A,I,M;const i=of(n);if(i.length&&!n.walls){zp(),si.innerHTML=`<b>This design can't be drawn</b><br>${i.join("<br>")}`;return}const s=e&&Pe?Pe:gl(n);C1(n);const o=Math.max(s.width,s.depth,s.ridge);if(Nr.scale.set(s.width+30,1,s.depth+s.porch+30),Nr.position.z=s.porch/2,xi.position.set(-o*.9,o*(n.summer?1.15:1.7),o*1.25),Object.assign(xi.shadow.camera,{left:-o*1.3,right:o*1.3,top:o*1.3,bottom:-o*1.3,near:1,far:o*5}),xi.shadow.camera.updateProjectionMatrix(),I1(o),!t){const v=(j,W)=>n.walls[j].openings.some(ct=>ct.kind===W),T=de.filter(j=>v(j,"door")),U=T.find(j=>v(j,"window"))??T[0]??"front",N=["front","right","back","left"],k=N.indexOf(U),L=N[(k+1)%4],B=N[(k+3)%4];mi(U,!1,!v(L,"window")&&v(B,"window")?.6:-.6)}const r={apex:"Apex","reverse apex":"Reverse apex",pent:"Pent","reverse pent":"Reverse pent"}[n.roof],a=(v,T,U,N,k="",L=!1,B="b")=>`<button class="${B}${L?" on":""}" data-act="${v}" data-wall="${T}" data-i="${U}"${k}>${N}</button>`,l=v=>Be(n)?{front:"Front",back:"Back",left:"Left end",right:"Right end"}[v]:v[0].toUpperCase()+v.slice(1),c={front:"F",back:"B",left:"L",right:"R"},h=bh(n);if(se){const v=E1(),T=Ju(),U=m1(v);Ao.hidden=!1,Ao.innerHTML=u1(v),si.innerHTML=p1(v),gi.hidden=!U,U&&(gi.innerHTML=U),L1(),T&&((A=document.querySelector(`aside ${T}`))==null||A.focus({preventScroll:!0}));return}const d=!!ye,u=v=>h.filter(T=>T.kind===v).map(T=>`<div class="cat-item"><span class="nm">${T.label}${d?` <small>+${Wo(vf(n,T.make()))}</small>`:""}</span>${de.map(U=>a("add",U,"",c[U],` data-key="${T.key}" title="Add to the ${l(U).toLowerCase()} wall" aria-label="Add ${T.label} to the ${l(U).toLowerCase()} wall"`,!1,"facebtn")).join("")}</div>`).join(""),f=de.flatMap(v=>n.walls[v].openings.map((T,U)=>({w:v,o:T,i:U})).sort((T,U)=>T.o.fromLeftIn-U.o.fromLeftIn)),g=(v,T)=>`<div class="fld"><span>${T}</span><div class="seg">${v}</div></div>`,_=(v,T,U)=>{const N=T.kind==="door"&&T.widthIn<40,k=g(`${a("move",v,U,"&laquo;",' data-by="-6" title="6in left"',!1,"s")}${a("move",v,U,"&lsaquo;",' data-by="-1" title="1in left"',!1,"s")}${a("move",v,U,"&rsaquo;",' data-by="1" title="1in right"',!1,"s")}${a("move",v,U,"&raquo;",' data-by="6" title="6in right"',!1,"s")}`,"Move"),L=qn(T)?g([1,2,3,4].map(W=>a("panes",v,U,String(W),` data-n="${W}"`,T.panes===W,"s")).join(""),"Panes"):"",B=T.kind==="window"?g(a("open",v,U,"Fixed","",!T.opening,"s")+a("open",v,U,"Opening","",!!T.opening,"s"),"Type"):"",j=N?g(a("hinge",v,U,"Left","",T.hinges==="L","s")+a("hinge",v,U,"Right","",T.hinges!=="L","s"),"Hinged"):"";return`<div class="op-c">${k}${L}${B}${j}</div>`},m=Qe?f.find(v=>v.o.id===He):void 0;gi.hidden=!(m&&ye),m&&ye&&(gi.innerHTML=`<div class="bar-h"><b>${m.o.label??m.o.kind}</b> <span>${l(m.w)}, ${Ds(n,m.o.fromLeftIn)} from the left. Drag to move it.</span>${a("remove",m.w,m.i,"Remove","",!1,"rm")}${a("select",m.w,m.i,"&times;",` data-id="${He}" aria-label="Close"`,!1,"x")}</div>${_(m.w,m.o,m.i)}`);const p=f.length?f.map(({w:v,o:T,i:U})=>{const N=T.id,k=Qe&&He===N;return`<div class="placed${k?" sel":""}"><div class="row" data-act="select" data-wall="${v}" data-i="${U}" data-id="${N}">
      <span class="nm">${T.label??T.kind}<br><small style="color:var(--mute);font-weight:500">${Ds(n,T.fromLeftIn)} from the left · ${Ds(n,T.widthIn)} wide</small></span>
      <span class="face">${l(v)}</span>${Qe?a("remove",v,U,"Remove","",!1,"rm"):""}</div>${k&&!ye?_(v,T,U):""}</div>`}).join(""):'<div class="none">Nothing placed yet.</div>',y=de.map(v=>{const T=il(n,v).length,U=Be(n)?{front:"high side",back:"low side",left:"",right:""}[v]:"";return`<div class="wrow"><div><b>${l(v)}</b><span>${[U,ls(n,v)+(un(n)?"":` (frame ${qp(n.walls[v].frameLengthIn)})`),T===1?"truss in the middle":T>1?`${T} trusses`:""].filter(Boolean).join(" · ")}</span></div>${a("view",v,"","View",' title="Turn the building to this wall"',!1,"b view")}</div>`}).join(""),w=[...i,...Ah(n)],x=Qe&&Xe?Rh(Xe,n):null,R=!!(x&&(x.total||x.lines.length)),E=`<details class="acc" ${as().has("items")?"open":""} data-sec="items"><summary>Doors &amp; windows</summary><div class="accbody">
      ${Qe?`<div class="tip">Pick an item and choose a wall: <b>F</b>ront, <b>B</b>ack, <b>L</b>eft or <b>R</b>ight. Drag a door or window along its wall to move it, or click a placed item below to change it.</div>
      <div class="plbl">Doors</div>${u("door")}
      <div class="plbl">Windows</div>${u("window")}`:""}
      <div class="plbl">Placed items</div>${p}
    </div></details>`;if(Ao.hidden=!d,d){const v={c:ye,rec:n,product:Ui,state:xr,open:as()},T=Ju();Ao.innerHTML=o1(v,Xe,Or)+(w.length?`<p class="warn">${w.join("<br>")}</p>`:""),si.innerHTML=d1(v)+E,T&&((I=document.querySelector(`aside ${T}`))==null||I.focus({preventScroll:!0}));return}si.innerHTML=`<div class="spec"><div class="head">${n.job?`Order ${n.job} · `:""}${n.summer?`${n.summer.model} summer house · ${ld(n)}`:`${ld(n)} ${r.toLowerCase()}`} · ${n.cladding??""}</div>
    <div class="sub">${[nf(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment].filter(Boolean).join(" · ")}</div></div>
    ${Qe?`<div class="price${R?" has":""}"><div class="price-h"><span>Your changes</span><b>${x&&x.total?`+£${x.total}`:x!=null&&x.lines.some(v=>/priced by the office/.test(v))?"Office to price":"No extra cost"}</b></div>${x&&x.lines.length?`<ul>${x.lines.map(v=>`<li>${v}</li>`).join("")}</ul>`:""}
      ${a("reset","","","Start again","",!1,"link")}</div>`:""}
    ${un(n)?`<p class="note">${n.studio.model} garden room · ${ls(n,"front")} x ${ls(n,"left")}${(M=n.studio.rooms)!=null&&M.length?` · ${n.studio.rooms.join(" | ")}`:""}${Qe?`<br>${ud(n)}`:""}</p>`:""}
    ${n.summer&&Qe?`<p class="note">${ud(n)}</p>`:""}
    ${_i?`<p class="msg">${_i}</p>`:""}
    ${w.length?`<p class="warn">${w.join("<br>")}</p>`:""}
    ${E}
    ${Qe&&un(n)?`<details class="acc" ${as().has("finish")?"open":""} data-sec="finish"><summary>Colours</summary><div class="accbody"><div class="plbl">Fascias</div><div class="seg wide">${im.map(v=>a("fascia","","",v,` data-key="${v}"`,Ro(n)===v,"s")).join("")}</div>
      <div class="plbl">UPVC, outside (white inside)</div><div class="seg wide">${om.map(v=>a("upvc","","",v,` data-key="${v}"`,Co(n)===v,"s")).join("")}</div></div></details>`:""}
    ${Qe&&pf(n)?`<details class="acc" ${as().has("finish")?"open":""} data-sec="finish"><summary>Verandah</summary><div class="accbody"><div class="seg wide">${lm.map(v=>a("verandah","","",v?`${v}ft`:"None (18in roof)",` data-n="${v}"`,(n.summer.verandahFt??0)===v,"s")).join("")}</div></div></details>`:""}
    <details class="acc" ${as().has("walls")?"open":""} data-sec="walls"><summary>Walls</summary><div class="accbody">${y}
      <p class="note foot">Each wall is seen from outside and measured from its left end. Window heights are indicative.</p></div></details>`}let He=null;const P1=new Set(["items","finish"]),D1=new Set(["size","options"]),U1=new Set(["size","clad","pack","base","items"]),as=()=>se?U1:ye?D1:P1;si.addEventListener("toggle",n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.sec&&t.isConnected&&(t.open?as().add(t.dataset.sec):as().delete(t.dataset.sec))},!0);let N1=1e3;const od=n=>{if(n.target.closest("select"))return;const t=n.target.closest("[data-c]");if(t){A1(t.dataset.c,t.dataset.v??"");return}const e=n.target.closest("[data-act]");if(!e||!yt)return;const{act:i,wall:s,i:o,by:r,n:a,key:l,id:c}=e.dataset,h=s,d=Number(o);if(i==="view"){mi(h);return}if(i==="select"){He=He===c?null:c,He&&mi(h),Ve(yt,!0);return}if(!(e.classList.contains("on")&&(i==="panes"||i==="open"||i==="hinge"||i==="fascia"||i==="upvc"||i==="verandah"))){if(i==="reset"&&Xe){yt=Yn(Xe),_i="",He=null,Ve(yt,!0);return}i==="remove"&&n.stopPropagation(),sd(u=>{const f=i==="move"?yh(u,h,d,Number(r)):i==="panes"?Sh(u,h,d,Number(a)):i==="open"?ye?_f(u,h,d,!u.walls[h].openings[d].opening):uf(u,h,d):i==="hinge"?am(u,h,d):i==="fascia"?sm(u,l):i==="upvc"?rm(u,l):i==="verandah"?cm(u,Number(a)):i==="remove"?ff(u,h,d):i==="add"?gf(u,h,l):{ok:!1,why:""};if(f.ok&&i==="add"){const g=u.walls[h].openings[u.walls[h].openings.length-1];g.id=`n${N1++}`,He=g.id}return f}),i==="add"&&He&&mi(h)}},Hp=n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.glass&&Mr(i=>Bw(i,t.dataset.glass,t.value))};si.addEventListener("change",Hp);gi.addEventListener("change",Hp);si.addEventListener("click",od);Ao.addEventListener("click",od);gi.addEventListener("click",od);gi.addEventListener("pointerdown",n=>n.stopPropagation());si.addEventListener("change",n=>{const t=n.target;if(se&&(t.name==="rlength"||t.name==="rdepth")){const o=se,r=Number(t.value),a=o.metres?r/.3048:Math.round(r*2)/2,l=Math.abs(a-Math.round(a))<.02?Math.round(a):Math.round(a*1e3)/1e3,c=t.name==="rlength";setTimeout(()=>{if(se!==o)return;const h=Er(gn,o)[c?0:1],d=Math.min(40,Math.max(h,l));if(!(r>0)){In("Type a size, like 15."),Ve(yt,!0,!0);return}const u=Math.abs(d-l)>.01?`The ${o.model} goes from ${dh({...o,length:Er(gn,o)[0],depth:Er(gn,o)[1]})} up to ${dh({...o,length:40,depth:40})}, so it's been set to fit.`:"";if(Math.abs((c?o.length:o.depth)-d)<.01){In(u),Ve(yt,!0,!0);return}ph(c?d:o.length,c?o.depth:d,u)});return}if(!ye||t.name!=="width"&&t.name!=="depth")return;const e=ye,i=Number(t.value),s=e.metres?Math.round(i/.3048):Math.round(i*12)/12;setTimeout(()=>{if(!(s>=3&&s<=40)){In(e.metres?"Sizes run from 0.9m to 12m.":"Sizes run from 3ft to 40ft."),yt&&Ve(yt,!0);return}Math.abs((t.name==="width"?Mp(e):wp(e))-s)<.01||((t.name==="width"?Gy:Vy)(e,s),di(os(e)))})});$r.addEventListener("click",n=>{const t=n.target.dataset.link;if(!t||!yt)return;if(t==="again"){se?id({model:se.model,...Op(se.model)}):(Or=!1,ed());return}if(t==="doors"||t==="roof"){t==="doors"?qo=!qo:Fs=!Fs,Ve(yt,!0),t==="roof"&&Fs&&S1();return}const e=de.find(i=>yt.walls[i].openings.some(s=>s.kind==="door"))??"front";mi(e,!0,t==="front"?0:-.6)});function Gp(){const n=zi.clientWidth,t=zi.clientHeight;De.setSize(n,t),pl.setSize(n,t),dn.aspect=n/t,dn.updateProjectionMatrix()}window.addEventListener("resize",Gp);Gp();const Qu=new F;De.setAnimationLoop(()=>{if(ti){ti.t=Math.min(1,ti.t+.045);const n=1-Math.pow(1-ti.t,3);dn.position.lerpVectors(ti.from,ti.to,n),ti.t>=1&&(ti=null)}xn.update(),tn==null||tn.traverse(n=>{const t=n.userData.normal;t&&(Qu.copy(dn.position).sub(n.position).normalize(),n.visible=t.dot(Qu)>.15)}),De.render(jn,dn),pl.render(jn,dn)});const Vp=["https://crm.insheds.uk","https://bright-start-crm.lovable.app"],F1=n=>Vp.includes(n)||/^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(n)&&n.includes("4406f844");window.addEventListener("message",n=>{if(!F1(n.origin))return;const t=n.data;t&&t.type==="insheds-design-record"&&t.record&&(gh=n.origin,No(t.record,t.editable===!0||Ja.get("edit")==="1"))});const Fo=Ja,Ii=Fo.get("demo"),el={"shiplap 8x6":{treatment:"complete"},"heavy duty 8x6":{clad:"heavy",treatment:"complete"},"super duty 10x8":{clad:"super",length:10,gable:8,treatment:"complete"},kelmarsh:{kind:"summer",model:"Kelmarsh",...So.Kelmarsh},elkington:{kind:"summer",model:"Elkington",...So.Elkington},welford:{kind:"summer",model:"Welford",...So.Welford,paint:"Sage Green"},stamford:{kind:"summer",model:"Stamford",...So.Stamford},"potting 8x6":{kind:"potting",treatment:"complete"}},js=document.getElementById("picker");js.innerHTML="<span>Test designs</span>"+[...Object.keys(To),"potting 8x6"].map(n=>`<button data-job="${n}">${/^example-/.test(n)?n.replace("example-",""):n}</button>`).join("");js.insertAdjacentHTML("beforeend",`<form id="any"><input name="size" placeholder="Any size, e.g. 20 x 10" aria-label="Size, length first" autocomplete="off">
  <select name="kind" aria-label="Type"><option>Shiplap</option><option>Heavy Duty</option><option>Super Duty</option><option>Weatherboard</option>${Object.keys(Fi).map(n=>`<option>${n}</option>`).join("")}</select>
  <select name="roof" aria-label="Roof"><option value="apex">Apex</option><option value="pent">Pent</option></select><button>Draw it</button><em></em></form>`);js.querySelector("form").addEventListener("submit",n=>{n.preventDefault();const t=n.target,e=l=>t.elements.namedItem(l).value,i=t.querySelector("em"),s=sc(e("size")),o=e("kind"),r=e("roof");if(!s){i.textContent=`Type a size like 20 x 10 or 8'6" x 6', up to 40ft.`;return}i.textContent="";const a=o in Fi?hf({model:o,lengthFt:s.lengthFeet,widthFt:s.widthFeet,cladding:"Shiplap T&G",roof:r}):Ch({size:e("size"),roof:r,cladding:{Shiplap:"Shiplap T&G","Heavy Duty":"Heavy Duty T&G","Super Duty":"22mm Loglap (Super Duty)"}[o]??o});a&&No({...a,treatment:"Complete 'golden brown' treatment"},!0)});js.addEventListener("click",n=>{var e;const t=(e=n.target.dataset)==null?void 0:e.job;t&&(history.replaceState(null,"",`?demo=${encodeURIComponent(t)}`),el[t]?ed(el[t]):No(To[t],!0))});js.hidden=!Ii&&!Fo.has("test");Fo.get("embed")==="1"&&(js.style.display="none",document.body.classList.add("embed"));De.domElement.addEventListener("pointerdown",()=>{ti=null});const ps=new pw,tf=new gt;let Fe=null,Xn=0;const _n=document.createElement("div");_n.className="readout";_n.hidden=!0;zi.append(_n);function $p(n){const t=De.domElement.getBoundingClientRect();tf.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),ps.setFromCamera(tf,dn)}function rd(n,t){const e=new F;if(!ps.ray.intersectPlane(t,e)||!Pe)return null;const i=Pe.walls[n];return e.sub(i.o).dot(i.u)}De.domElement.addEventListener("pointerdown",n=>{if(!Qe||!yt||!tn||!Pe)return;if($p(n),se){k1(n);return}const t=ps.intersectObjects(tn.children,!1).find(l=>l.object.userData.opening);if(!t)return;const{wall:e,idx:i}=t.object.userData.opening,s=Pe.walls[e],o=new ei().setFromNormalAndCoplanarPoint(s.n,s.o),r=rd(e,o);if(r===null)return;n.stopImmediatePropagation(),xn.enabled=!1;const a=yt.walls[e].openings[i];Fe={wall:e,idx:i,from:a.fromLeftIn,u0:r,plane:o,to:a.fromLeftIn,trial:yt,x:n.clientX,y:n.clientY,live:!1},He=a.id??null,De.domElement.setPointerCapture(n.pointerId),De.domElement.style.cursor="grabbing"},{capture:!0});De.domElement.addEventListener("pointermove",n=>{if(!yt||!Pe)return;if($p(n),se){B1(n);return}if(!Fe){if(Qe&&tn&&n.buttons===0){const l=ps.intersectObjects(tn.children,!1).some(c=>c.object.userData.opening);De.domElement.style.cursor=l?"grab":""}return}if(!Fe.live&&Math.hypot(n.clientX-Fe.x,n.clientY-Fe.y)<5)return;Fe.live=!0;const t=rd(Fe.wall,Fe.plane);if(t===null)return;const e=un(yt)?10/25.4:.5,i=Fe.from+Math.round((t-Fe.u0)/e)*e,s=Yn(yt);yh(s,Fe.wall,Fe.idx,i-Fe.from);const o=s.walls[Fe.wall].openings[Fe.idx],r=s.walls[Fe.wall].frameLengthIn-o.fromLeftIn-o.widthIn;_n.textContent=`${Ds(s,o.fromLeftIn)} from the left · ${Ds(s,r)} from the right`;const a=zi.getBoundingClientRect();_n.hidden=!1,_n.style.left=`${Math.max(8,Math.min(a.width-_n.offsetWidth-8,n.clientX-a.left+16))}px`,_n.style.top=`${Math.max(8,Math.min(a.height-40,n.clientY-a.top+18))}px`,!(Math.abs(o.fromLeftIn-Fe.to)<.01)&&(Fe.to=o.fromLeftIn,Fe.trial=s,Xn||(Xn=requestAnimationFrame(()=>{Xn=0,Fe&&gl(Fe.trial)})))});let ke=null;const Wp=()=>{var t,e;const n=(t=ps.intersectObjects(tn.children,!1)[0])==null?void 0:t.object.userData;return n!=null&&n.opening?{wall:n.opening.wall,id:(e=yt.walls[n.opening.wall].openings[n.opening.idx])==null?void 0:e.id}:n!=null&&n.outside?n.outside:null};function O1(){let n=null;const t=new F;for(const e of de){const i=Pe.walls[e];if(ps.ray.direction.dot(i.n)>=0||!ps.ray.intersectPlane(new ei().setFromNormalAndCoplanarPoint(i.n,i.o),t))continue;const s=t.distanceTo(ps.ray.origin),o=t.sub(i.o).dot(i.u),r=yt.walls[e].frameLengthIn;o<-2||o>r+2||t.y<-30||t.y>Pe.ridge+30||(!n||s<n.d)&&(n={wall:e,u:o,d:s})}return n}function k1(n){var a,l;const t=Wp();if(!(t!=null&&t.id))return;const e=Ys(yt,t.id),i=(l=(a=yt.studio)==null?void 0:a.outside)==null?void 0:l.find(c=>c.id===t.id),s=e?e.o.fromLeftIn:i.atIn-kn[i.kind].widthIn/2,o=new ei().setFromNormalAndCoplanarPoint(Pe.walls[t.wall].n,Pe.walls[t.wall].o),r=rd(t.wall,o);r!==null&&(n.stopImmediatePropagation(),xn.enabled=!1,ke={id:t.id,wall:t.wall,grip:r-s,left:s,x:n.clientX,y:n.clientY,live:!1,trial:yt,fixed:!!(e!=null&&e.o.corner)},De.domElement.setPointerCapture(n.pointerId),De.domElement.style.cursor="grabbing")}function B1(n){var d,u;if(!ke){tn&&n.buttons===0&&(De.domElement.style.cursor=Wp()?"grab":"");return}if(!ke.live&&Math.hypot(n.clientX-ke.x,n.clientY-ke.y)<5)return;if(ke.fixed){ke.live||In("A corner window stays on its corner."),ke.live=!0;return}ke.live=!0;const t=O1();if(!t)return;const e=Yn(yt),i=10/25.4;if(!dp(e,ke.id,t.wall,Math.round((t.u-ke.grip)/i)*i).ok)return;const o=Ys(e,ke.id),r=(u=(d=e.studio)==null?void 0:d.outside)==null?void 0:u.find(f=>f.id===ke.id),a=o?o.o.fromLeftIn:r.atIn,l=o?o.o.widthIn:0,c=e.walls[t.wall].frameLengthIn;_n.textContent=`${Lr[t.wall][0].toUpperCase()}${Lr[t.wall].slice(1)} · ${Ds(e,a)} from the left · ${Ds(e,c-a-l)} from the right`;const h=zi.getBoundingClientRect();_n.hidden=!1,_n.style.left=`${Math.max(8,Math.min(h.width-_n.offsetWidth-8,n.clientX-h.left+16))}px`,_n.style.top=`${Math.max(8,Math.min(h.height-40,n.clientY-h.top+18))}px`,!(t.wall===ke.wall&&Math.abs(a-ke.left)<.01)&&(ke.wall=t.wall,ke.left=a,ke.trial=e,Xn||(Xn=requestAnimationFrame(()=>{Xn=0,ke&&gl(ke.trial)})))}function z1(){if(!ke)return;const n=ke;ke=null,Xn&&(cancelAnimationFrame(Xn),Xn=0),_n.hidden=!0,xn.enabled=!0,De.domElement.style.cursor="",He=n.id,n.trial!==yt&&(yt=n.trial,Yo=!0),Ve(yt,!0)}const Xp=()=>{if(se){z1();return}if(!Fe)return;const n=Fe;if(Fe=null,Xn&&(cancelAnimationFrame(Xn),Xn=0),_n.hidden=!0,xn.enabled=!0,De.domElement.style.cursor="",Math.abs(n.to-n.from)<.01){yt&&Ve(yt,!0);return}sd(t=>yh(t,n.wall,n.idx,n.to-n.from))};De.domElement.addEventListener("pointerup",Xp);De.domElement.addEventListener("pointercancel",Xp);const ef=Em(location.hash);if(ef||/order=/.test(location.hash)){js.style.display="none",document.querySelector(".brand").textContent="Your order",document.title="Your IN Sheds order";const n=document.createElement("div");n.id="order",si.before(n);const t=document.createElement("div");t.className="empty",t.textContent="Your 3D design will appear here soon.";let e=null;ka=()=>e==null?void 0:e(),Rm(ef??"",n,{show(i,s){i?(t.remove(),tn&&(tn.visible=!0),No(i,s)):(document.getElementById("view").append(t),si.innerHTML="",tn&&(tn.visible=!1))},working:()=>yt?Mf(yt):null,onChange(i){e=i}})}else if(Fo.get("embed")==="1")No(To[Ii&&To[Ii]?Ii:"example-1"],Qe);else if(Ii&&To[Ii]&&!el[Ii])No(To[Ii],Qe);else if(Zc.some(n=>{var t;return n.toLowerCase()===((t=Fo.get("studio"))==null?void 0:t.toLowerCase())})){const n=Zc.find(t=>t.toLowerCase()===Fo.get("studio").toLowerCase());id({model:n,...Op(n)})}else ed(el[Ii??""]??{});sy.then(()=>{for(const n of tl)n.dispose();tl.clear(),ay(),yt&&gl(yt),window.__ready=!0});if(window.parent!==window)for(const n of Vp)window.parent.postMessage({type:"insheds-builder-ready"},n);
