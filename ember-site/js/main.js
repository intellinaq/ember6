// ---------------------------------------------------------------------------
// Mobile nav toggle
// ---------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }
});

// ---------------------------------------------------------------------------
// Language switcher (instant, no reload — see js/i18n-data.js for strings)
// ---------------------------------------------------------------------------
var EMBER_LANGS = {
  en: "English", zh: "\u4e2d\u6587", es: "Espa\u00f1ol", fr: "Fran\u00e7ais", it: "Italiano", ja: "\u65e5\u672c\u8a9e"
};
var EMBER_LANG_CODES = { en: "EN", zh: "CN", es: "ES", fr: "FR", it: "IT", ja: "JP" };

function emberApplyLang(lang) {
  if (typeof EMBER_I18N === 'undefined' || !EMBER_I18N[lang]) return;
  var dict = EMBER_I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.documentElement.setAttribute('lang', lang);
  try { localStorage.setItem('ember-lang', lang); } catch (e) {}
  document.querySelectorAll('.lang-btn').forEach(function (el) {
    el.classList.toggle('active', el.getAttribute('data-lang') === lang);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.lang-btn');
  if (!buttons.length) return;
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      emberApplyLang(btn.getAttribute('data-lang'));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem('ember-lang'); } catch (e) {}
  if (saved && EMBER_LANGS[saved]) emberApplyLang(saved);
});

// ---------------------------------------------------------------------------
// Modal system — every program CTA opens a tailored popup form
// ---------------------------------------------------------------------------
// Shared (translated) configs for the two site-wide CTAs; the rest are
// program-specific and currently English-only, matching their page content.
var EMBER_MODAL_CONFIG = {
  prayer: { i18n: true, en: {
    eyebrow: 'Ember Prayer', title: 'Ask for Prayer',
    desc: "You don't have to carry it alone. Share what's on your heart and a trained volunteer will reach out — always confidential.",
    messageLabel: 'How can we pray for you?', submitLabel: 'Send Prayer Request',
    successTitle: "It's on its way.", successDesc: "Thank you for trusting us with this. Someone from our prayer team will be in touch soon."
  }},
  explore: { i18n: true, en: {
    eyebrow: 'Ember Explore', title: 'Start Exploring',
    desc: "No pressure, no pretending you have it figured out. Tell us a bit about yourself and we'll help you take the next step.",
    messageLabel: "What questions or topics are you curious about? (optional)", submitLabel: 'Send My Info',
    successTitle: "You're in.", successDesc: "Thanks for reaching out — someone from our Explore team will follow up with next steps soon."
  }},
  formation: { en: {
    eyebrow: 'Ember Formation', title: 'Start Growing',
    desc: "Tell us a bit about yourself and where you'd like to grow — we'll point you to the right course or group.",
    messageLabel: "What would you like to grow in? (optional)", submitLabel: 'Start Growing',
    successTitle: "Great first step.", successDesc: "Someone from our Formation team will follow up with course and group options soon."
  }},
  groups: { en: {
    eyebrow: 'Ember Groups', title: 'Find Your People',
    desc: "Tell us a little about yourself and we'll match you with a group that fits your stage of life.",
    messageLabel: "What kind of group are you looking for? (optional)", submitLabel: 'Find My Group',
    successTitle: "You're on the list.", successDesc: "We'll match you with a group and follow up within a few days."
  }},
  academy: { en: {
    eyebrow: 'Ember Academy', title: 'Explore the Academy',
    desc: "Tell us about your goals as a leader and we'll send you the right course details.",
    messageLabel: "What are you hoping to grow in as a leader? (optional)", submitLabel: 'Request Academy Info',
    successTitle: "You're on the list.", successDesc: "Our Academy team will follow up with course details and start dates."
  }},
  serve: { en: {
    eyebrow: 'Ember Serve', title: 'Find an Opportunity',
    desc: "Tell us about your skills and availability and we'll match you with a place to serve.",
    messageLabel: "What skills or interests would you like to bring? (optional)", submitLabel: 'Find an Opportunity',
    successTitle: "Thanks for stepping up.", successDesc: "Our Serve team will follow up with opportunities that fit."
  }},
  global: { en: {
    eyebrow: 'Ember Global', title: 'Explore Global Impact',
    desc: "Tell us a bit about yourself and any causes or regions you're drawn to.",
    messageLabel: "Any particular region or cause you're drawn to? (optional)", submitLabel: 'Explore Global Impact',
    successTitle: "Thank you.", successDesc: "Our Global team will follow up with current partnerships and ways to get involved."
  }},
  next: { en: {
    eyebrow: 'Ember Next', title: 'Explore EMBER Next',
    desc: "Tell us a bit about the teen or young adult joining, and we'll follow up with next steps.",
    messageLabel: "Anything we should know before they join? (optional)", submitLabel: 'Explore EMBER Next',
    successTitle: "You're on the list.", successDesc: "Our Next team will follow up with upcoming dates and details."
  }},
  women: { en: {
    eyebrow: 'Ember Women', title: 'Find Community',
    desc: "Tell us a bit about yourself and we'll connect you with the next gathering.",
    messageLabel: "Anything you'd like us to know before you join? (optional)", submitLabel: 'Find Community',
    successTitle: "Welcome.", successDesc: "Someone from EMBER Women will follow up with the next gathering details."
  }},
  men: { en: {
    eyebrow: 'Ember Men', title: 'Join the Community',
    desc: "Tell us a bit about yourself and we'll connect you with the next gathering.",
    messageLabel: "Anything you'd like us to know before you join? (optional)", submitLabel: 'Join the Community',
    successTitle: "Welcome.", successDesc: "Someone from EMBER Men will follow up with the next gathering details."
  }},
  stories: { en: {
    eyebrow: 'Ember Stories', title: 'Read Their Stories',
    desc: "Want to share your own story, or be the first to know when a new one is posted? Leave your details.",
    messageLabel: "Do you have a story you'd like to share? (optional)", submitLabel: 'Send My Info',
    successTitle: "Thank you.", successDesc: "Our Stories team will be in touch soon."
  }},
  media: { en: {
    eyebrow: 'Ember Media', title: 'Explore EMBER Media',
    desc: "Want early access to new episodes and articles? Leave your details and any topics you'd love us to cover.",
    messageLabel: "What topics would you like us to cover? (optional)", submitLabel: 'Send My Info',
    successTitle: "You're on the list.", successDesc: "Our Media team will keep you posted on new releases."
  }},
  retreats: { en: {
    eyebrow: 'Ember Retreats', title: 'View Upcoming Retreats',
    desc: "Tell us which retreat theme interests you and we'll send you upcoming dates and details.",
    messageLabel: "Which retreat theme interests you most? (optional)", submitLabel: 'Request Retreat Info',
    successTitle: "You're on the list.", successDesc: "Our Retreats team will follow up with upcoming dates."
  }},
  'impact-fund': { en: {
    eyebrow: 'Ember Impact Fund', title: 'Give With Purpose',
    desc: "Tell us a bit about yourself and whether there's a cause you'd like your gift to support.",
    messageLabel: "Is there a cause you'd like your gift to support? (optional)", submitLabel: 'Give With Purpose',
    successTitle: "Thank you for your generosity.", successDesc: "Someone from our Impact Fund team will follow up with giving options."
  }}
};

document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.getElementById('ember-modal-overlay');
  if (!overlay) return;

  var eyebrowEl = overlay.querySelector('.modal-eyebrow');
  var titleEl = overlay.querySelector('.modal-title');
  var descEl = overlay.querySelector('.modal-desc');
  var messageLabelEl = overlay.querySelector('.modal-message-label');
  var submitBtn = overlay.querySelector('.modal-submit');
  var form = overlay.querySelector('.modal-form');
  var successEl = overlay.querySelector('.modal-success');
  var successTitleEl = overlay.querySelector('.modal-success-title');
  var successDescEl = overlay.querySelector('.modal-success-desc');
  var lastFocused = null;

  function currentLang() {
    try { return localStorage.getItem('ember-lang') || 'en'; } catch (e) { return 'en'; }
  }

  function configFor(key) {
    var entry = EMBER_MODAL_CONFIG[key] || EMBER_MODAL_CONFIG.explore;
    if (entry.i18n && typeof EMBER_I18N !== 'undefined') {
      var lang = currentLang();
      var dict = EMBER_I18N[lang] || EMBER_I18N.en;
      var prefix = 'modal_' + key + '_';
      return {
        eyebrow: dict[prefix + 'eyebrow'], title: dict[prefix + 'title'], desc: dict[prefix + 'desc'],
        messageLabel: dict[prefix + 'messageLabel'], submitLabel: dict[prefix + 'submitLabel'],
        successTitle: dict[prefix + 'successTitle'], successDesc: dict[prefix + 'successDesc']
      };
    }
    return entry.en;
  }

  function openModal(key) {
    var cfg = configFor(key);
    eyebrowEl.textContent = cfg.eyebrow;
    titleEl.textContent = cfg.title;
    descEl.textContent = cfg.desc;
    messageLabelEl.textContent = cfg.messageLabel;
    submitBtn.textContent = cfg.submitLabel;
    successTitleEl.textContent = cfg.successTitle;
    successDescEl.textContent = cfg.successDesc;
    form.classList.remove('hide');
    successEl.classList.remove('show');
    form.reset();
    lastFocused = document.activeElement;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    var firstInput = form.querySelector('input');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('[data-modal]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(trigger.getAttribute('data-modal'));
    });
  });

  overlay.querySelectorAll('[data-modal-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // No backend is wired up yet in this starter site — see README for
    // connecting this form to Formspree (or another form service) so
    // submissions actually reach an inbox.
    form.classList.add('hide');
    successEl.classList.add('show');
  });
});

// ---------------------------------------------------------------------------
// 3D tilt on hover for framework tiles, next-step cards, and value cards
// ---------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
  var els = document.querySelectorAll('.framework-item, .card, .value');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--tiltX', (-y * 8).toFixed(2) + 'deg');
        el.style.setProperty('--tiltY', (x * 8).toFixed(2) + 'deg');
      });
      el.addEventListener('mouseleave', function () {
        el.style.setProperty('--tiltX', '0deg');
        el.style.setProperty('--tiltY', '0deg');
      });
    });
  }
});
