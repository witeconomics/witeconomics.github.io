'use strict';
const $ = s => document.querySelector(s);
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const dialog = $('dialog');
let english = new URLSearchParams(location.search).get('lang') === 'en';
const t = (cn,en) => english ? en : cn;
const tr = pair => t(...pair);
const external = (url,text) => '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+icon('out')+'</a>';
const ids = ['home','stories','projects','publications','about'];
const labels = [['首页','Home'],['科普解读','Research stories'],['科研项目','Projects'],['论文著作','Publications'],['个人简介','About']];
let pubTab = 0, expanded = false;
const heading = (i,sub) => '<h2>'+tr(labels[i])+(english?'':'<small>'+sub+'</small>')+'</h2>';
const linkToPaper = p => p.url||'https://doi.org/'+p.doi;
const paperFor = s => papers.find(p=>p.id===s.id);
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title=t('彭甲超 Jiachao Peng · 能源与环境经济学','Jiachao Peng · Energy and Environmental Economics');
  $('#nav').innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+tr(labels[i])+'</a>').join('');
  $('#nav').setAttribute('aria-label',t('主导航','Main navigation'));
  $('#lang span').textContent=t('EN','中文');
  $('#lang').setAttribute('aria-label',t('Switch to English','切换为中文'));
  $('#find').setAttribute('aria-label',t('站内搜索','Search'));
  $('#dismiss').setAttribute('aria-label',t('关闭','Close'));
  $('#menu').setAttribute('aria-label',t('导航菜单','Menu'));
  $('.intro').innerHTML=
    '<div class="eyebrow">'+t('武汉工程大学 · 法商学院','Wuhan Institute of Technology · School of Law and Business')+'</div>'+
    '<h1>'+t('彭甲超 <span>Jiachao Peng</span>','Jiachao Peng <span>彭甲超</span>')+'</h1>'+
    '<div class="position">'+t('副教授<i></i>硕士生导师<i></i>应用经济学博士','Associate Professor<i></i>PhD in Applied Economics')+'</div>'+
    '<p>'+t('研究能源与环境经济学，关注绿色创新与低碳转型。<br>用经济学视角，解读可持续发展中的现实问题。','I study energy and environmental economics, exploring how green innovation shapes the transition to a low-carbon economy.')+'</p>'+
    '<div class="actions"><a class="primary" href="#stories">'+t('探索研究成果','Explore research')+icon('arrow')+'</a>'+
    '<button class="contact">'+icon('mail')+t('联系我','Contact')+'</button></div>';
  $('#stories').innerHTML='<div class="section-head">'+heading(1,'Research Stories')+
    '<button class="more" data-all>'+t('查看全部成果','All research')+icon('arrow')+'</button></div>'+
    '<div class="stories">'+ stories.map((s,i)=>'<button class="story '+s.art+'" data-story="'+i+'">'+
    '<span class="cover"><img width="960" height="540" src="'+s.art+'.webp" alt="">'+
    '<span class="tag">'+icon(s.icon)+tr(s.topic)+'</span></span>'+
    '<span class="story-text"><strong>'+tr(s.title)+'</strong><span>'+tr(s.lead)+'</span><b>'+t('阅读解读','Read story')+icon('arrow')+'</b></span></button>').join('')+'</div>';
  $('#projects .wrap').innerHTML=heading(2,'Research Projects')+'<div class="project-list">'+projects.map((p,i)=>
    '<article><div class="project-meta"><span>0'+(i+1)+'</span>'+tr(p.label)+'</div><h3>'+tr(p.title)+'</h3><p>'+tr(p.note)+'</p>'+external(p.link,tr(p.linkText))+'</article>').join('')+'</div>';
  $('#publications').innerHTML='<div class="section-head">'+heading(3,'Selected Publications')+
    '<div class="tabs"><button data-tab="0">'+t('论文','Papers')+'</button><button data-tab="1">'+t('著作','Books')+'</button></div></div><div id="publications-list"></div>';
  renderPubs();
  $('#about .wrap').innerHTML='<div>'+heading(4,'About')+
    '<p>'+t('彭甲超，武汉工程大学法商学院副教授、硕士生导师。获中国地质大学（武汉）应用经济学博士学位，曾赴澳大利亚麦考瑞大学访学。研究方向包括能源与环境经济学、产业经济学和区域经济学。','Jiachao Peng is an associate professor and master’s supervisor at Wuhan Institute of Technology. He earned his PhD in applied economics from China University of Geosciences (Wuhan) and was a visiting scholar at Macquarie University in Australia. His research spans energy, environmental, industrial and regional economics.')+'</p>'+
    '<div class="profiles">'+external(profile,t('学院主页','Faculty profile'))+external('https://orcid.org/0000-0002-6628-4830','ORCID')+external('https://communities.springernature.com/users/jiachao-peng','Springer Nature')+'</div></div>'+
    '<aside><h3>'+t('学术交流与合作','Get in touch')+'</h3><a href="mailto:'+email+'">'+icon('mail')+email+'</a>'+
    '<button class="contact">'+t('联系方式','Contact details')+icon('arrow')+'</button></aside>';
  $('footer .wrap').innerHTML='<span>© '+new Date().getFullYear()+' 彭甲超 · Jiachao Peng</span><a href="#home">'+t('返回顶部','Back to top')+icon('up')+'</a>';
  highlightNav();
}
function renderPubs(){
  const list = pubTab ? books : papers;
  document.querySelectorAll('[data-tab]').forEach((btn,i)=>btn.setAttribute('aria-pressed',pubTab===i));
  $('#publications-list').innerHTML=list.slice(0,expanded?list.length:4).map(p=>
    '<div class="publication"><time>'+p.year+'</time><div><h3>'+p.title+'</h3><p>'+p.authors+' · <em>'+p.journal+'</em></p></div>'+
    external(p.doi?linkToPaper(p):profile,p.doi?t('原文','DOI'):t('学院书目','Book list'))+'</div>').join('')+
    (list.length>4?'<button id="expand">'+(expanded?t('收起','Show less'):t('展开其余 '+(list.length-4)+' 项','Show '+(list.length-4)+' more'))+icon('up')+'</button>':'');
  if(!expanded) $('#expand')?.classList.add('down');
}
function openPanel(html,cls){
  dialog.className=cls;
  $('#panel').innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  ($('#query')||$('#dismiss')).focus({preventScroll:true});
}
function readStory(i,back=false){
  const s=stories[i],p=paperFor(s);
  openPanel('<article class="reader '+s.art+'">'+
    '<div class="reader-top">'+(back?'<button id="back">'+icon('arrow')+t('返回结果','Back to results')+'</button>':tr(s.topic))+'</div>'+
    '<h2 id="dialog-title">'+tr(s.title)+'</h2><p class="byline">'+p.journal+' · '+p.year+'</p>'+
    '<img src="'+s.art+'.webp" alt="">'+s.paras.map(para=>'<p>'+tr(para)+'</p>').join('')+
    '<div class="citation"><strong>'+t('研究原文','Original research')+'</strong><p>'+p.title+'</p><p>'+p.authors+'</p>'+external(linkToPaper(p),'DOI '+p.doi)+'</div></article>','reading');
  document.title=tr(s.title)+' · Jiachao Peng';
}
const storyIndex=()=>stories.findIndex(s=>location.hash==='#story/'+s.id);
function syncStory(){
  const n=storyIndex();
  if(n>=0) readStory(n);
  else if(dialog.open && dialog.classList.contains('reading'))dialog.close();
}
function leaveStory(){
  if(storyIndex()>=0){
    if(history.state?.previous) history.back();
    else {
      history.replaceState(null,'','#stories');
      $('#stories').scrollIntoView();
    }
  }
  document.title=t('彭甲超 Jiachao Peng · 能源与环境经济学','Jiachao Peng · Energy and Environmental Economics');
}
dialog.addEventListener('close',leaveStory);
window.addEventListener('hashchange',syncStory);
function contact(){
  openPanel('<h2 id="dialog-title">'+t('联系我','Contact')+'</h2><p>'+t('学术交流、课题合作与科普分享，欢迎通过邮件联系。','For research, collaboration and science communication, please email me.')+'</p>'+
    '<div class="mailbox"><a href="mailto:'+email+'">'+email+'</a><button id="copy" aria-label="'+t('复制邮箱','Copy email')+'">'+icon('copy-icon')+'</button></div>'+
    '<small role="status" id="feedback"></small><a class="primary" href="mailto:'+email+'">'+icon('mail')+t('撰写邮件','Write an email')+'</a>','contact-panel');
}
let query='', category=0, catalog=false;
function search(all=false,restore=false){
  catalog=all;
  if(!restore){query='';category=0;}
  const cats=[t('全部','All'),tr(labels[1]),tr(labels[2]),t('论文','Papers'),t('著作','Books')];
  openPanel('<h2 id="dialog-title">'+(all?t('全部成果','Research index'):t('站内搜索','Search'))+'</h2>'+
    '<label class="searchbox">'+icon('search')+'<input type="text" enterkeyhint="search" id="query" aria-label="'+t('搜索','Search')+'" placeholder="'+t('搜索主题、题名、作者或年份…','Search by topic, title, author or year…')+'"></label>'+
    '<div class="filters">'+cats.map((c,i)=>'<button data-category="'+i+'">'+c+'</button>').join('')+'</div><div id="matches"></div>','search-panel');
  $('#query').value=query;
  function results(){
    query=$('#query').value;
    const terms=query.toLowerCase().trim().split(/\s+/);
    document.querySelectorAll('[data-category]').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===category));
    const rows=[stories,projects,papers,books].flatMap((group,i)=>group.flatMap((item,n)=>{
      if(category && category!==i+1) return [];
      const s=i===0?paperFor(item):item;
      const source=JSON.stringify([item,s,cats[i+1],'彭甲超 Jiachao Peng']).toLowerCase();
      if(!terms.every(q=>source.includes(q))) return [];
      const text='<small>'+cats[i+1]+(s.year?' · '+s.year:'')+'</small><span>'+(i<2?tr(item.title):item.title)+'</span>';
      return i===0?'<button data-story="'+n+'">'+text+icon('arrow')+'</button>':external(item.link||(s.doi?linkToPaper(s):profile),text);
    }));
    if(!catalog && !category && terms.every(q=>(email+' 联系方式 副教授 武汉工程大学 彭甲超 jiachao peng contact about 个人简介').includes(q)))rows.push('<a href="#about"><small>'+tr(labels[4])+'</small><span>彭甲超 · Jiachao Peng</span>'+icon('arrow')+'</a>');
    $('#matches').innerHTML='<p role="status">'+(rows.length?t('共 '+rows.length+' 条',rows.length+' results'):t('没有匹配的内容，试试“光伏”或“创新”。','No matches. Try “solar” or “innovation”.'))+'</p>'+rows.join('');
    $('#matches').scrollTop=0;
  }
  $('#query').oninput=results;
  $('.filters').onclick=e=>{if(e.target.matches('button')){category=+e.target.dataset.category;results();}};
  results();
}
function toggleMenu(on){
  $('header').classList.toggle('open',on);
  $('#menu').setAttribute('aria-expanded',on);
  $('#menu').innerHTML=icon(on?'close':'bars');
}
function highlightNav(){
  const current=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?4:
    ids.findLastIndex(id=>$('#'+id).getBoundingClientRect().top<=Math.max(100,innerHeight*.23));
  document.querySelectorAll('nav a').forEach((link,i)=>{
    if(i===current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button,a');
  if(b?.id==='menu')return toggleMenu(!$('header').classList.contains('open'));
  if($('header').classList.contains('open')) toggleMenu(false);
  if(!b) return;
  if(b.matches('dialog a[href^="#"]'))dialog.close();
  if(b.matches('.contact')) contact();
  if(b.hasAttribute('data-story')){
    const n=+b.dataset.story;
    history.pushState({previous:location.hash||'#home'},'','#story/'+stories[n].id);
    readStory(n,dialog.open);
  }
  if(b.hasAttribute('data-all'))search(true);
  if(b.hasAttribute('data-tab')){pubTab=+b.dataset.tab;expanded=false;renderPubs();}
  switch(b.id){
    case 'dismiss':dialog.close();break;
    case 'back':leaveStory();search(catalog,true);break;
    case 'find':search();break;
    case 'lang':{
      english=!english;
      const url=new URL(location.href);
      if(english)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
      if(location.protocol!=='file:')history.replaceState(null,'',url);
      render();break;
    }
    case 'expand':
      expanded=!expanded;renderPubs();
      if(!expanded)$('#publications').scrollIntoView();
      $('#expand').focus({preventScroll:true});break;
    case 'copy':
      try{await navigator.clipboard.writeText(email);$('#feedback').textContent=t('邮箱已复制','Email copied');}
      catch{
        const selection=window.getSelection();
        selection.selectAllChildren($('.mailbox a'));
        $('#feedback').textContent=t('已选中邮箱，请手动复制','Email selected. Copy the selected text.');
      }
  }
});
dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('header').classList.contains('open')){toggleMenu(false);$('#menu').focus();}
  if(e.key==='/' && !dialog.open && !e.ctrlKey && !e.altKey && !e.metaKey){e.preventDefault();search();}
});
window.addEventListener('scroll',highlightNav,{passive:true});
window.addEventListener('resize',highlightNav);
render();
syncStory();


