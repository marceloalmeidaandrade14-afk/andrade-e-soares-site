/* ============================================================
   Andrade & Soares — scripts do site
   ============================================================ */
(function () {
  'use strict';

  /* Abrir no topo quando a visita vem de fora.
     O Google indexa os atalhos internos (#contato, #areas) e, ao clicar num deles,
     abria a página no meio. Âncora só é respeitada quando o clique é interno. */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function veioDeFora() {
    try {
      return document.referrer.indexOf(window.location.origin) !== 0;
    } catch (e) {
      return true;
    }
  }

  if (window.location.hash && veioDeFora()) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) {}
    window.scrollTo(0, 0);
  } else if (!window.location.hash) {
    window.scrollTo(0, 0);
  }

  window.addEventListener('pageshow', function (e) {
    if (e.persisted && !window.location.hash) window.scrollTo(0, 0);
  });

  var header = document.querySelector('.site-header');
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('menu');

  /* Cabeçalho: fundo sólido ao rolar */
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* Revelação suave das seções */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i, 5) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Ano corrente no rodapé */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* WhatsApp — um botão para cada sócio, ambos com a mesma mensagem */
  var WPP_MARCELO = '5514997826491';
  var WPP_VIRGINIA = '5514996800971';
  var msgWpp = 'Olá! Vim pelo site da Andrade & Soares e gostaria de falar com o escritório.';

  var wppBtn = document.getElementById('wppBtn');
  if (wppBtn) {
    wppBtn.href = 'https://wa.me/' + WPP_MARCELO + '?text=' + encodeURIComponent(msgWpp);
  }
  var wppBtnDois = document.getElementById('wppBtnDois');
  if (wppBtnDois) {
    wppBtnDois.href = 'https://wa.me/' + WPP_VIRGINIA + '?text=' + encodeURIComponent(msgWpp);
  }

  /* WhatsApp da assessoria contábil */
  var wppCont = document.getElementById('wppContabil');
  if (wppCont) {
    var msgCont = 'Olá, Maycon! Encontrei o seu contato no site da Andrade & Soares e gostaria de falar sobre assessoria contábil.';
    wppCont.href = 'https://wa.me/5514997146505?text=' + encodeURIComponent(msgCont);
  }

  /* Formulário: compõe a mensagem e abre o programa de e-mail */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  var DESTINO = 'marceloandrade14@hotmail.com,virginiachechi@gmail.com';

  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var nome = form.nome.value.trim();
      var email = form.email.value.trim();
      var tel = form.telefone.value.trim();
      var assunto = form.assunto.value;
      var texto = form.mensagem.value.trim();

      if (!nome || !email || !texto) {
        note.className = 'form-note';
        note.textContent = 'Preencha nome, e-mail e mensagem para continuar.';
        note.style.color = '#B4564B';
        return;
      }
      if (!document.getElementById('lgpd').checked) {
        note.className = 'form-note';
        note.textContent = 'É necessário autorizar o contato para enviar a mensagem.';
        note.style.color = '#B4564B';
        return;
      }

      var corpo = [
        'Nome: ' + nome,
        'E-mail: ' + email,
        tel ? 'Telefone: ' + tel : '',
        'Assunto: ' + assunto,
        '',
        texto,
        '',
        '---',
        'Mensagem enviada pelo site andradeesoares.adv.br'
      ].filter(Boolean).join('\r\n');

      var link = 'mailto:' + DESTINO +
        '?subject=' + encodeURIComponent('[Site] ' + assunto + ' — ' + nome) +
        '&body=' + encodeURIComponent(corpo);

      window.location.href = link;

      note.className = 'form-note ok';
      note.textContent = 'Abrimos seu programa de e-mail com a mensagem pronta, endereçada ao Dr. Marcelo e à Dra. Virgínia. Se nada abrir, escreva para marceloandrade14@hotmail.com e virginiachechi@gmail.com.';
    });
  }
})();
