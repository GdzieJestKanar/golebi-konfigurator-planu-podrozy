(() => {
  const box = document.getElementById('budzet');
  if (!box) return;
  const osoby = box.querySelector('input');
  const suma = Array.from(box.querySelectorAll('[data-suma]'));
  const wynik = box.querySelector('[role=status]');
  const zl = n => (n / 100).toLocaleString('pl-PL', {style:'currency', currency:'PLN'});
  function licz() {
    const koszty = suma.map((td, i) => {
      const pola = Array.from(box.querySelectorAll('[data-opcja="' + i + '"]'));
      td.textContent = '';
      if (!osoby.validity.valid || pola.some(p => !p.validity.valid)) return null;
      const razem = pola.reduce((s, p) => s + Math.round(Number(p.value) * 100), 0);
      td.textContent = zl(razem) + ' / ' + zl(razem / Number(osoby.value));
      return razem;
    });
    if (koszty.includes(null)) {
      wynik.textContent = 'Podaj liczbę osób i cenę podstawową każdej opcji. Sprawdź zaznaczone pola.';
      return;
    }
    const min = Math.min(...koszty);
    const najlepsze = suma.filter((_, i) => koszty[i] === min).map(td => td.dataset.suma);
    wynik.textContent = najlepsze.length === suma.length ? 'Wszystkie opcje kosztują tyle samo.' :
      'Najtaniej dla całej grupy wypada ' + najlepsze.join(', ') + '. Różnica względem najdroższej opcji wynosi ' + zl(Math.max(...koszty) - min) + '.';
  }
  box.addEventListener('input', licz);
  licz();
  box.hidden = false;
})();