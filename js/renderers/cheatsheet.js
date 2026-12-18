/* Cheat sheet renderer. */
/* ---------- cheat sheet ---------- */
function cheatsheetView(){
  var notes = [6,7].filter(matlabLectureLock).map(function(id){
    return '<li>المحاضرة ' + (id===6 ? '٦' : '٧') + ': ' + matlabLectureLock(id).note + '.</li>';
  }).join('');
  var rows = CS_SORTED.map(function(c, i){
    if(matlabLectureLock(c.m)) return '';
    return '<tr data-i="' + i + '"><td><code>' + esc(c.cmd) + '</code></td>' +
      '<td><code>' + esc(c.ex) + '</code></td>' +
      '<td class="ar" dir="rtl" lang="ar">' + esc(c.ar) + '</td><td style="white-space:nowrap;color:var(--muted);font-size:.78rem">M' + c.m + '</td></tr>';
  }).join('');
  return '<nav class="back"><a href="#/matlab">← Dashboard</a></nav>' +
    '<section><h2>MATLAB Command Cheat Sheet</h2>' +
    (notes ? '<ul class="note" dir="rtl" lang="ar">' + notes + '</ul>' : '') +
    '<input class="cs-search" id="cs-q" type="search" placeholder="Search a command or topic… / ابحث عن أمر…">' +
    '<div class="cs-wrap"><table class="cs-table"><thead><tr><th>Command</th><th>Example</th><th class="ar">الشرح</th><th>Module</th></tr></thead>' +
    '<tbody id="cs-body">' + rows + '</tbody></table></div>' +
    '<p class="note" style="margin-top:10px">Grows with every lecture.</p></section>';
}
function bindCheatsheet(){
  var q = document.getElementById('cs-q');
  if (!q) return;
  q.addEventListener('input', function(){
    var needle = q.value.trim().toLowerCase();
    document.querySelectorAll('#cs-body tr').forEach(function(tr){
      var c = CS_SORTED[parseInt(tr.getAttribute('data-i'), 10)];
      var hay = (c.cmd + ' ' + c.ex + ' ' + c.ar).toLowerCase();
      tr.style.display = (!needle || hay.indexOf(needle) >= 0) ? '' : 'none';
    });
  });
}
