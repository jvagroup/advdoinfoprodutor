// Envio por e-mail: abre o programa de e-mail do visitante com as respostas do formulário.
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
    location.href='mailto:contato@advdoinfoprodutor.com.br?subject='+encodeURIComponent(f.dataset.assunto)+'&body='+encodeURIComponent(linhas.join('\n'));
  });
});
