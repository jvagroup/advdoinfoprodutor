// Formulário da reunião inicial: preenche o perfil e o tema vindos do botão
// e envia por e-mail. Se o e-mail não abrir, mostra o texto pronto para copiar.
(function(){
  var p=new URLSearchParams(location.search);
  document.querySelectorAll('form[data-mailto] select').forEach(function(sel){
    var nome=sel.getAttribute('name'); var v=nome&&p.get(nome);
    if(!v) return;
    for(var i=0;i<sel.options.length;i++){ if(sel.options[i].text===v){ sel.selectedIndex=i; break; } }
  });
  document.querySelectorAll('form[data-mailto]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity()) return;
      var linhas=[];
      f.querySelectorAll('label').forEach(function(l){
        var c=l.querySelector('input:not([type=checkbox]),select,textarea');
        if(c){ linhas.push((l.childNodes[0].textContent||'').trim()+': '+c.value); }
        var k=l.querySelector('input[type=checkbox]');
        if(k){ linhas.push((k.checked?'[x] ':'[ ] ')+l.textContent.trim()); }
      });
      var texto=linhas.join('\n');
      location.href='mailto:contato@advdoinfoprodutor.com.br?subject='+encodeURIComponent(f.dataset.assunto)+'&body='+encodeURIComponent(texto);
      var alt=f.querySelector('.envio-alt');
      if(alt){
        alt.querySelector('textarea').value='Assunto: '+f.dataset.assunto+'\n\n'+texto;
        setTimeout(function(){ alt.classList.add('ativo'); }, 900);
      }
    });
    var b=f.querySelector('[data-copiar]');
    if(b) b.addEventListener('click',function(){
      var t=f.querySelector('.envio-alt textarea'); t.select();
      (navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(function(){ b.textContent='Texto copiado'; },function(){ document.execCommand('copy'); b.textContent='Texto copiado'; });
    });
  });
})();
// Novidades por e-mail: abre o e-mail com o pedido de inscrição.
document.querySelectorAll('form[data-news]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault(); if(!f.reportValidity()) return;
    var em=f.querySelector('input[type=email]').value;
    location.href='mailto:contato@advdoinfoprodutor.com.br?subject='+encodeURIComponent('Quero receber as novidades por e-mail')+'&body='+encodeURIComponent('Quero receber os resumos quando uma norma mudar para o mercado digital.\nE-mail: '+em);
  });
});
