/* Popup das tecnologias */
(function(){
  var doc=document,pop=doc.getElementById('pop');if(!pop)return;
  var box=pop.querySelector('.pop-box'),last=null;
  function q(el,s){var x=el.querySelector(s);return x?x.textContent:'';}
  function open(card){
    last=card;
    var media=pop.querySelector('.pop-media');media.innerHTML='';
    var fig=card.querySelector('.tframe');if(fig){media.appendChild(fig.cloneNode(true));}
    pop.querySelector('.tag').textContent=q(card,'.tag');
    pop.querySelector('#pop-t').textContent=q(card,'h3');
    pop.querySelector('.pop-ind').textContent=q(card,'.x-row p');
    pop.querySelector('.pop-ben').textContent=q(card,'.x-benefit');
    pop.querySelector('.pop-como').textContent=q(card,'.x-como');
    pop.querySelector('.pop-wa').href=card.dataset.wa;
    pop.classList.add('open');pop.setAttribute('aria-hidden','false');
    doc.documentElement.style.overflow='hidden';
    box.scrollTop=0;pop.querySelector('.pop-x').focus({preventScroll:true});
  }
  function close(){
    pop.classList.remove('open');pop.setAttribute('aria-hidden','true');
    doc.documentElement.style.overflow='';
    if(last)last.focus({preventScroll:true});
  }
  doc.querySelectorAll('.tcard.x').forEach(function(card){
    card.addEventListener('click',function(){
      var tr=card.closest('.track');if(tr&&tr.classList.contains('drag'))return;
      card.classList.add('on');open(card);
    });
    card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(card);}});
  });
  pop.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',close);});
  doc.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('open'))close();});
})();
