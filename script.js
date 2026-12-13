(function(){
  document.documentElement.classList.add('js');
  var $=function(s,r){return (r||document).querySelector(s);};
  var ORD=["pronto","proposta","obra","dele","fazer"];
  function chip(s){return '<span class="chip s-'+s+'">'+ROTULO[s]+'</span>';}

  /* estado de uma etapa = o mais "vivo" dos entregáveis; pronto só se todos prontos */
  function estadoEtapa(e){
    var ss=e.ent.map(function(x){return x.s;});
    if(ss.every(function(s){return s==="pronto";})) return "pronto";
    if(ss.every(function(s){return s==="fazer";})) return "fazer";
    if(ss.indexOf("proposta")>=0) return "proposta";
    if(ss.indexOf("obra")>=0) return "obra";
    if(ss.indexOf("dele")>=0) return "dele";
    return "obra";
  }
  var ROT_ET={pronto:"Pronto",proposta:"Tem proposta pra validar",obra:"Em construção",dele:"Com o Alcides",fazer:"A fazer"};

  /* semana */
  function li(x){return '<li>'+chip(x.s)+'<div>'+x.t+(x.d?'<small>'+x.d+'</small>':'')+'</div></li>';}
  $('#sem-alcides').innerHTML=SEMANA.alcides.map(li).join('');
  $('#sem-nos').innerHTML=SEMANA.nos.map(li).join('');

  /* trilha do topo */
  var i=0;
  $('#trilha').innerHTML=FASES.map(function(f){
    var tot=0,andou=0;
    f.etapas.forEach(function(e){e.ent.forEach(function(x){tot++;if(x.s==="pronto")andou+=1;else if(x.s==="proposta")andou+=.6;else if(x.s==="obra"||x.s==="dele")andou+=.25;});});
    var pct=Math.round(andou/tot*100);
    return '<div class="fase-t"><div class="nm">Fase '+f.n+'. '+f.nome+'<span>'+f.estado+'</span></div><div class="barra"><i style="--pct:'+pct+'%"></i></div><div class="pontos">'+
      f.etapas.map(function(e){i++;return '<a class="ponto s-'+estadoEtapa(e)+'" style="--i:'+i+'" href="#etapa-'+e.n+'" title="'+e.t+'" aria-label="Etapa '+e.n+', '+e.t+'">'+e.n+'</a>';}).join('')+'</div></div>';
  }).join('');
  $('#legenda').innerHTML=ORD.map(function(s){return '<span><i style="background:var(--'+s+')"></i>'+ROT_ET[s]+'</span>';}).join('');

  /* fases e etapas */
  $('#fases').innerHTML=FASES.map(function(f){
    var tot=0,pr=0;f.etapas.forEach(function(e){e.ent.forEach(function(x){tot++;if(x.s==="pronto")pr++;});});
    return '<section class="fase" id="fase-'+f.n+'"><div class="fase-cab"><h2>Fase '+f.n+'. '+f.nome+'</h2><span class="cont">'+f.estado+' · '+pr+' de '+tot+' entregáveis prontos</span></div>'+
      f.etapas.map(function(e){
        var st=estadoEtapa(e);
        return '<article class="etapa rev'+(e.aberta?' aberta':'')+'" id="etapa-'+e.n+'"><button class="et-cab" type="button" aria-expanded="'+(e.aberta?'true':'false')+'"><span class="n bg-'+st+'">'+e.n+'</span><span class="t"><b>'+e.t+'</b><span>'+e.d+'</span></span><span class="chip s-'+st+'">'+ROT_ET[st]+'</span><span class="seta"></span></button><div class="et-corpo"><div><div class="entregas">'+
          e.ent.map(function(x){
            return '<div class="ent"><div class="ent-cab"><b>'+x.t+'</b>'+chip(x.s)+'</div>'+(x.nota?'<p class="nota">'+x.nota+'</p>':'')+(x.html?'<div class="bloco">'+x.html+'</div>':'')+(x.marca?'<div class="bloco" data-marca></div>':'')+'</div>';
          }).join('')+'</div></div></div></article>';
      }).join('')+'</section>';
  }).join('');

  document.querySelectorAll('.et-cab').forEach(function(b){
    b.addEventListener('click',function(){
      var a=b.parentNode.classList.toggle('aberta');
      b.setAttribute('aria-expanded',a?'true':'false');
    });
  });
  function abre(h){
    var m=/^#etapa-(\d+)$/.exec(h||'');if(!m)return;
    var el=document.getElementById('etapa-'+m[1]);
    if(el){el.classList.add('aberta');$('.et-cab',el).setAttribute('aria-expanded','true');}
  }
  document.querySelectorAll('.ponto').forEach(function(p){p.addEventListener('click',function(){abre(p.getAttribute('href'));});});
  abre(location.hash);

  /* marca */
  var alvo=$('[data-marca]');
  /* logos marcados com previa só aparecem com ?previa no endereço, até o Thiago aprovar */
  if(!/[?&]previa/.test(location.search))LOGOS=LOGOS.filter(function(L){return !L.previa;});
  if(alvo){
    alvo.appendChild($('#tpl-marca').content.cloneNode(true));
    var est={logo:1,pal:3};
    try{var sv=JSON.parse(localStorage.getItem('am-marca-r4')||'null');if(sv&&sv.logo&&sv.pal)est=sv;}catch(e){}
    var q=/[#&]logo=(\d+)&cor=(\d)/.exec(location.hash);if(q){est.logo=+q[1];est.pal=+q[2];}
    function achaL(id){for(var k=0;k<LOGOS.length;k++)if(LOGOS[k].id===id)return LOGOS[k];return null;}
    if(!achaL(est.logo))est.logo=LOGOS[0].id;if(!PALETAS[est.pal-1])est.pal=3;
    var palco=$('#palco');
    var reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    function poeLogo(el,L,tipo){
      el.style.setProperty('--u','url(assets/'+L.arq+'-'+tipo+'.svg)');
      var r=tipo==='logo'?L.rl:L.rs;el.style.setProperty('--r',String(r));
      el.classList.toggle('medio',tipo==='logo'&&r<3.5&&r>=2);el.classList.toggle('alto',tipo==='logo'&&r<2);
    }
    var grupos=[];LOGOS.forEach(function(L){if(grupos.indexOf(L.g)<0)grupos.push(L.g);});
    $('#bt-logo').innerHTML=grupos.map(function(g){return '<div class="grp"><span class="rot">'+g+'</span><div class="bts">'+LOGOS.filter(function(L){return L.g===g;}).map(function(L){return '<button type="button" data-l="'+L.id+'">'+L.nome+'</button>';}).join('')+'</div></div>';}).join('');
    $('#bt-pal').innerHTML=PALETAS.map(function(P){return '<button type="button" data-p="'+P.id+'"><span class="dots"><i style="background:'+P.cor+'"></i><i style="background:'+P.ac+'"></i><i style="background:'+P.bg+'"></i></span>'+P.nome+'</button>';}).join('');
    function grade(){var P=PALETAS[est.pal-1];$('#grade').innerHTML=LOGOS.map(function(L){
      return '<button type="button" data-l="'+L.id+'" data-p="'+P.id+'" class="'+(L.id===est.logo?'on':'')+'" style="background:'+P.cor+';color:'+P.bg+'" aria-label="Logo '+L.nome+'"><span class="lg" style="--u:url(assets/'+L.arq+'-logo.svg);--r:'+L.rl+'"></span><em>'+L.nome+'</em></button>';
    }).join('');}
    $('#bio').textContent=TEXTOS.bio;$('#fx1').textContent=TEXTOS.fx1;$('#fx2').textContent=TEXTOS.fx2;$('#fx3').textContent=TEXTOS.fx3;

    function pinta(){
      var L=achaL(est.logo),P=PALETAS[est.pal-1];
      palco.style.setProperty('--m-bg',P.bg);palco.style.setProperty('--m-cor',P.cor);palco.style.setProperty('--m-ac',P.ac);palco.style.setProperty('--m-sv',P.sv);palco.style.setProperty('--m-tx',P.tx);
      palco.style.setProperty('--m-ft',L.fonte==='sans'?"'Figtree',sans-serif":"'Newsreader',serif");
      palco.querySelectorAll('.lg').forEach(function(el){poeLogo(el,L,el.getAttribute('data-lg'));});
      $('#pq-logo').innerHTML=L.pq;$('#pq-pal').innerHTML=P.pq;
      $('#amostras').innerHTML=[["Principal",P.cor,P.bg],["Destaque",P.ac,"#fff"],["Fundo",P.bg,P.cor],["Apoio",P.sv,P.tx]].map(function(a){return '<div style="background:'+a[1]+';color:'+a[2]+'">'+a[0]+'<small>'+a[1]+'</small></div>';}).join('');
      document.querySelectorAll('#bt-logo button').forEach(function(b){b.classList.toggle('on',+b.dataset.l===est.logo);});
      document.querySelectorAll('#bt-pal button').forEach(function(b){b.classList.toggle('on',+b.dataset.p===est.pal);});
      try{history.replaceState(null,'','#logo='+est.logo+'&cor='+est.pal);}catch(e){}
      grade();
      try{localStorage.setItem('am-marca-r4',JSON.stringify(est));}catch(e){}
    }
    function troca(k,v,rola){
      if(est[k]===v&&!rola)return;
      if(typeof k==='object'){est.logo=k.logo;est.pal=k.pal;}else est[k]=v;
      if(reduz){pinta();}
      else{palco.classList.add('troca');setTimeout(function(){pinta();palco.classList.remove('troca');},200);}
      if(rola){var c=$('#ctl');window.scrollTo({top:c.getBoundingClientRect().top+window.scrollY-10,behavior:reduz?'auto':'smooth'});}
    }
    $('#bt-logo').addEventListener('click',function(e){var b=e.target.closest('button');if(b)troca('logo',+b.dataset.l);});
    $('#bt-pal').addEventListener('click',function(e){var b=e.target.closest('button');if(b)troca('pal',+b.dataset.p);});
    $('#grade').addEventListener('click',function(e){var b=e.target.closest('button');if(b)troca({logo:+b.dataset.l,pal:+b.dataset.p},null,true);});
    pinta();
    if(q){var m3=document.getElementById('etapa-3');m3.classList.add('aberta');setTimeout(function(){$('#marca').scrollIntoView();},60);}
  }

  /* entrada ao rolar */
  var revs=document.querySelectorAll('.rev');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.04});
    revs.forEach(function(r,k){r.style.setProperty('--rd',(k%3)*0.06+'s');io.observe(r);});
  }else revs.forEach(function(r){r.classList.add('vis');});
})();
