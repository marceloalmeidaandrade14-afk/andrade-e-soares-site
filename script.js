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

  /* Formulário: monta a mensagem e entrega por WhatsApp (principal) ou e-mail.
     Antes ele abria só o programa de e-mail (mailto), o que perdia a mensagem de
     quem usa Gmail no navegador. Testado em 15/12/2026: o FormSubmit está atrás
     de desafio do Cloudflare (HTTP 403) e o Web3Forms exigiria conta/chave, então
     nada disso foi usado. Aqui não há dependência de terceiro: o visitante fecha o
     envio pelo WhatsApp, que sempre funciona, ou pelo e-mail do escritório.
     O bloco de escolha é criado aqui, sem precisar alterar o HTML. */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  var DESTINO = 'contato@andradeesoares.adv.br';

  function estiloDoBloco() {
    if (document.getElementById('estilo-form-acoes')) return;
    var st = document.createElement('style');
    st.id = 'estilo-form-acoes';
    st.textContent = [
      '.form-acoes{margin-top:18px;padding:18px 18px 14px;',
      'border:1px solid rgba(176,141,87,.45);border-radius:4px;background:rgba(176,141,87,.06);}',
      '.form-acoes[hidden]{display:none;}',
      '.form-acoes-titulo{font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;',
      'color:#16313A;margin:0 0 12px;}',
      '.form-acoes .btn{margin-bottom:8px;}',
      '.form-acoes .btn:last-of-type{margin-bottom:0;}',
      '.form-acoes-obs{font-size:.76rem;color:#6B6B6B;margin:10px 0 0;line-height:1.5;}'
    ].join('');
    document.head.appendChild(st);
  }

  function blocoDeEnvio() {
    var el = document.getElementById('formAcoes');
    if (el) return el;
    estiloDoBloco();
    el = document.createElement('div');
    el.id = 'formAcoes';
    el.className = 'form-acoes';
    el.hidden = true;
    el.innerHTML =
      '<p class="form-acoes-titulo">Sua mensagem está pronta. Escolha como enviar:</p>' +
      '<a id="acaoWhats" class="btn btn-primary btn-full" href="#" target="_blank" rel="noopener">Enviar pelo WhatsApp (mais rápido)</a>' +
      '<a id="acaoEmail" class="btn btn-outline btn-full" href="#">Enviar por e-mail</a>' +
      '<p class="form-acoes-obs">O WhatsApp abre com a mensagem já escrita — basta tocar em enviar.</p>';
    var botao = form.querySelector('button[type="submit"]');
    if (botao && botao.parentNode) botao.parentNode.insertBefore(el, botao.nextSibling);
    else form.appendChild(el);
    return el;
  }

  function aviso(texto, erro) {
    if (!note) return;
    note.className = 'form-note' + (erro ? '' : ' ok');
    note.textContent = texto;
    note.style.color = erro ? '#B4564B' : '';
  }

  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var nome = form.nome.value.trim();
      var email = form.email.value.trim();
      var tel = form.telefone.value.trim();
      var assunto = form.assunto.value;
      var texto = form.mensagem.value.trim();

      if (!nome || !email || !texto) {
        aviso('Preencha nome, e-mail e mensagem para continuar.', true);
        return;
      }
      var lgpd = document.getElementById('lgpd');
      if (lgpd && !lgpd.checked) {
        aviso('É necessário autorizar o contato para enviar a mensagem.', true);
        return;
      }

      var corpo = 'Nome: ' + nome + '\n' +
        'E-mail: ' + email + '\n' +
        (tel ? 'Telefone: ' + tel + '\n' : '') +
        'Assunto: ' + assunto + '\n\n' + texto;

      var assuntoEmail = '[Site] ' + assunto + ' — ' + nome;
      var painel = blocoDeEnvio();

      var wpp = painel.querySelector('#acaoWhats');
      var mail = painel.querySelector('#acaoEmail');
      if (wpp) wpp.href = 'https://wa.me/' + WPP_MARCELO +
        '?text=' + encodeURIComponent('Olá! Vim pelo site da Andrade & Soares.\n\n' + corpo);
      if (mail) mail.href = 'mailto:' + DESTINO +
        '?subject=' + encodeURIComponent(assuntoEmail) +
        '&body=' + encodeURIComponent(corpo);

      painel.hidden = false;
      if (painel.scrollIntoView) painel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      aviso('', false);
    });
  }
})();
