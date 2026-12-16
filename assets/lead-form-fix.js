/* Lead form: retry/close after a send error, close on backdrop, 16px fields on phones. */
(function () {
  function t() {
    var l = (document.documentElement.lang || 'ru').slice(0, 2);
    if (l === 'tr') return { retry: 'Tekrar dene', close: 'Kapat' };
    if (l === 'en') return { retry: 'Try again', close: 'Close' };
    return { retry: 'Повторить', close: 'Закрыть' };
  }
  function resetBtn() {
    var btn = document.getElementById('leadSubmitBtn');
    var consent = document.getElementById('leadConsent');
    if (!btn) return;
    btn.dataset.sending = 'false';
    btn.disabled = consent ? !consent.checked : false;
  }
  function init() {
    var modal = document.getElementById('leadFormModal');
    var err = document.getElementById('leadFormError');
    if (!modal || !err) return;
    var style = document.createElement('style');
    style.textContent = '@media (pointer:coarse){.lang-btn{min-height:44px;min-width:44px}.btn-hamburger{width:44px!important;height:44px!important}}' +
      '#leadFormModal input:not([type=checkbox]),#leadFormModal textarea{font-size:16px!important}' +
      '#leadFormError .lf-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}' +
      '#leadFormError .lf-actions button{min-height:44px}';
    document.head.appendChild(style);
    if (!err.querySelector('.lf-actions')) {
      var s = t();
      var box = document.createElement('div');
      box.className = 'lf-actions';
      var retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'pricing-btn pricing-btn-secondary'; retry.textContent = s.retry;
      retry.style.width = 'auto'; retry.style.padding = '12px 20px';
      retry.addEventListener('click', function () {
        err.style.display = 'none';
        var step = document.getElementById('leadFormStep1');
        if (step) step.style.display = 'block';
        resetBtn();
        var name = document.getElementById('leadName');
        if (name) name.focus();
      });
      var close = document.createElement('button');
      close.type = 'button'; close.className = 'pricing-btn pricing-btn-secondary'; close.textContent = s.close;
      close.style.width = 'auto'; close.style.padding = '12px 20px';
      close.addEventListener('click', function () {
        resetBtn();
        if (typeof closeLeadForm === 'function') closeLeadForm();
        else { modal.style.display = 'none'; document.body.style.overflow = ''; }
      });
      box.appendChild(retry); box.appendChild(close);
      err.appendChild(box);
    }
    new MutationObserver(function () {
      if (err.style.display === 'block') resetBtn();
    }).observe(err, { attributes: true, attributeFilter: ['style'] });
    modal.addEventListener('click', function (e) {
      if (e.target === modal && typeof closeLeadForm === 'function') closeLeadForm();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
