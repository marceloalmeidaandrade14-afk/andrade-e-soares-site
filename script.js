(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('menu');

  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  var WPP = '5514997826491';
  var wppBtn = document.getElementById('wppBtn');
  if (wppBtn) {
    var msg = 'Olá! Vim pelo site da Andrade & Soares e gostaria de falar com o escritório.';
    wppBtn.href = 'https://wa.me/' + WPP + '?text=' + encodeURIComponent(msg);
  }

  var wppCont = document.getElementById('wppContabil');
  if (wppCont) {
    var msgCont = 'Olá, Maycon! Encontrei o seu contato no site da Andrade & Soares e gostaria de falar sobre assessoria contábil.';
    wppCont.href = 'https://wa.me/5514997146505?text=' + encodeURIComponent(msgCont);
  }

  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  var DESTINO = 'marceloandrade14@hotmail.com';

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
      note.textContent = 'Abrimos seu programa de e-mail com a mensagem pronta. Se nada abrir, escreva direto para ' + DESTINO + '.';
    });
  }
})();
