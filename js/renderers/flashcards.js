/* Flashcards renderer: flip cards. */
function flashcardsHtml(m){
  if (!m.flashcards || !m.flashcards.length) return '';
  var cards = m.flashcards.map(function(fc, i){
    return '<div class="fc" data-i="' + i + '" tabindex="0" role="button"><div class="fc-front">' + esc(fc.front) + '</div><div class="fc-back ar" dir="rtl" lang="ar">' + esc(fc.back) + '</div></div>';
  }).join('');
  return '<section><h2>Flashcards (' + m.flashcards.length + ')</h2><p class="note">Tap a card to flip it.</p><div class="fc-grid">' + cards + '</div></section>';
}
function bindFlashcards(){
  document.querySelectorAll('.fc').forEach(function(el){
    function flip(){ el.classList.toggle('flipped'); }
    el.addEventListener('click', flip);
    el.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); flip(); } });
  });
}

