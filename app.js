'use strict';
const $=s=>document.querySelector(s), stage=$('#stage'), box=$('#overlay'), foot=$('footer');
const esc=t=>t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const btn=(act,label,cl='',extra='')=>`<button data-do="${act}" class="${cl}" ${extra}>${label}</button>`;
const cta=(act,label)=>btn(act,label+'　→','primary');
const art=(name,alt='')=>`<img draggable="false" src="art/${name}.webp" alt="${alt}">`;
const pic=(id)=>`<img draggable="false" src="photos/${id}.webp" alt="${esc(captions[id])}">`;
const tag=t=>`<div class="tag">${t}</div>`;
const num=n=>String(n).padStart(2,'0');
const memo={page:1,lit:[],found:[],flowers:[],tree:0,packed:false,roll:-1,letter:0};
try{Object.assign(memo,JSON.parse(localStorage.getItem('olu-gift-v2')||'{}'))}catch{}
function save(){try{localStorage.setItem('olu-gift-v2',JSON.stringify(memo))}catch{}}
let p=1, step=0, cal=0, album=[], ai=0, zoom=false, backPage=0, timer;
function say(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').classList.add('on');timer=setTimeout(()=>$('#toast').classList.remove('on'),2600)}
const chapterOf=n=>chapters.reduce((a,c,i)=>n>=c[0]?i:a,-1);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#sky').innerHTML=Array.from({length:39},(_,i)=>`<i style="top:${(i*31.37+7)%98}%;left:${(i*13.213+5)%98}%;font-size:${i%3?6:14+i%10}px;animation-delay:-${i%6}s">${i%3?'•':'✦'}</i>`).join('');
function modal(html,cl=''){
 box.className=cl;box.innerHTML=btn('close','×','close','aria-label="关闭"')+html;
 if(!box.hasAttribute('open')){box.setAttribute('open','');box.returnTo=document.activeElement}
 box.scrollTop=0;box.querySelector('.close').focus({preventScroll:true});
}
function note(title,text,actions=''){modal(`<div class="note">${tag('A LITTLE NOTE　✦')}<h2>${title}</h2><p>${text}</p>${actions||btn('close','收好啦','primary')}</div>`)}
function photos(ids,idx=0){album=ids.split(' ');ai=idx;zoom=false;showPhoto()}
function showPhoto(){
 let id=album[ai],caption=captions[id];
 const cycle=album.length>1;
 modal(`<div class="photo">${btn('enlarge',pic(id),'preview','aria-label="放大或缩小照片"')}
 <div class="caption">${caption}</div><div class="row">${cycle?btn('prior','‹','round','aria-label="上一张"'):''}
 <small>${num(ai+1)}　/　${num(album.length)}</small>
 ${cycle?btn('after','›','round','aria-label="下一张"'):''}${btn('close','收好照片哦','small')}</div></div>`,'gallery'+(zoom?' zoom':''))
}
function hot(x,y,act,label,cl='',inner='✦'){
 return btn(act,inner,'hot '+cl,`aria-label="${label}" title="${label}" style="left:${x}%;top:${y}%"`)
}
function scene(name,spots='',cl=''){
 return `<div class="scene ${cl}">${art(name)}${spots}</div>`
}
function obj(name,act='',extra=''){
 return `<div class="object">${act?btn(act,art(name),'objectBtn','aria-label="点开'+names[p]+'"'):art(name)}${extra}</div>`
}
function layout(visual,title,body,actions='',over=dates[p]){
 return `<section class="spread"><div class="visual">${visual}</div><div class="words">${tag(over)}<h2>${title}</h2><p>${body}</p><div class="choices">${actions}</div></div></section>`
}
const chips=items=>items.map(([label,act])=>btn(act,label,'chip')).join('');
const thumb=(id,ids=id)=>btn('photos:'+ids,pic(id),'thumb','aria-label="翻开相册"');
// 顶部进度与地图。城市标记与 coast.js 使用相同的投影。
const starSVG='<svg viewBox="0 0 42 42" aria-hidden="true"><path stroke-linejoin="round" d="M21 2.6L26.6 15L40 16.3L30 25.2L32.7 38.5L21 31.6L9 38.4L11.9 25.2L2 16.3L15.6 15Z"/></svg>';
const pacificCoast = coast.replace(/M[^Z]+Z/g, part => {
  const dx = parseFloat(part.slice(1)) < 450 ? 540 : -450;

  return part.replace(/[0-9.]+,/g, x =>
    (parseFloat(x) + dx).toFixed(1) + ','
  );
});
const route = 'M828 155 C724 39 533 41 415 165 Q410 166 406 160';
//const route='M288 155 C320 110 386 113 444 84 C493 59 432 44 439 76 C445 103 491 77 537 76 Q705 65 865 165';
function cover(){
 const cloud='<path d="M5 25C-4 24 1 11 12 13C13 0 32-4 37 8C50 4 55 12 54 16C69 14 68 26 58 26Q29 30 5 25Z" fill="#fffaf1" stroke="#6782a1" stroke-width="1.35"/><path d="M9 22Q21 27 56 22" stroke="#d4e4ee" stroke-width="4" fill="none"/>';
 const cities=['亚特兰大','杭州','合肥'];
 const leaf='<svg viewBox="0 0 50 50"><path d="M24 46L26 33 13 35 15 30 5 23 10 22 8 14 17 17 19 14 22 21 20 8 24 10 28 1 31 10 35 9 31 22 38 15 39 18 47 16 44 23 47 25 35 31 36 35 27 33Z" fill="#db8464" stroke="#b66947"/><path d="M25 37L28 10M13 20L26 30 41 21" fill="none" stroke="#f3bd6f"/></svg>';
 const twig='<svg viewBox="0 0 50 50"><path d="M6 41Q27 8 45 6M21 22Q6 22 2 32Q17 28 21 22M21 23Q11 32 15 48Q21 43 21 23M32 14Q30 33 25 36Q23 23 32 14M32 13Q14 11 10 21Q18 21 32 13M42 8Q43 22 36 28Q35 20 42 8" fill="#88a073" stroke="#617b5c"/></svg>';
 return `<section class="cover"><h1>Our <i>Little</i> <span>Universe</span></h1>
 <div class="atlas"><svg class="globe" viewBox="0 0 1050 430" aria-hidden="true">
 <defs><linearGradient id="land" x2=".32" y2="1"><stop stop-color="#c3d9e7"/><stop offset=".5" stop-color="#e0ebec"/><stop offset="1" stop-color="#bcd6e6"/></linearGradient>
 <filter id="ink"><feTurbulence baseFrequency=".019 .04" numOctaves="4" seed="8"/><feColorMatrix type="saturate" values="0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
 <path d="${pacificCoast}" fill="url(#land)" stroke="#527498" stroke-width="1.35" stroke-linejoin="round"/>
 <path d="${pacificCoast}" fill="white" filter="url(#ink)" opacity=".42" style="mix-blend-mode:screen"/>
 <g transform="translate(-40 33)">${cloud}</g><g transform="translate(997 284) scale(.86)">${cloud}</g>
 <path d="${route}" stroke="#fffbee" stroke-width="5" fill="none"/>
 <path d="${route}" stroke="#ce8c38" stroke-linecap="round" stroke-width="2.3" stroke-dasharray="8 7" fill="none"/>
 <g>${reduced?'<g transform="translate(627 70) rotate(180)">':`<animateMotion dur="15s" path="${route}" rotate="auto" repeatCount="indefinite" keyPoints="0;.977;.977;1;1" keyTimes="0;.72;.79;.90;1" calcMode="linear"/><g>`}
 <g transform="rotate(-12) scale(1.28)" stroke="#254265" stroke-width="1.6" stroke-linejoin="round" fill="#fff9eb"><path d="M-24-7L24-5 -10 14 -10 4Z"/><path d="M-10 4L24-5 -4 1 -10 14Z" fill="#a9c4da"/><path d="M-4 1L24-5 0 11Z"/></g></g></g>
 <g class="leaders" fill="none" stroke="#475c74" stroke-width="1.4">
  <path d="M828 155l45 40h29
           M406 160l-24-70h-24
           M415 165l43 49h18"/>
 </g>

 <g fill="#c85643" stroke="#fff9eb" stroke-width="1.8">
  <circle cx="828" cy="155" r="5.5"/>
  <circle cx="415" cy="165" r="5"/>
  <circle cx="406" cy="160" r="5"/>
 </g></svg>
 <div class="cities">${cities.map((name,i)=>btn('city:'+i,[leaf,twig,art('fl7')][i]+'<b>'+name+'</b>','city c'+i)).join('')}</div></div>
 <div class="invite"><p>60，我把我俩的故事<span class="wrap"></span>藏进了六颗星星里。<br>陪我一起把它们点亮好不好？</p>${cta('open','好呀，陪你！')}</div></section>`
}
const historyTrail=[];
const firstMissing=()=>chapters.findIndex((_,i)=>!memo.lit.includes(i));
function directory(){
 let idx=firstMissing(), resume=memo.page>3&&memo.page<22&&!memo.lit.includes(chapterOf(memo.page));
 return `<section class="directory">${tag('OUR LITTLE UNIVERSE')}<h2>我俩的六颗星星</h2><p>${idx<0?'都亮啦！弟弟，最后还有一件事想告诉你。':'弟弟，想先去哪一天呀？'}</p>
 <div class="constellation">${chapters.map(([page,name,subtitle,when,item],i)=>btn('go:'+page,art(item)+`<span><b>${name}</b><small>${subtitle}</small></span>`,'chapter '+(memo.lit.includes(i)?'lit':''))).join('')}</div>
 <div class="row">${btn('catalog','全部场景','chip')}${idx<0?cta('go:22','去看最后的惊喜'):resume?cta('resume','接着上次看'):cta('go:'+chapters[idx][0],idx?'去点亮下一颗':'从初遇开始')}</div></section>`
}
function catalog(pg=0){
 const pages=[1,3,...Array.from({length:18},(_,i)=>4+i),...(firstMissing()<0?[22]:[])];
 modal(`<div class="note catalog">${tag('CONTENTS　·　'+(pg+1)+' / 2')}<h2>想去哪一天呀？</h2><div>${pages.slice(pg*10,pg*10+11-(+!pg)).map((i,j)=>btn('go:'+i,'<i>'+num(j+1+pg*10)+'</i>'+names[i])).join('')}</div>${btn('catalog:'+Number(!pg),pg?'← 前一组':'后一组 →','chip')}${btn('resetPrompt','重新开始','textbtn')}</div>`)
}
function go(n,sub=0,resume=false){
 if(n<1||n>22)return;
 if(box.hasAttribute('open'))dismiss();
 if(n===22&&firstMissing()>=0)n=3;
 if(n===1)historyTrail.length=0;
 else if(n!==p){historyTrail.push({p,step,cal,roll:memo.roll,leaf:memo.letter});if(historyTrail.length>80)historyTrail.shift()}
 backPage=n===3&&p>=4?p:0;p=n;step=sub;
 if(p===14)cal=resume?memo.cal||0:0;
 if(p===18&&!resume)memo.roll=-1;
 render();
 if(!reduced)stage.firstElementChild.animate?.([{opacity:.36},{opacity:1}],{duration:270});
}
function complete(){
 const ch=chapterOf(p);
 if(memo.lit.includes(ch))return;
 memo.lit.push(ch);save();
 const dest=$('#stars').children[ch].getBoundingClientRect(), el=document.createElement('div');
 el.className='rising';el.innerHTML=starSVG;document.body.appendChild(el);
 let x=dest.x+dest.width/2-21,y=dest.y+dest.height/2-21;
 let anim=el.animate?.([{transform:`translate(${innerWidth*.5-21}px,${innerHeight*.69}px) scale(.45)`,opacity:0},{transform:`translate(${x+45}px,${innerHeight*.38}px) scale(1.35) rotate(15deg)`,opacity:1,offset:.44},{transform:`translate(${x}px,${y}px) scale(.68)`}],{duration:reduced?0:950,easing:'ease-in-out'});
 if(anim)anim.onfinish=()=>el.remove();else el.remove();
 for(const [i,v] of [76,81,85,88].entries())tone(v,.046,.8,i*.19);
}
let letter=[];
// 根据可用信纸高度分页，优先在段落或标点处断开。
function fitLetter(){
 const area=$('.letter p');if(!area)return;
 const text=String(window.loveLetter||'弟弟，欢迎你来合肥。').trim()||'爱你的姐姐';
 const pages=[];let tail=Array.from(text);
 function fits(n){area.textContent=tail.slice(0,n).join('');return area.scrollHeight<=area.clientHeight+1}
 while(tail.length){
  let lo=1,hi=Math.min(tail.length,1000);
  while(lo<hi){let m=Math.ceil((lo+hi)/2);if(fits(m))lo=m;else hi=m-1}
  if(lo<tail.length){
   const cuts=[/\n/,/[。！？…]/,/[，、]/];
   for(const re of cuts){
    let split=lo;while(split>lo*.48&&!re.test(tail[split-1]))split--;
    if(split>lo*.48){lo=split;break}
   }
  }
  pages.push(tail.splice(0,lo).join('').trim());while(tail[0]==='\n')tail.shift();
 }
 letter=pages;memo.letter=Math.min(memo.letter,letter.length-1);
 area.textContent=letter[memo.letter];$('.letter .tag').textContent='DEAR　60　 ·　 '+num(memo.letter+1)+' / '+num(letter.length);
 $('.letter .primary').textContent=(memo.letter===letter.length-1?'还有一件事':'翻一页')+'　→';
}
function fit(){
 const s=stage.firstElementChild;if(!s)return;
 s.style.transform='';fitLetter();
 const scale=Math.min(1,(stage.clientHeight-2)/Math.max(1,s.offsetHeight),stage.clientWidth/Math.max(1,s.scrollWidth));
 if(scale<.999)s.style.transform='scale('+scale+')';
}
window.addEventListener('resize',fit);stage.addEventListener('load',fit,true);
document.fonts?.ready.then(fit);
function render(){
 let dark=p===12||p===13||p===19||p===22&&step!==2&&step!==3;
 document.body.className=(dark?'night ':'')+'page'+p;
 if(p>=4){Object.assign(memo,{page:p,sub:step,cal});save()}
 let ch=p<22?chapterOf(p):-1;
 $('#stars').innerHTML=chapters.map(([x,name],i)=>btn('go:'+x,starSVG,(memo.lit.includes(i)?'lit ':'')+(ch===i?'here':''),'aria-label="'+name+(memo.lit.includes(i)?'，已点亮':'')+'" title="'+name+'"')).join('');
 foot.innerHTML=p===1?'':btn('prev','←　前一页','prev')+(p===22&&step===4?'':btn('forward','后一页　→','next'));
 stage.innerHTML=content();fit();adjust();
}

const squirrels=`<svg viewBox="0 0 60 56" width="40"><path fill="#ad592e" stroke="#fff2ce" stroke-width="2" d="M27 47C10 52 0 28 9 14Q16 1 27 10Q36 21 22 24Q14 28 25 34Q31 29 35 25L35 12L42 18L49 14L49 22Q63 31 45 33Q51 47 54 48Z"/><circle cx="46" cy="25" r="2"/><path d="M35 41Q43 47 44 34" stroke="#f6ce97" stroke-width="4" fill="none"/></svg>`;
const mapIDs='a1 a2 a3 a4 a5 a6 a7 a8';
const bye='a16 a17 a18 a19 a20 a21 a22 a23 a24 a25';
const hz='h3 h4 h5 h6 h7 h8 h9 h10 h11 h12';
const food='f51 f52 f61 f62 f63 f64 f65 f66 f67 f68 f71 f72 f75';
const tea='f59 f60 f70 f73 f119 f121';
const blooms=['f53','f55','f54','f58','f56','f57','f7'];
const treeXY=[[19.5,22.5],[37.4,16],[69.3,20],[46.6,39],[75.5,43],[52.4,55]];
const treeNames=['蓝色圣诞树','红球圣诞树','BLingBLing圣诞树','蝴蝶结圣诞树','暖黄圣诞树','星星圣诞树'];
function windowScene(play){
 return scene('window',treeXY.map(([x,y],i)=>play?hot(x,y,'tree:'+i,treeNames[i],(i===2?'big ':'')+((step>0&&i===2||step>=2&&memo.tree===i)?'glow':'')+' tree',''):i!==2&&i!==memo.tree?"":`<i class="glow laststar" style="left:${x}%;top:${y}%"></i>`).join(''),'window')
}
function treePage(){
 let copy=['要回国了，你一直陪到最后。我俩在窗前，看着对面家家户户的圣诞树，独处了短短十分钟。','那天你一下子就猜中了。我问你怎么知道的，你说，<br><strong>“我就是知道。”</strong><br>我超心动的~</br>','轮到我了！我记得你喜欢那棵蓝色的、简简单单的小树。对不对呀？','那你指给我看看，哪一棵才是你当时选的呀？',memo.tree===0?'嘿嘿，我也记得！一棵闪闪的大树，一棵小小的蓝树。':'原来你喜欢这棵呀。这次换我好好记住啦。','我们还比了比手的大小。明明都离得那么近了，竟然连手都没有碰到！<br>那十分钟真的好短呀。'];
 let actions=[btn('hint','给我一点提示','chip')+cta('step:1','揭晓姐姐的那棵'),cta('step:2','换姐姐猜'),cta('yes','对，你还记得')+btn('step:3','其实是另一棵','chip'),btn('step:2','再想想','chip'),cta('step:5','还记得比手吗？'),cta('next','好好说再见')];
 return layout(windowScene(true),['猜猜我选了哪棵树？','就是这棵！','这次我来猜','让我记住你的那棵','两棵树都亮啦','差一点点'][step],copy[step]+(step===0?'<br><em>点一下对面窗户里的圣诞树吧。</em>':''),actions[step],'16F　·　ATLANTA　·　2025.12.14')
}
function room(){
 let list=[[85,30,'花花','go:21'],[75,53,'奶茶','photos:'+tea],[86,67,'投喂','photos:'+food],[51,45,'陪伴','photos:h17 h16 f74'],[47,9,'中秋','photos:f50'],[21,56,'闹钟','clock'],[22,73,'耳机','song']];
 return layout(scene('room',list.map(([x,y,t,a])=>hot(x,y,a,t)).join('')),'弟弟的远程投喂计划','你人在亚特兰大，怎么连我明天吃什么都安排好啦！<br>点点桌上的东西，还有窗外那个月亮。',chips([['毕业花束','photos:h14 h15'],['男朋友的证件','photos:f120 f69'],['下一次见面','meet']])+cta('go:21','一起插花'))
}
function content(){
 switch(p){
 case 1:return cover();
 case 3:return directory();
 case 4:return layout(obj('study','wcf'),['原来你很早就知道我啦','五月，你坐在我旁边','然后呢？'][step],['听说三月那场 WCF 电影，有个男生已经注意到我啦，嘿嘿','高高的，白白的，干干净净、清清爽爽的。<br>身上的味道也好好闻诶，像夏天的薄荷味~。','然后我就背着书包一溜烟走了。<br>哈哈哈哈，谁能想到你想认识我呀。'][step],cta('wcf',['看看旁边的座位','背上小书包','去打乒乓球'][step]));
 case 5:return layout(obj('ping','ping','<i id="ball" class="ball"></i>'),step<3?'60，发球啦！':step===3?'你收到一条好友申请':'你们已经是好友啦',step<3?'直到十月，WP约了一场乒乓球，我俩才真正认识。<br>弟弟，陪我打三个回合吧。　'+step+' / 3':step===3?'嗨，方便加个微信嘛？':'哪里知道，刚加上的微信好友，以后连我有没有好好吃饭都要操心。',cta('ping',step<3?'接球':step===3?'通过好友申请':'坐上你的车')+btn('wp','给wp颁个奖','textbtn'));
 case 6:return layout(scene('car',hot(82,64,'seat','副驾驶')+hot(24,33,'driver','弟弟')+hot(50,92,'back','后排')),step?'我有发现哦。':'今天我坐哪儿呀？',step?'你每次都把副驾驶留给我。我只是没说而已，嘿嘿。<br>后来你带我看你的学校，看你平时上学的路。你一点一点变得好具体、好特别。':'点点看，哪儿是你留给我的位置？',step?cta('next','出发，逛逛 ATL'):cta('seat','坐上副驾驶')+btn('back','要不坐后排？','chip'));
 case 7:return layout(obj('map','photos:'+mapIDs,[
  [31,40],
  [63,64],
  [24,77],
  [49,22]
].map(([x,y],i)=>hot(x,y,
  [
    'photos:a27',
    'photos:a28',
    'photos:a29',
    'photos:a30'
  ][i],
  [
    'Duluth',
    'Chick-fil-A',
    'GT',
    'Avalon'
  ][i]
)).join('')),'每周四，都很期待','周四晚上去 WCF，周末和朋友一起吃饭。能见到你的日子，怎么这么让人期待呀。',chips([['红火烧烤','photos:a1'],['糖果饭票','foodticket'],['第一张合影','photos:a3 a4'],['抽张塔罗牌','tarot'],['弟弟的饺子','photos:a6'],['美式橄榄球','football'],['你最初在美国生活的地方','photos:a8']])+cta('next','去找小松鼠'));
 case 8:return layout(scene('plaza',[[16,64],[49,81],[89,87]].map(([x,y],i)=>hot(x,y,'squirrel:'+i,'小松鼠 '+(i+1),'squirrel'+(memo.found.includes(i)?' found':''),memo.found.includes(i)?'✓':squirrels)).join('')),memo.found.length===3?'都找到啦！':'找找三只小松鼠','感恩节，你带我在商圈找松鼠。我们还坐在草坪的椅子上，看了好久好久的圣诞树。<br>点点小松鼠，看看我那天拍了什么。　'+memo.found.length+' / 3',chips([['看大树','photos:a9'],['猜我在拍谁','secret'],[memo.found.length===3?'再找一次':'一点提示','find']])+cta('next','一起去看电影'));
 case 9:return layout(obj('machine','spin'),step?'嘿嘿，都是你帮我抽的！':'我俩的第一场电影','一起看的《疯狂动物城 2》。<br>还记得那天抽到的钥匙扣嘛？再帮我转一次吧。',(step?cta('next','收好钥匙扣')+btn('spin','再转一次','chip'):cta('spin','转动扭蛋机'))+chips([['散场自拍','photos:a13'],['黑五和 Helen','helen']]));
 case 10:return layout(obj('gift','gift'),['一盒巧克力，一个钱包','第三天，我把它们还给你了','第一次','第二次','我又问了一次','喜欢你。','我也有点喜欢你。'][step],['收到礼物的时候，我真的好开心。可是后来越想越难过。','我以为你是在跟我告别，以后再也不见了。我怕回国后每次看见它们，都会想起你。','“你对我什么感觉？”','“你对我什么感觉？”','“你对我什么感觉？”','听到你的回答，我还忍不住问，<br>“你难道不问问我是什么感觉嘛？”','其实哪止一点点呀。只是那时候觉得，现实里的好多事都不允许我们在一起。'][step],cta('gift',['三天后','问你一件事','再问一次','最后一次','听你的回答','我的回答','去好好告别'][step]));
 case 11:return layout(thumb('a22',bye),'再多待一会儿吧','自习、吃饭、去 WCF、逛美联储博物馆。我拉着你快把 ATL 看完了，还是舍不得。<br>还好，GT 那天的晚霞是和你一起看的。',chips([['翻告别手账','photos:'+bye],['甜筒碰杯','toast'],[memo.packed?'地图收好了 ✓':'动物园的 map','pack']])+cta('next','去窗边坐一会儿'));
 case 12:return treePage();
 case 13:return layout(`<button class="world" data-do="sun"><span class="${step?'moon':'sun'}"></span><b>${step?'Atlanta':'Hangzhou'}</b><small>${step?'你下课了，我的一天才刚刚开始。':'我这里天亮了，你那边要睡啦。'}</small></button>`,'你在地球的另一边','普拉提、论文、找工作，我好努力地让自己忙起来。可是和朋友说着说着，还是会突然好想你。<br>后来才知道，你也有好多失眠的晚上。',chips([['交换日夜','sun'],['想你的时候','song']])+cta('next','翻翻日历'));
 case 14:return layout(cal===3?thumb('h2'):obj('plane','month'),months[cal][0]+'的小盼头',months[cal][1],btn('earlier','‹','round','aria-label="上个月"')+`<small>${cal+1} / 9</small>`+cta('month',cal===8?'去杭州':'下个月')+(cal===2?btn('ticket','打开机票','chip'):''),cal===0?'2025　/　12':'2026　/　'+num(cal));
 case 15:return layout(obj('case','unpack',hot(69,30,'unpack','动物园地图')),step?'你真的带回来啦！':'打开你的行李箱',step?'明明只是一张地图，怎么隔了这么久再见到它，会这么开心呀。':'弟弟带了好多好多礼物。藏在里面的，有一件是我去年在 ATL 就预订好的。',cta('unpack',step?'一起逛杭州':'取出那张地图')+btn('photos:h18 h19','还有好多礼物','chip'));
 case 16:return layout(scene('lake',hot(70,60,'rain','雨伞')+hot(50,67,'photos:'+hz,'明信片')),'八月的杭州','还记得吗？那天下着雨，良渚竟然关门了！<br>不过这么一想，刚好可以和你一起在雨里散步啦。',chips([['三人重聚','photos:h3 h4'],['密室逃脱','escape'],['打开雨伞','rain'],['灵隐寺和浙大','wish'],['冰棍碰杯','ice']])+cta('next','再看一场电影'));
 case 17:return layout(step===2?thumb('h11','h10 h11 h12'):obj('popcorn','cinema'),['电影票谁请呀？','爆米花你请！','八月十六日'][step],['还记得你在杭州定下的传统嘛？','“我俩的传统，以后电影票你请，爆米花我请。”<br>看到瓦力和伊娃牵手，我其实好想牵你的手。但是我太胆小啦。','你又要走了。和王鹏复盘了一遍这几天，发现我还是好喜欢你。朋友们都鼓励我勇敢一次。'][step],step===0?cta('cinema','电影票我请')+btn('wrong','全都你请','chip'):step===1?chips([['翻开票根','photos:h8 h9'],['散场后的麦旋风','photos:h10']])+cta('cinema','送你离开'):cta('next','找你玩个游戏'));
 case 18:return dicePage();
 case 19:return `<section class="promise">${tag(dates[p])}<h2>${step?'你好呀，我的男朋友。':'“你愿意试一下吗？”'}</h2><p>${step?'嘿嘿，终于可以光明正大地喜欢你啦！':'“我一直在等这个机会，谢谢你给我。”'}</p><div class="twostars ${step?'touch':''}"><i>✦</i><i>✦</i></div>${step?cta('next','和你在一起的日子'):cta('step:1','愿意')}</section>`;
 case 20:return room();
 case 21:return flowerPage();
 case 22:return ending();
 }
}

function dicePage(){
 const r=memo.roll, d=dice[r];
 const rolls=[[6,3],[2,5],[3,6],[1,4],[4,6],[6,5],[3,5],[4,2],[2,6],[3,5]];
 const pair=rolls[Math.max(r,0)];
 const faces=[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];
 const die='<div class="twodice">'+pair.map((v,i)=>btn('roll','<span>'+faces[v].map(t=>'<i style="grid-area:'+Math.ceil(t/3)+'/'+((t-1)%3+1)+'"></i>').join('')+'</span><small>'+(i?'弟弟':'姐姐')+'</small>','die','aria-label="投骰子 · '+(i?'弟弟':'姐姐')+'"')).join('')+'</div>';
 return layout(`<div class="play">${die}${tag(r<0?'一起摇一摇':'第 '+(r+1)+' 段　/　10')}</div>`,
 r<0?'要不要玩个骰子游戏？':'那晚的微信',r<0?'咱俩一人投一次，大的人问小的人一个问题。<br>就从那个藏了很久的问题开始吧。':`<span class="chat"><small>${d[0]}</small>${d[1]}</span><span class="chat reply"><small>${d[2]}</small>${d[3]}</span>`,
 cta('roll',r<0?'投骰子':r===9?'到了凌晨':r<2||r===4?'再投一次':'继续听')+(r>=0?btn('replay','重玩','textbtn'):''));
}
function flowerPage(){
 const n=memo.flowers.length,next=blooms.findIndex((_,i)=>!memo.flowers.includes(i));
 const stems=memo.flowers.map(i=>`<div class="stem" style="--angle:${[-58,31,-15,10,59,-34,0][i]}deg;--size:${[35,41,48,49,36,40,32][i]}%">${art('fl'+(i+1))}</div>`).join('');
 const strip=blooms.map((id,i)=>btn('bloom:'+i,art('fl'+(i+1)),'bud '+(memo.flowers.includes(i)?'used':''),'aria-label="第'+(i+1)+'束花"')).join('');
 return layout(`<div class="bouquet">${art('vase')}${stems}</div>`,n===7?'花花插好啦！':'今天也一起插花吧',n===7?'我在这头插花，你在视频里陪着我。每次一抬头，桌子上有花，电脑里有你。嘿嘿，好幸福呀。':'弟弟，挑一束放进花瓶吧。每一束里，都藏着那一周的照片哦。',`<div class="swatches">${strip}</div>`+(n===7?cta('next',firstMissing()>=0&&firstMissing()!==5?'去找剩下的星星':'这次换你来合肥'):cta('bloom:'+next,'插好第'+('一二三四五六七'[next])+'束花'))+(n?btn('clear','重新插花','textbtn'):''),'HEFEI　·　'+n+' / 7')
}

function ending(){
 if(step===0)return layout(windowScene(false),'还记得那十分钟吗？','去年的我们坐在十六楼的落地窗前，连比个手的大小，都没敢把手碰到一起。<br>一年以后，你真的来到了我的城市。',cta('step:1','这次，牵住姐姐的手吧'));
 if(step===1)return `<section class="promise"><div class="hands"><svg viewBox="0 0 520 185" fill="none" stroke="#ffe6bc" stroke-linejoin="round" stroke-width="3"><path d="M0 42 L125 73 Q144 77 185 70 L233 76 Q255 83 240 94 L203 94 Q219 104 237 112 L291 122 Q302 128 294 136 L280 144 Q267 160 225 151 L134 124 L0 107"/><path d="M520 22L387 58Q362 60 336 56L297 49Q280 47 272 57L246 81Q230 93 237 99Q245 105 259 97L288 78L320 90L300 107L265 133Q254 141 249 131L246 125Q232 138 226 125L224 118Q212 120 210 110L219 101M520 93L392 107L342 130Q309 146 293 138"/></svg></div><h2>这次，终于牵到啦。</h2><p>弟弟，这是姐姐第一次写情书，有点紧张。</p>${cta('read','拆开最后一封信')}</section>`;
 if(step===2)return `<section class="paper letter">${tag('DEAR　60')}<p></p><div class="row">${btn('leafback','←','round','aria-label="上一页信纸"')}${cta('leaf','翻一页')}</div></section>`;
 if(step===3)return layout(`<div class="empty"><div>✧</div><i>Hefei　·　2026.12.21</i></div>`,'这一张，留给今天的我们','翻完照片才发现，我俩的合照真的好少哦。以后可不可以多陪我拍一点？<br>我不想明明那么喜欢你，却只偷偷留下了你的背影和玻璃上的倒影。',cta('step:4','从今天开始吧'));
 return `<section class="promise final">${tag('FOR　60　·　WITH LOVE')}<h2>我收到最好的礼物，<br>是穿越严寒为我而来的你。</h2><p>谢谢你！and 爱你！</p>${chips([['再读一次','read'],['回到小宇宙','menu']])}</section>`
}
function galleryAction(id,label){return btn('photos:'+id,label,'primary')}
function flashlight(){
 note('密室好可怕','弟弟，帮我照一照。快找到藏起来的钥匙吧！','<div class="flash">'+Array.from({length:9},(_,i)=>btn('light:'+i,'✧','','aria-label="照亮第'+(i+1)+'格"')).join('')+'</div>')
}
function cheers(ice){
 const foodArt='<svg viewBox="0 0 100 150">'+(ice?'<rect x="43" y="80" width="14" height="64" rx="7" fill="#dba975"/><rect x="19" y="8" width="62" height="102" rx="28" fill="#a8ba72" stroke="#7f9355"/><path d="M35 32v47 M61 32v47" stroke="#e1e6aa" stroke-width="7" stroke-linecap="round"/>':'<path d="M19 62L48 146L79 62Z" fill="#e1b87f" stroke="#aa7c45"/><path d="M27 70L57 100M45 70L67 87M69 68L37 100M80 79L39 116" stroke="#ae854d" opacity=".5"/><path d="M22 71C-2 64 18 46 24 46Q16 30 40 26Q53 22 50 6Q77 23 74 36Q99 48 80 57Q88 69 73 72Z" fill="#fff3d5" stroke="#d3ad78" stroke-width="2"/>')+'</svg>';
 tone(84);note('碰一个！','<span class="collide">'+foodArt+foodArt+'</span>'+(ice?'杭州的奇异果冰工厂。甜筒换成冰棍，也还是要碰一下！':'GT 的两支甜筒。记得碰完赶快吃，不然就化啦。'),galleryAction(ice?'h7':'a21 a22','看当时的照片'))
}
// 背景音乐独立于场景切换。音效单独开关。
const song=$('#bgm');
let ac,fade,started=false;
function sound(){
 try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}
}
function tone(midi,v=.035,length=.55,delay=0){
 if(!ac||memo.silent)return;
 try{
 const a=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
 o.frequency.value=440*2**((midi-69)/12);g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v,a+.012);g.gain.exponentialRampToValueAtTime(.0001,a+length);
 o.connect(g);g.connect(ac.destination);o.start(a);o.stop(a+length+.05);
 }catch{}
}
function adjust(){
 clearInterval(fade);if(song.paused)return;
 const target=p===22?.105:[10,12,18,19].includes(p)?.15:.24, start=song.volume;let i=0;
 fade=setInterval(()=>{i++;if(i>=30)clearInterval(fade);try{song.volume=start+(target-start)*i/30}catch{}},50);
}
function play(){
 try{song.volume=.01}catch{}
 song.play().then(adjust).catch(()=>{if(box.classList.contains('audio')&&box.hasAttribute('open'))panel();else say('点右上角的音符，再试一次播放吧。')})
}
for(let ev of ['play','pause','error'])song.addEventListener(ev,()=>{
 $('#music').setAttribute('aria-pressed',!song.paused&&!song.error);
 if(box.hasAttribute('open')&&box.classList.contains('audio'))panel()
});
function panel(){
 modal(`<div class="note">${tag('TYLER BROWN WILLIAMS')}<h2>Here to You</h2><p>${song.error?'歌曲没有载入，仍然可以继续看故事哦。':'弟弟，这首歌送给你。'}</p><div class="row">${btn('bg',song.paused?'播放音乐':'暂停音乐','primary') }${btn('fx',memo.silent?'开启音效':'关闭音效','chip')}</div></div>`,'audio')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b||box.hasAttribute('open')&&!box.contains(b))return;
 const [a,val]=b.dataset.do.split(':'), n=+val;
 if(!started&&['open','go','resume','menu'].includes(a)){started=true;if(!memo.muted)play()}
 if(!memo.silent)sound();
 tone(a==='ping'?80:a==='roll'?54:a==='photos'?82:72,.024,.16);
 const update=s=>{step=s;render()};
 const advance=max=>step<max?update(step+1):act('next');
 function act(k){
 switch(k){
 case 'music':panel();break;
 case 'bg':started=true;memo.muted=!song.paused;if(song.paused)play();else song.pause();save();break;
 case 'fx':memo.silent=!memo.silent;if(!memo.silent){sound();tone(84)}save();panel();break;
 case 'city':photos(['a22','h6','f7'][n]);break;
 case 'resetPrompt':note('想从头再看一次吗？','这台设备上的星星、插花和小游戏进度会清空。照片和信会一直在。',btn('reset','清空进度，回到地图','primary')+btn('close','先不清空','textbtn'));break;
 case 'reset':Object.assign(memo,{page:1,sub:0,lit:[],found:[],flowers:[],tree:0,packed:false,roll:-1,letter:0,cal:0});save();go(1);break;
 case 'open':tone(79);go(3);break;
 case 'resume':go(memo.page,memo.sub||0,true);break;
 case 'cover':go(1);break;
 case 'menu':if(p===3)catalog();else go(3);break;
 case 'catalog':catalog(n||0);break;
 case 'step':update(n);break;
 case 'go':go(n===2?3:n);break;
 case 'forward':{
  const main=$('#stage .primary');
  if(main)main.click();else if(p===12&&step===3)act('yes');else if(p<22)act('next');break}
 case 'next':{
  const end=[5,9,12,14,19,21].includes(p),ch=chapterOf(p),fresh=end&&!memo.lit.includes(ch);
  if(end)complete();
  let dest=p+1;
  if(end&&firstMissing()<0&&(fresh||p===21))dest=22;
  else if(end&&(p===21||memo.lit.includes(ch+1)))dest=firstMissing()<0?22:chapters[firstMissing()][0];
  go(dest);
  if(fresh)$('#stars').children[ch].classList.add('arrival');
  break}
 case 'prev':
  if(p===22&&step===2)act('leafback');
  else if(p===12&&step===4)update(2);
  else if(step>0)update(step-1);
  else if(p===14&&cal>0)act('earlier');
  else if(p===18&&memo.roll>=0)act('rollback');
  else if(historyTrail.length){
   const prev=historyTrail.pop();p=prev.p;step=prev.step;cal=prev.cal;memo.roll=prev.roll;memo.letter=prev.leaf;render();
  }
  else if(p===3)backPage?act('resume'):go(1);
  else go(p-1);
  break;

 case 'close':dismiss();break;
 case 'photos':photos(val);break;
 case 'enlarge':zoom=!zoom;showPhoto();break;
 case 'prior':case 'after':zoom=false;ai=(ai+(k==='prior'?-1:1)+album.length)%album.length;showPhoto();break;
 case 'wcf':advance(2);break;
 case 'ping':if(step<3){tone(72+step*2);update(step+1);$('#ball').classList.add(step%2?'right':'left')}else advance(4);break;
 case 'wp':note('年度最佳红娘奖','授予WP同学。<br>感谢你约的那场乒乓球，以及后面所有的助攻。<br>我俩的小宇宙，有你一份功劳！',galleryAction('a3 a4 h12','翻翻合影'));break;
 case 'back':say('怎么坐后面去了？某个人一直给我留着副驾驶诶。');break;
 case 'driver':say('司机师傅，辛苦啦。旁边那个位置是给谁的呀？');break;
 case 'seat':update(1);break;
 case 'foodticket':note('一份炒饭多少钱？','本店只收弟弟的糖果饭票。',galleryAction('a2','拿糖果兑换'));break;
 case 'tarot':note('万圣节的塔罗牌','那天没排到，今天给你补上！',btn('draw','翻开这张牌','primary'));break;
 case 'draw':note('♡　恋人牌','没排到塔罗牌，但是可能排到你心里了，嘿嘿。',galleryAction('a5','去看那天的我俩'));break;
 case 'football':note('球赛实况','你在我旁边疯狂和 GPT 老师对话，一点都不关心我头还疼不疼。哼！',galleryAction('a7','看台上的烟花'));break;
 case 'squirrel':if(!memo.found.includes(n))memo.found.push(n);save();render();photos(['a10','a9','a11'][n]);break;
 case 'find':if(memo.found.length===3){memo.found=[];save();render()}else say('看看左边的花丛、椅子下面和右边的红叶。');break;
 case 'secret':note('猜猜我在拍什么？','玻璃橱窗里，有一棵用书堆起来的圣诞树。',chips([['圣诞书','look'],['某个帅哥','look']]));break;
 case 'look':photos('a11');break;
 case 'spin':tone(81);tone(86,.04,.6,.16);update(1);$('.object').classList.add('spin');photos('a12 a13');break;
 case 'helen':note('黑五，接着是 Helen','一起逛到好累，去 Helen 的路上我在你车上睡得老香啦。回来后，大家决定避风塘一杯！',galleryAction('a14 a15','打开旅行照'));break;
 case 'gift':advance(6);break;
 case 'toast':cheers(false);break;
 case 'pack':note('动物园的 map','这个 map 你要好好收着哦，下次回国的时候记得带给我。',btn('packed','折好，放进行李箱','primary'));break;
 case 'packed':memo.packed=true;save();render();photos('a23 a24 a25');break;
 case 'tree':if(step===0){if(n===2){tone(84);update(1)}else say('这棵也好看！再想想，我喜欢多热闹的呀？')}else if(step===2||step===3){memo.tree=n;save();update(4)}else if(step===1)update(2);else if(step===4)update(5);else act('next');break;
 case 'hint':say('要大大的、金色银色一起闪，越复杂越好！');break;
 case 'yes':memo.tree=0;save();update(4);break;
 case 'sun':update(1-step);break;
 case 'song':note('你说，想我的时候听《枫》','以后再听到周杰伦的《枫》，我也会想起你。<br>等下我们一起听好不好？');break;
 case 'month':if(cal===8)act('next');else {cal++;render()}break;
 case 'earlier':cal=(cal+8)%9;render();break;
 case 'ticket':note('ATL　✈　中国　·　杭州见','二月初收到的机票，八月才见得到的你。<br>那时候还不清楚你的心意，只知道又可以见面了~');break;
 case 'unpack':if(step)act('next');else{update(1);photos('a23')}break;
 case 'rain':photos('h6');break;
 case 'escape':flashlight();break;
 case 'light':if(n===4)note('找到钥匙啦！','我忙着害怕，你竟然那么冷静又聪明！<br>弟弟，快带我出去！',galleryAction('h5','跟紧弟弟'));else{b.classList.add('lit');b.textContent=['↘','↓','↙','→','✦','←','↗','↑','↖'][n]}break;
 case 'wish':note('从浙大到灵隐寺','你带我走过你的上学路，这次换我带你看看我的日常。<br>好想和你再多走一会儿呀~');break;
 case 'ice':cheers(true);break;
 case 'wrong':say('我就不！姐姐还要请你看好多好多场电影呢。');break;
 case 'cinema':advance(2);break;
 case 'replay':memo.roll=-1;save();render();break;
 case 'roll':case 'rollback':
 if(k==='roll'&&memo.roll===9){act('next');break}
 memo.roll+=k==='roll'?1:-1;save();render();tone(61,.04,.13,.085);tone(66,.028,.18,.18);
 if(!reduced)document.querySelectorAll('.die span').forEach(el=>el.animate([{transform:'rotate(-105deg) translateY(-12px)'},{transform:'rotate(38deg)'},{transform:'rotate(0deg)'}],{duration:390}));break;
 case 'clock':note('你会不会困死啊狗狗。','每次这么问，是真的有一点心疼你。<br>我知道你为了陪我调整了好多作息。今天换我陪你早点睡好不好？');break;
 case 'meet':note('下次见面','原来分别的时候，知道下次见面是哪一天，真的能让人安心好多。<br>这次，换你来到我的城市啦❤');break;
 case 'bloom':
 if(!memo.flowers.includes(n)){memo.flowers.push(n);tone(69+n*2);render()}
 photos(blooms[n]);break;
 case 'clear':memo.flowers=[];save();render();break;
 case 'read':memo.letter=0;update(2);break;
 case 'leaf':if(memo.letter===letter.length-1)update(3);else{memo.letter++;render()}break;
 case 'leafback':if(memo.letter===0)update(1);else{memo.letter--;render()}break;
 }}
 act(a);
});
function dismiss(){
 box.removeAttribute('open');box.replaceChildren();box.returnTo?.focus?.({preventScroll:true});
}
document.addEventListener('keydown',e=>{
 if(!box.hasAttribute('open'))return;
 if(e.key==='Escape'){e.preventDefault();dismiss();return}
 if(e.key==='Tab'){
 const buttons=Array.from(box.querySelectorAll('button')).filter(el=>el.offsetWidth);
 if(!buttons.length)return;
 e.preventDefault();buttons[(buttons.indexOf(document.activeElement)+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();
 }
});
box.addEventListener('click',e=>{if(e.target===box)dismiss()});
render();
