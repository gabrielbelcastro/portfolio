// Reproduções do portfólio: idioma da faixa e bloqueio de tudo que sairia da página.
// Link externo, window.open e alert viram um aviso com o que o site fazia ali. Nada é enviado.
(function(){
  var lang=null;
  try{ lang=localStorage.getItem('lang'); }catch(e){}
  if(lang!=='pt' && lang!=='en') lang=((navigator.language||'en').toLowerCase().indexOf('pt')===0)?'pt':'en';
  var faixa=document.getElementById('demo-faixa');
  if(lang==='en'){
    faixa.lang='en';
    faixa.querySelectorAll('[data-en]').forEach(function(e){ e.textContent=e.getAttribute('data-en'); });
  }

  var T={
    pt:{ whats:'Aqui o site abria o WhatsApp', comTexto:'Com esta mensagem já escrita:', semTexto:'A conversa com a equipe começava sem mensagem pronta.', insta:'Aqui o site abria o Instagram', mapa:'Aqui o site abria o mapa', mail:'Aqui o site abria o e-mail', fora:'Aqui o site abria outra página', envio:'Aqui o site mandava o pedido de análise para a equipe comercial', nada:'Nesta reprodução nada é enviado.', ok:'Entendi' },
    en:{ whats:'Here the site opened WhatsApp', comTexto:'With this message already written:', semTexto:'The chat with the team started with no message filled in.', insta:'Here the site opened Instagram', mapa:'Here the site opened the map', mail:'Here the site opened the e-mail app', fora:'Here the site opened another page', envio:'Here the site sent the request to the sales team', nada:'In this replica nothing is sent.', ok:'Got it' }
  }[lang];

  function el(tag,texto,classe){ var e=document.createElement(tag); if(texto) e.textContent=texto; if(classe) e.className=classe; return e; }
  function balao(texto){
    var b=el('div','','demo-balao'); b.lang='pt-BR';
    texto.split(/(\*[^*\n]+\*)/).forEach(function(t){
      if(/^\*[^*\n]+\*$/.test(t)) b.appendChild(el('strong',t.slice(1,-1)));
      else b.appendChild(document.createTextNode(t));
    });
    return b;
  }
  function mostra(titulo,frase,mensagem){
    var velho=document.getElementById('demo-dialogo'); if(velho) velho.remove();
    var d=el('dialog'); d.id='demo-dialogo'; d.lang=lang==='pt'?'pt-BR':'en';
    var h=el('h2',titulo); h.id='demo-titulo'; d.setAttribute('aria-labelledby','demo-titulo');
    d.appendChild(h);
    if(frase) d.appendChild(el('p',frase));
    if(mensagem) d.appendChild(balao(mensagem));
    d.appendChild(el('p',T.nada));
    var ok=el('button',T.ok); ok.type='button'; ok.addEventListener('click',function(){ d.close(); }); d.appendChild(ok);
    d.addEventListener('click',function(ev){
      if(ev.target!==d) return;
      var r=d.getBoundingClientRect();
      if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom) d.close();
    });
    d.addEventListener('close',function(){ d.remove(); if(!janela&&ultimo&&document.activeElement===document.body){ ultimo.focus(); ultimo=null; } });
    document.body.appendChild(d);
    d.showModal();
  }
  function explica(endereco){
    var u; try{ u=new URL(endereco,location.href); }catch(e){ return; }
    if(/(^|\.)(wa\.me|whatsapp\.com)$/.test(u.hostname)){
      var m=(u.searchParams.get('text')||'').trim();
      return m?mostra(T.whats,T.comTexto,m):mostra(T.whats,T.semTexto);
    }
    if(/(^|\.)instagram\.com$/.test(u.hostname)) return mostra(T.insta);
    if(/google\.[a-z.]+$|goo\.gl$/.test(u.hostname)) return mostra(T.mapa);
    if(u.protocol==='mailto:') return mostra(T.mail);
    mostra(T.fora);
  }
  function sai(a){ return !/^(https?|javascript):$/.test(a.protocol)||(/^https?:$/.test(a.protocol)&&a.origin!==location.origin); }

  ['click','auxclick'].forEach(function(tipo){
    document.addEventListener(tipo,function(ev){
      if(tipo==='auxclick' && ev.button!==1) return;
      var a=ev.target.closest&&ev.target.closest('a[href]');
      if(!a||!sai(a)) return;
      ev.preventDefault(); explica(a.href);
    },true);
  });
  window.open=function(endereco){ explica(endereco||''); return null; };
  window.alert=function(){ mostra(T.envio); };

  // Teclado: a janela do próprio site prende o foco, e Esc fecha a janela ou o menu do celular.
  var janela=null, volta=null, ultimo=null, parados=[];
  function visivel(e){ return !!e&&e.isConnected&&e.getClientRects().length>0; }
  function prende(d){
    janela=d; volta=document.activeElement;
    for(var n=d;n.parentElement&&n.id!=='root'&&n!==document.body;n=n.parentElement){
      Array.prototype.forEach.call(n.parentElement.children,function(i){ if(i!==n&&!i.inert){ i.inert=true; parados.push(i); } });
    }
    var b=d.querySelector('button'); if(b) b.focus();
  }
  function solta(){
    parados.forEach(function(i){ i.inert=false; }); parados=[]; janela=null;
    // Quem abriu pode ter sumido (item do menu do celular): o foco vai para o primeiro botão visível do cabeçalho.
    ultimo=(volta!==document.body&&visivel(volta))?volta:Array.prototype.filter.call(document.querySelectorAll('header button,nav button'),visivel)[0]; volta=null;
    if(ultimo) ultimo.focus();
  }
  new MutationObserver(function(){
    if(janela&&!janela.isConnected) solta();
    if(!janela){ var d=document.querySelector('#root [role="dialog"][aria-modal="true"]'); if(d) prende(d); }
  }).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('keydown',function(ev){
    if(ev.key!=='Escape'||document.getElementById('demo-dialogo')) return;
    if(janela){ var x=janela.querySelector('button'); if(x) x.click(); return; }
    var m=document.querySelector('header button[aria-expanded="true"],nav button[aria-expanded="true"],.navbar button[aria-expanded="true"]');
    if(m){ m.click(); m.focus(); }
  });
})();
