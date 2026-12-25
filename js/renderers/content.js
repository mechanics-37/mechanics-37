/* Content renderer: subject dashboard, module pages, mark-as-read. */
function matlabLectureTitle(m){
  return '<span class="matlab-title-en" dir="ltr" lang="en">' + esc(m.navLabel) + '</span>' +
    (m.navLabelAr ? '<span class="matlab-title-ar" dir="rtl" lang="ar">' + esc(m.navLabelAr) + '</span>' : '');
}
var matlabTrainerGuideDismissed = false;
function matlabTrainerGuideToggle(details){
  if(details.open) return;
  matlabTrainerGuideDismissed = true;
  try{ localStorage.setItem("m37:matlab:trainer-guide:v1", "1"); }catch(e){}
}
function matlabTrainerGuide(){
  var dismissed = matlabTrainerGuideDismissed;
  try{ dismissed = dismissed || localStorage.getItem("m37:matlab:trainer-guide:v1")==="1"; }catch(e){}
  return '<section class="matlab-trainer-guide" dir="rtl" lang="ar">' +
    '<details ontoggle="matlabTrainerGuideToggle(this)"' + (dismissed ? '' : ' open') + '>' +
    '<summary>كيف تستخدم تدريبات ماتلاب؟</summary>' +
    '<p>في <a href="#/matlab/trainer">مدرب الأوامر</a> اختار المحاضرات العايز تراجعها:</p>' +
    '<ul>' +
      '<li><strong>اكتب الأمر:</strong> اقرأ المطلوب واكتب الأمر أو كمّل الجزء الناقص.</li>' +
      '<li><strong>ما الناتج؟</strong> اقرأ الكود واختار الناتج المتوقع.</li>' +
      '<li><strong>بطاقات:</strong> حاول تتذكّر الشرح، بعدين اقلب البطاقة وقيّم نفسك.</li>' +
      '<li><strong>اختبار سريع:</strong> اختار الإجابة الصح. <strong>راجع أخطاءك:</strong> ارجع للأوامر الغلطات فيها أكتر من الإجابات الصح أو الحان وقت مراجعتها.</li>' +
      '<li><strong>تقدّمك:</strong> بيتحفظ في المتصفح ده. صدّر ملف نسخة احتياطية واستورده لو غيّرت الجهاز.</li>' +
      '<li><a href="#/matlab/block-names">تدريب أسماء البلوكات · محاضرة ٧</a>: تدريب منفصل تكتب فيه أسماء بلوكات <bdi lang="en">Simulink</bdi>.</li>' +
    '</ul></details></section>';
}
function dashboardView(){
  var p = prog(), ov = overallPct(p);
  var rows = MODULES.map(function(m){
    var lock = matlabLectureLock(m.id);
    if(lock) return '<div class="progress-row"><span class="lbl">' + matlabLectureTitle(m) + '</span><span class="soon-note" dir="rtl" lang="ar">غير متاحة</span></div>';
    if (!moduleHasContent(m)){
      return '<div class="progress-row"><span class="lbl" style="color:var(--muted)">' + matlabLectureTitle(m) + '</span>' +
        '<span class="soon-note" dir="rtl" lang="ar">لم يُنشر محتوى هذه المحاضرة بعد</span></div>';
    }
    var pct = modulePct(m, p);
    return '<div class="progress-row"><span class="lbl">' + matlabLectureTitle(m) + '</span>' +
      '<span class="p-bar"><div style="width:' + pct + '%"></div></span><span class="pct">' + M37UI.pct(pct) + '</span></div>';
  }).join('');
  var cards = MODULES.map(function(m){
    var lock = matlabLectureLock(m.id);
    if(lock) return '<a class="card soon site-lock" href="#/matlab/module/' + m.id + '"><h3 class="matlab-lecture-heading">' + matlabLectureTitle(m) + '</h3><span class="badge wait" lang="ar">غير متاحة</span><div class="desc" dir="rtl" lang="ar">' + lock.note + '.</div></a>';
    var ready = lessonReady(m), qs = qCount(m);
    if (!ready && !qs){
      return '<a class="card soon site-lock" href="#/matlab/module/' + m.id + '"><h3 class="matlab-lecture-heading">' + matlabLectureTitle(m) + '</h3>' +
        '<span class="badge wait">⏳ قريباً</span>' +
        '<div class="desc" dir="rtl">' + esc(m.ar) + '</div></a>';
    }
    return '<a class="card" href="#/matlab/module/' + m.id + '"><h3 class="matlab-lecture-heading">' + matlabLectureTitle(m) + '</h3>' +
      '<span class="badge ' + (ready ? 'ready' : 'wait') + '">' + (ready ? 'الشرح جاهز' : 'الشرح قيد الإعداد') + '</span>' +
      '<span class="badge ' + (qs >= 50 ? 'ready' : 'wait') + '">' + M37UI.questions(qs) + '</span>' +
      '<div class="desc" dir="rtl">' + esc(m.ar) + '</div></a>';
  }).join('');
  return M37UI.hero('تطبيقات الحاسوب (ماتلاب)','Computer Applications · MATLAB','المقرر',M37UI.units(M37CourseMeta.matlabAvailable())+' متاحة من '+M37UI.digits(M37CourseMeta.matlabTotal)) +
    matlabTrainerGuide() +
    '<section dir="rtl"><h2>تقدّم الدراسة في الوحدات المتاحة</h2>' +
    '<div class="progress-row"><span class="lbl"><strong>التقدّم الكلي</strong></span><span class="p-bar"><div style="width:' + ov + '%"></div></span><span class="pct">' + M37UI.pct(ov) + '</span></div>' +
    rows +
    '<p class="note">يُحسب التقدّم من قراءة الشرح وإكمال مجموعات التدريب وأفضل نتيجة في اختبار الوحدة. لا تدخل الوحدات غير المتاحة في النسبة. يُحفظ التقدّم على هذا الجهاز.</p></section>' +
    '<div class="grid">' + cards + '</div>';
}

function moduleView(m){
  var p = prog();
  var readBadge = p.read[m.id] ? '<span class="badge ready">✓ الشرح مقروء</span>' : '';
  var examBest = (p.examBest[m.id] != null) ? '<span class="badge ready">أفضل نتيجة: ' + M37UI.pct(p.examBest[m.id]) + '</span>' : '';
  var attempt = p.examAttempt[m.id];
  var resumeNote = (attempt && Date.now() < attempt.endsAt && attempt.revision === matlabExamRevision(m) && attempt.bank === qCount(m)) ? '<p style="margin-top:8px"><a href="#/matlab/exam/' + m.id + '">استأنف الاختبار الجاري ▶</a></p>' : '';
  var lessonHtml;
  if (m.lessonHtml){ lessonHtml = '<div class="ar lesson-body" dir="rtl" lang="ar">' + wrapTables(m.lessonHtml) + '</div>'; }
  else if (lessonReady(m)){
    lessonHtml = m.lesson.map(function(b){
      if (b.t === 'h') return '<h3>' + esc(b.x) + '</h3>';
      if (b.t === 'p') return '<p>' + esc(b.x) + '</p>';
      if (b.t === 'code') return '<div class="code">' + esc(b.x) + '</div>';
      if (b.t === 'ul') return '<ul>' + b.x.map(function(i){ return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      if (b.t === 'ar') return '<div class="ar ar-box" id="ar-' + b.id + '" dir="rtl" lang="ar">' + esc(b.x) + '</div>' + arToggle('ar-' + b.id);
      return '';
    }).join('');
  } else {
    lessonHtml = '<div class="q-banner">⏳ قريباً — the lecture content lands here as soon as it is sent.</div>';
  }
  return '<nav class="back"><a href="#/matlab">لوحة المقرر</a></nav>' +
    M37UI.hero(m.title,m.navLabelAr,'المحاضرة '+M37UI.digits(m.id),'',null,true)+'<section dir="rtl" lang="ar">' +
    ((readBadge || examBest) ? '<p>' + readBadge + examBest + '</p>' : '') + '<p>' + esc(m.ar) + '</p>' +
    '<div class="m5-module-actions" style="margin-top:14px">' +
    (lessonReady(m) ? '<button type="button" class="btn ghost" id="m5-open-lesson">اقرأ الشرح الكامل</button>' : '') +
    (qCount(m) ? '<a class="btn" href="#/matlab/practice/' + m.id + '">مجموعات التدريب (' + M37UI.digits(Math.ceil(qCount(m)/10)) + ')</a>' +
                 '<a class="btn ghost" href="#/matlab/exam/' + m.id + '">اختبار الوحدة (٥٠ سؤال)</a>'
               : '<span class="note">الاختبار بيفتح بعد ما يكتمل بنك الأسئلة.</span>') +
    '</div>' + (qCount(m) >= 50 ? '<p class="note matlab-exam-notice">مؤقّت الـ٦٠ دقيقة بيبدأ لما تضغط «ابدأ الاختبار». لو عندك محاولة جارية، بتكمل بالوقت المتبقي.</p>' : '') + resumeNote + '</section>' +
    '<section id="m5-lesson" tabindex="-1"><h2 dir="rtl" lang="ar">الشرح</h2>'  + lessonHtml +
    (lessonReady(m) ? markReadHtml(m) : '') + '</section>' + flashcardsHtml(m);
}
function markReadHtml(m){
  var p = prog();
  if (p.read[m.id]) return '<p class="note" style="margin-top:10px">✓ الشرح مقروء</p>';
  return '<button class="btn ghost" id="mark-read" lang="ar" dir="rtl" type="button" style="margin-top:10px">ضع علامة «مقروء» على الشرح</button>';
}
function bindMarkRead(m){
  var jump = document.getElementById('m5-open-lesson');
  if (jump) jump.addEventListener('click', function(){
    var lesson = document.getElementById('m5-lesson');
    if (lesson) { lesson.scrollIntoView({block:'start'}); lesson.focus({preventScroll:true}); }
  });
  var b = document.getElementById('mark-read');
  if (!b) return;
  b.addEventListener('click', function(){
    var p = prog(); p.read[m.id] = true; saveProg(p);
    /* update in place — no re-render, keeps the scroll position */
    var note = document.createElement('p');
    note.className = 'note'; note.style.marginTop = '10px'; note.textContent = '✓ الشرح مقروء';
    b.replaceWith(note);
  });
}
