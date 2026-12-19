(async () => {
  'use strict';
  const username = location.pathname.match(/^\/([\w.]{1,30})\/?$/)?.[1];
  if (location.origin !== 'https://www.instagram.com' || !username ||
      !document.querySelector('a[href*="/accounts/edit"]') &&
      !/profili düzenle|edit profile/i.test(document.querySelector('main')?.innerText || ''))
    return alert('Kendi Instagram profilini aç. Profili düzenle düğmesi görünürken çalıştır.');
  const key = 'takip-defteri-panel';
  if (document.getElementById(key)) return;
  const host = document.createElement('div');
  host.id = key;
  document.body.append(host);
  const root = host.attachShadow({mode:'closed'});
  function add(tag,text,parent=root) {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  }
  add('style',`
    :host{all:initial;color-scheme:dark}
    *{box-sizing:border-box} [hidden]{display:none!important}
    dialog{--line:#ffffff16;--muted:#aaaabb;--accent:#c0aaff;color:#f8f7ff;background:#14141c;border:1px solid #ffffff21;border-radius:24px;width:min(700px,96vw);max-width:none;max-height:94dvh;padding:0;box-shadow:0 30px 120px #000a;font:14px/1.5 "Segoe UI",system-ui,sans-serif;scrollbar-width:thin;scrollbar-color:#474458 transparent}
    dialog::backdrop{background:#070710b8;backdrop-filter:blur(7px)}
    header,footer,.tools,.brand,a,button,.identity{display:flex;align-items:center;gap:10px}
    header,footer,.tools{justify-content:space-between}
    header,footer{padding:16px 24px;border-bottom:1px solid var(--line)}
    .brand{font-size:16px;font-weight:700;letter-spacing:-.4px}
    .logo,.avatar{display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:linear-gradient(140deg,#c29aff,#7044ed);color:white}
    .identity{margin-left:auto;color:#c7c5d6;font-size:13px;overflow:hidden;white-space:nowrap}
    svg{width:18px;height:18px;flex:none}.logo svg{width:24px;height:24px}
    button,input{font:inherit;color:inherit;border:1px solid var(--line);border-radius:11px;background:#21212d;padding:10px 14px;min-width:0}
    button{justify-content:center;cursor:pointer;font-weight:600;transition:background .15s,border-color .15s}
    button:hover,a:hover{background:#2b2a39}button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
    .x{padding:8px;border-radius:50%;margin-left:6px}
    .hero{text-align:center;padding:30px 22px 8px;background:radial-gradient(ellipse at 50% 30%,#865cff29,transparent 68%)}
    .radar{width:136px;height:136px;margin:0 auto 18px;position:relative;display:grid;place-items:center;border-radius:50%;border:1px solid #a48aff33;background:repeating-radial-gradient(circle,#b79aff18 0 1px,transparent 2px 21px),conic-gradient(from 30deg,transparent 72%,#ab82ff42)}
    .radar i{position:absolute;width:9px;height:9px;border-radius:50%;background:#c5abff;box-shadow:0 0 15px #ad85ff}
    .radar svg{width:48px;height:48px;color:#cfbaff;background:#33265b;padding:10px;border-radius:50%}
    h2{font-size:clamp(23px,4vw,32px);line-height:1.2;letter-spacing:-1px;margin:0 0 10px}
    p{margin:0;color:var(--muted);text-align:center;padding:4px 24px 22px;text-wrap:balance}
    .results p{margin:16px 24px 0;padding:11px 14px;background:#182a29;color:#95e7c8;border-radius:12px;text-align:left;font-size:13px}
    .results p.warn{color:#ffcf8c;background:#35291f}
    progress{display:block;width:75%;height:7px;margin:0 auto 18px;accent-color:#ad8bff}
    footer{border-top:1px solid var(--line);border-bottom:0;justify-content:center}
    .primary{background:#b69aff;color:#171127;border:none;padding:12px 24px}.primary:hover{background:#cbb6ff}
    .results footer{justify-content:space-between}.results .primary{font-size:13px;background:#272336;color:#d2beff;padding:9px 14px}
    nav{display:flex;gap:10px;padding:18px 24px 0}
    nav button{flex:1;flex-direction:column-reverse;align-items:start;text-align:left;gap:3px;padding:14px;font-size:13px;color:#bfbdce;background:#1c1c26}
    nav strong{font-size:28px;letter-spacing:-1px;line-height:1.2;color:white}
    nav .active{background:#302546;border-color:#9871eb;color:#d1baff}
    .tools{padding:16px 24px}.tools label{flex:1;min-width:0;position:relative}.tools svg{position:absolute;left:13px;top:13px;color:#aaa7bc}
    input{padding-left:40px;width:100%;background:#101017}small{color:var(--muted);font-size:13px}
    .list{overflow:auto;overscroll-behavior:contain;height:clamp(150px,calc(90dvh - 420px),390px);padding:0 20px 10px;scrollbar-width:thin}
    a{text-decoration:none;color:#efedf7;border-bottom:1px solid var(--line);padding:10px;font-weight:600;overflow-wrap:anywhere}
    .avatar{flex:none;border-radius:50%;font-size:13px;letter-spacing:.3px}a svg{margin-left:auto;color:#aaa7bc}
    .empty{text-align:center;color:var(--muted);padding:42px 0}.more{margin:12px auto}
    @media(max-width:520px),(max-height:650px){header,footer,.tools{padding:10px 12px}nav{padding:12px 12px 0;gap:6px}nav button{padding:8px;font-size:11px;justify-content:end}nav strong{font-size:23px}.results p{margin:10px 12px 0}.list{padding:0 8px}.brand{font-size:14px}.radar{display:none}.hero{padding-top:22px}.list{height:clamp(130px,calc(92dvh - 370px),340px)}footer button{font-size:12px;padding:9px}}
  `);
  function icon(parent,d){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const path=document.createElementNS(svg.namespaceURI,'path');
    for(const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
    path.setAttribute('d',d);svg.append(path);parent.prepend(svg);
  }
  const people='M15 21v-2a6 6 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4a4 4 0 0 1 0 7 M18 14q4 1 4 7';
  const box=add('dialog','');
  box.setAttribute('aria-label','Takip Defteri');
  const header=add('header','',box),brand=add('div','Takip Defteri',header);
  brand.className='brand';
  const logo=add('span','',brand);logo.className='logo';brand.prepend(logo);
  icon(logo,'M4 17V9 M10 20V4 M16 16V8 M22 13v-2');
  add('span','@'+username,header).className='identity';
  const close=add('button','',header);close.className='x';close.setAttribute('aria-label','Kapat');
  icon(close,'M6 6l12 12M18 6 6 18');
  const hero=add('div','',box);hero.className='hero';
  const radar=add('div','',hero);radar.className='radar';icon(radar,people);
  for(const [left,top] of [[13,27],[78,21],[68,84],[2,69]]){
    const dot=add('i','',radar);dot.style.left=left+'%';dot.style.top=top+'%';
  }
  const title=add('h2','Kim geri takip etmiyor?',hero);
  const status=add('p','Takipçilerini ve takip ettiklerini karşılaştır. Hesabında değişiklik yapılmaz. Instagram taramayı kısıtlayabilir.',box);
  status.role='status';
  const bar=add('progress','',box);bar.hidden=true;
  const output=add('div','',box);
  const foot=add('footer','',box);
  const start=add('button','Taramayı başlat',foot);start.className='primary';
  icon(start,'M4 10a8 8 0 1 1 2 8M4 4v6h6');
  const stop=add('button','Durdur',foot);stop.hidden=true;
  start.autofocus=true;
  box.showModal();
  box.oncancel=()=>close.click();
  let controller;
  stop.onclick=()=>controller?.abort();
  close.onclick=()=>{controller?.abort();host.remove()};
  function fail(message){throw Error(message)}
  async function get(path){
    const res=await fetch('/api/v1/'+path,{
      credentials:'same-origin',mode:'same-origin',redirect:'error',cache:'no-store',
      headers:{'x-ig-app-id':'936619743392459','x-requested-with':'XMLHttpRequest'},
      signal:AbortSignal.any([controller.signal,AbortSignal.timeout(25000)])
    });
    if(!res.ok)fail('Instagram isteği tamamlamadı (HTTP '+res.status+'). Oturumunu kontrol et. Kısıtlama varsa daha sonra dene.');
    if(!res.headers.get('content-type')?.includes('json'))fail('Instagram beklenen listeyi göndermedi. Oturumunu kontrol et.');
    const data=await res.json();
    if(!data || data.status && data.status!=='ok')fail('Instagram isteği reddetti. Tarama durdu.');
    return data;
  }
  async function info(){
    if(location.pathname.split('/')[1]?.toLowerCase()!==username.toLowerCase())
      fail('Profil değişti. Paneli kapatıp kendi profilinde tekrar aç.');
    const numeric='(\\d{1,3}(?:[., ]\\d{3})+|\\d+)';
    function read(doc,html){
      let id=html?.match(/instagram:\/\/user\?id=(\d+)/i)?.[1]||doc?.querySelector('meta[property="al:ios:url"][content*="user?id="],meta[property="al:android:url"][content*="user?id="]')?.content.match(/[?&]id=(\d+)/)?.[1];
      if(doc&&!id)for(const script of doc.querySelectorAll('script[type="application/json"]')){
        if(!script.textContent.toLowerCase().includes(username.toLowerCase()))continue;
        let tree;
        try{tree=JSON.parse(script.textContent)}catch{continue}
        const stack=[tree];
        while(stack.length){
          const obj=stack.pop();
          if(!obj||typeof obj!=='object')continue;
          const pk=obj.pk_id??obj.pk??obj.id;
          if(typeof obj.username==='string'&&obj.username.toLowerCase()===username.toLowerCase()&&/^\d+$/.test(pk)&&
            (typeof pk==='string'||Number.isSafeInteger(pk))){id=String(pk);break}
          for(const v of Object.values(obj))if(v&&typeof v==='object')stack.push(v);
        }
        if(id)break;
      }
      const header=doc?.querySelector('main header')||doc?.querySelector('main');
      const nodes=header?[...header.querySelectorAll('a,li,button,span,div')].filter(e=>!e.closest('[role="dialog"]')):[];
      const meta=html?.match(/<meta\s[^>]*(?:property|name)=["'](?:og:)?description["'][^>]*>/i)?.[0].match(/content=["']([^"']*)/i)?.[1]||doc?.querySelector('meta[property="og:description"],meta[name="description"]')?.content||'';
      const counts=['(?:followers?|takipçi(?:ler)?)','(?:following|takip(?: edilenler)?)'].map(label=>{
        const re=new RegExp('^'+numeric+'\\s*'+label+'$','i');
        for(const el of nodes){
          const value=(el.innerText||el.textContent).replace(/\s+/g,' ').trim();
          const match=value.match(re);
          if(match)return Number(match[1].replace(/\D/g,''));
        }
        const m=meta.replace(/\s+/g,' ').match(new RegExp('(?:^|,\\s+|·\\s*)'+numeric+'\\s*'+label+'(?=,| |$)','i'));
        return m?Number(m[1].replace(/\D/g,'')):null;
      });
      return {id,counts};
    }
    const result=read(document);
    const valid=()=>result.id&&result.counts.every(Number.isSafeInteger);
    if(!valid()){
      const res=await fetch('/'+encodeURIComponent(username)+'/?hl=en',{mode:'same-origin',redirect:'error',cache:'no-store',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(20000)])});
      if(!res.ok)fail('Profil sayfası okunamadı (HTTP '+res.status+').');
      const html=await res.text();
      // Read only metadata, without injecting the downloaded markup into the page.
      const fresh=read(null,html);
      if(result.id&&fresh.id&&result.id!==fresh.id)fail('Profil kimliği uyuşmuyor.');
      result.id??=fresh.id;
      result.counts=result.counts.map((n,i)=>n??fresh.counts[i]);
    }
    if(!valid())fail((!result.id?'Hesap kimliği':'Tam takipçi ve takip sayıları')+' okunamadı. Profilinde Ctrl+F5 ile yenileyip kodu yeniden çalıştır.');
    return result;
  }
  async function list(id,kind,total,offset){
    const label=kind==='followers'?'Takipçiler':'Takip edilenler';
    const map=new Map(), cursors=new Set();
    let cursor='';
    do {
      controller.signal.throwIfAborted();
      status.textContent=label+' · '+map.size+' / '+total;
      const params=new URLSearchParams({count:'100'});
      if(cursor)params.set('max_id',cursor);
      const data=await get('friendships/'+id+'/'+kind+'/?'+params);
      if(!Array.isArray(data.users)||data.should_limit_list_of_followers||data.should_limit_list_of_followings||data.should_limit_list_of_following)
        fail(label+' listesi eksik veya kısıtlı.');
      const before=map.size;
      for(const row of data.users){
        const raw=row?.id??row?.pk_id??row?.pk;
        const uid=String(raw), name=row?.username?.toLowerCase();
        if(!/^\d+$/.test(uid)||typeof raw==='number'&&!Number.isSafeInteger(raw)||!name||!/^[\w.]{1,30}$/.test(name))
          fail('Bir hesap kaydı doğrulanamadı.');
        if(map.has(uid)&&map.get(uid)!==name)fail('Tarama sırasında bir kullanıcı adı değişti.');
        map.set(uid,name);
      }
      bar.value=offset+map.size;
      cursor=String(data.next_max_id??'');
      if(map.size>total||data.has_more===true&&!cursor||cursor&&(cursors.has(cursor)||map.size===before))
        fail(label+' sayfaları tutarsız. '+map.size+' / '+total+' benzersiz hesap okundu.');
      if(!cursor||data.has_more===false)break;
      cursors.add(cursor);
      await new Promise(resolve=>setTimeout(resolve,1500));
    } while(true);
    if(map.size!==total && (kind!=="following" || !map.size))fail(label+' eksik veya değişmiş. '+map.size+' / '+total+' hesap okundu.');
    return map;
  }
  function display(a,b,partial){
    const all=new Map(a);
    for(const [id,n] of b){
      if(all.has(id)&&all.get(id)!==n)fail('İki listede aynı hesap farklı adlarla görünüyor.');
      all.set(id,n);
    }
    if(new Set(all.values()).size!==all.size)fail('Aynı kullanıcı adı birden fazla hesapta görünüyor.');
    const groups=[[],[],[]];
    for(const [id,n] of all)groups[a.has(id)?b.has(id)?1:2:0].push(n);
    groups.forEach(g=>g.sort());
    const nav=add('nav','',output);
    const tools=add('div','',output);tools.className='tools';
    const label=add('label','',tools);
    icon(label,'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6');
    const search=add('input','',label);search.type='search';search.setAttribute('aria-label','Kullanıcı adı ara');
    search.placeholder='Kullanıcı adı ara';
    const count=add('small','',tools),rows=add('div','',output);rows.className='list';
    const more=add('button','Daha fazla göster',output),save=add('button','CSV indir',foot);
    more.className='more';save.className='export';icon(save,'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5');
    box.className='results';hero.hidden=true;status.className=partial?'warn':'';
    let selected=0,limit=75,filtered=[];
    const tabs=['Geri takip etmeyen','Karşılıklı','Senin takip etmediklerin'].map((label,i)=>{
      const btn=add('button',label,nav);add('strong',String(groups[i].length),btn);btn.setAttribute('aria-label',label+' · '+groups[i].length);
      if(partial && i===2)btn.hidden=true;
      btn.onclick=()=>{selected=i;search.value='';limit=75;render()};
      return btn;
    });
    function render(){
      tabs.forEach((t,i)=>{t.classList.toggle('active',selected===i);t.setAttribute('aria-pressed',String(i===selected))});
      const q=search.value.toLowerCase().trim().replace(/^@/,'');
      filtered=groups[selected].filter(n=>n.includes(q));
      count.textContent=filtered.length+' hesap';
      rows.replaceChildren();
      if(limit===75)rows.scrollTop=0;
      if(!filtered.length)add('div',q?'Aramana uyan hesap yok.':'Bu grupta hesap yok.',rows).className='empty';
      for(const n of filtered.slice(0,limit)){
        const a=add('a','',rows);
        const avatar=add('span',n.slice(0,2).toUpperCase(),a);avatar.className='avatar';avatar.setAttribute('aria-hidden','true');
        const hue=Array.from(n).reduce((h,c)=>(h*31+c.charCodeAt(0))%360,0);
        avatar.style.background='hsl('+hue+' 35% 25%)';avatar.style.color='hsl('+hue+' 80% 85%)';
        add('span','@'+n,a);icon(a,'M6 18 18 6M6 6h12v12');a.append(a.firstChild);
        a.href='/'+n+'/';a.target='_blank';a.rel='noopener noreferrer';
      }
      more.hidden=limit>=filtered.length;
    }
    search.oninput=()=>{limit=75;render()};
    more.onclick=()=>{limit+=75;render()};
    save.onclick=()=>{
      const link=document.createElement('a');
      link.download=username+(partial?'-kismi-':'-')+['geri-takip-etmeyen','karsilikli','takip-etmedigim'][selected]+'.csv';
      link.href=URL.createObjectURL(new Blob(['\ufeffKullanıcı adı\r\n'+filtered.join('\r\n')],{type:'text/csv;charset=utf-8'}));
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    render();
  }
  start.onclick=async()=>{
    box.className='';hero.hidden=false;title.textContent='Listeler karşılaştırılıyor';status.className='';
    foot.querySelector('.export')?.remove();start.hidden=true;
    start.disabled=true;stop.hidden=false;output.replaceChildren();
    controller=new AbortController();
    status.textContent='Profil kontrol ediliyor…';
    try{
      const {id,counts}=await info();
      bar.hidden=false;bar.value=0;bar.max=Math.max(1,counts[0]+counts[1]);
      const a=await list(id,'followers',counts[0],0);
      const b=await list(id,'following',counts[1],a.size);
      const last=await info();
      controller.signal.throwIfAborted();
      if(id!==last.id||String(counts)!==String(last.counts))fail('Tarama sırasında liste sayıları değişti.');
      const missing=counts[1]-b.size;
      display(a,b,missing>0);
      status.textContent=missing
        ? 'Kısmi sonuç · '+a.size+'/'+counts[0]+' takipçi, '+b.size+'/'+counts[1]+' takip edilen okundu. '+missing+' hesap karşılaştırılamadı.'
        : a.size+' takipçi · '+b.size+' takip edilen. Başlangıç ve bitiş sayıları eşleşti.';
    }catch(e){
      output.replaceChildren();
      title.textContent=controller.signal.aborted?"Tarama durduruldu":"Tarama tamamlanamadı";
      status.textContent=controller.signal.aborted?'Tarama durduruldu.':(e instanceof TypeError?'Instagram’a erişilemedi. Oturumu ve bağlantını kontrol et.':e.message)+' Sonuç gösterilmedi.';
    }finally{start.hidden=false;bar.hidden=true;start.disabled=false;stop.hidden=true}
  };
})();


