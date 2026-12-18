/* MATLAB subject (تطبيقات الحاسوب) — self-describing data module.
   sections: dynamic tabs rendered by js/app.js; adding/removing a section here changes the nav without touching core code.
   Content files: data/subjects/matlab/module1..4.js (HUB_MODULE_n globals, preserved verbatim). */
window.M37_SUBJECT_MATLAB = {
  id: "matlab",
  title: "تطبيقات الحاسوب (ماتلاب)",
  enTitle: "Computer Applications — MATLAB",
  sections: [
    { id: "dashboard",  title: "لوحة المقرر",       type: "dashboard" },
    { id: "modules",    title: "الوحدات",  type: "modules" },
    { id: "quiz",       title: "مركز الاختبارات",     type: "exam-center" },
    { id: "cheatsheet", title: "ملخص الأوامر",     type: "cheatsheet" },
    { id: "trainer",    title: "مدرب الأوامر",   type: "custom" },
    { id: "block-names", title: "تدريب أسماء البلوكات · محاضرة ٧", type: "block-practice" }
  ],
  /* overall % of this subject's available content finished (lesson read + practice sets + exam),
     the same metric as the hub dashboard tracker; the batch home reads this hook per open subject. */
  progress: function(){
    try{ return overallPct(prog()); }catch(e){ return null; }
  }
};
/* Khartoum midnight = 22:00 UTC the preceding day for both 2026 releases. */
var MATLAB_RELEASES = {
  6: {at: Date.parse("2026-12-19T22:00:00Z"), note:"بتتفتح يوم الأحد ٢٠ ديسمبر ٢٠٢٦"},
  7: {at: Date.parse("2026-12-26T22:00:00Z"), note:"بتتفتح يوم الأحد ٢٧ ديسمبر ٢٠٢٦"}
};
function matlabLectureLock(id){
  var release = MATLAB_RELEASES[id];
  return release && Date.now()<release.at ? release : null;
}
function matlabLockView(id, title, message){
  return '<nav class="back"><a href="#/matlab">لوحة المقرر</a></nav>' +
    '<section class="matlab-locked-page" dir="rtl" lang="ar"><h2>' + title + '</h2>' +
    '<p class="q-banner"><strong>مقفولة حالياً.</strong> ' + (message || matlabLectureLock(id).note) + '.</p></section>';
}
var MODULES = [
 {id:1, navLabel:"Lecture 1: MATLAB Fundamentals & Matrix Basics", navLabelAr:"الوحدة 1: أساسيات MATLAB والمصفوفات", examRevision:"coverage-v1-20261217", title:"MATLAB Fundamentals & Matrix Basics", lecture:"Lecture 1",
  desc:"MATLAB environment, vectors, matrices, and the core difference between algebraic multiplication (*) and element-wise operations (.* ./ .^).",
  ar:"بيئة ماتلاب، المتجهات والمصفوفات، والفرق الجوهري بين الضرب الجبري (*) والضرب العنصري (.* ./ .^).",
  lesson:[], questions:[]},
 {id:2, navLabel:"Lecture 2: Built-in Functions & Polynomial Mechanics", navLabelAr:"الوحدة 2: الدوال الجاهزة وكثيرات الحدود", examRevision:"coverage-v1-20261217", title:"Built-in Functions & Polynomial Mechanics", lecture:"Lecture 2",
  desc:"Display formats (format), complex numbers, rounding functions (fix, floor), and polynomials (polyval, roots, conv, deconv).",
  ar:"صيغ العرض (format)، الأعداد المركبة، دوال التقريب (fix, floor)، وكثيرات الحدود (polyval, roots, conv, deconv).",
  lesson:[], questions:[]},
 {id:3, examTopicQuota:{topic:"specialized-plots", min:10, max:12}, navLabel:"Lecture 3: Advanced Matrices, Linear Systems & 2D Plotting", navLabelAr:"الوحدة 3: المصفوفات والأنظمة الخطية والرسم ثنائي الأبعاد", examRevision:"coverage-v1-20261217", title:"Advanced Matrices, Linear Systems & 2D Plotting", lecture:"Lecture 3",
  desc:"Matrix functions (tril, triu, flipud, fliplr, inv, find), solving linear systems (A\\B), and 2D plotting (plot, axis, labels, plotting functions).",
  ar:"دوال المصفوفات (tril, triu, flipud, fliplr, inv, find)، حل أنظمة المعادلات الخطية (A\\B)، والرسم ثنائي الأبعاد (plot, axis, ودوال الرسم المتخصصة).",
  lesson:[], questions:[]},
 {id:4, navLabel:"Lecture 4: MATLAB Programming: M-Files & Custom Functions", navLabelAr:"الوحدة 4: البرمجة بملفات M والدوال", examRevision:"coverage-v1-20261217", title:"MATLAB Programming: M-Files & Custom Functions", lecture:"Lecture 4",
  desc:"Creating and running M-files, comments, input and disp, user-defined functions with multiple inputs and outputs, and local variable scope.",
  ar:"إنشاء وتشغيل ملفات M، التعليقات، input و disp، الدوال المعرّفة بواسطة المستخدم بمداخل ومخارج متعددة، ونطاق المتغيرات المحلية.",
  lesson:[], questions:[]},
 {id:5, navLabel:"Lecture 5: Program Control Flow & Algorithm Flowcharts", navLabelAr:"الوحدة 5: التحكم في سير البرنامج والمخططات الانسيابية", title:"Program Control Flow & Algorithm Flowcharts", lecture:"Lecture 5",
  desc:"Conditional statements (if-else), loops (for, while), and flowchart design and analysis.",
  ar:"الجمل الشرطية (if-else)، حلقات التكرار (for, while)، وتصميم وتحليل المخططات الانسيابية (Flowcharts).",
  lesson:[], questions:[]},
 {id:6, examRevision:"coverage-v1-20261217", navLabel:"Lecture 6: Symbolic Mathematics Toolbox & Algebraic Calculus", navLabelAr:"الوحدة 6: الرياضيات الرمزية والتفاضل والتكامل", title:"Symbolic Mathematics Toolbox & Algebraic Calculus", lecture:"Lecture 6",
  desc:"Symbolic variables (syms), expansion and factoring (expand, factor, simplify), symbolic calculus (diff, int), and solving equations (solve).",
  ar:"المتغيرات الرمزية (syms)، التبسيط والتفكيك (expand, factor, simplify)، التفاضل والتكامل الرمزي (diff, int)، وحل المعادلات رمزياً (solve).",
  lesson:[], questions:[]},
 {id:7, examRevision:"coverage-v1-20261217", navLabel:"Lecture 7: Simulink & Dynamic Systems Modeling", navLabelAr:"الوحدة 7: Simulink ونمذجة الأنظمة الديناميكية", title:"Simulink & Dynamic Systems Modeling", lecture:"Lecture 7 + practical files",
  desc:"The Simulink environment, system blocks (Integrators, Gains, Scopes), and modeling differential equations of physical systems.",
  ar:"بيئة Simulink، لبنات النظام (Integrators, Gains, Scopes)، ونمذجة المعادلات التفاضلية للأنظمة الفيزيائية.",
  lesson:[], questions:[]}
];

var CHEATSHEET = [
 {m:1, cmd:"*",        ex:"A * B",        ar:"الضرب الجبري: عدد أعمدة الأولى يساوي عدد صفوف التانية؛ ولو طرف قيمة قياسية بتضرب كل عنصر"},
 {m:1, cmd:".* ./ .^", ex:"A .* B",       ar:"عمليات عنصرية: الأبعاد لازم تكون متوافقة، يعني في كل بُعد المقاسان متساويين أو واحد منهم 1"},
 {m:1, cmd:"zeros / ones", ex:"zeros(2,3)",  ar:"توليد مصفوفة أصفار أو آحاد بالأبعاد المطلوبة"},
 {m:1, cmd:"rand",     ex:"rand(2,3)",     ar:"توليد مصفوفة أرقام عشوائية بين 0 و 1"},
 {m:1, cmd:"linspace", ex:"linspace(0,1,5)",ar:"متجه من نقاط متساوية المسافات بين قيمتين بعدد محدد"},
 {m:1, cmd:":",        ex:"2:-0.5:-1",     ar:"معامل النقطتين: توليد متسلسلة بداية:خطوة:نهاية"},
 {m:1, cmd:";",        ex:"[1 2; 3 4]",    ar:"الفاصلة المنقوطة تفصل الصفوف داخل المصفوفة (وتكتم الإخراج بعد الأمر)"},
 {m:1, cmd:"'",        ex:"x'",            ar:"المنقول (Transpose): قلب الصفوف لأعمدة"},
 {m:1, cmd:"A(k)",     ex:"A(3)",          ar:"الفهرسة الخطية: الوصول للعناصر بترتيبها عموداً عموداً"},
 {m:1, cmd:"diary",    ex:"diary file.txt",ar:"حفظ سجل أوامر الجلسة كلها في ملف نصي"},
 {m:1, cmd:"help",     ex:"help plot",     ar:"عرض توثيق دالة تعرف اسمها"},
 {m:1, cmd:"lookfor",  ex:"lookfor inverse",ar:"البحث عن دوال بكلمة مفتاحية لما ما تعرف الاسم"},
 {m:1, cmd:"clc",      ex:"clc",           ar:"تنضيف نافذة الأوامر (ما بيمسح المتغيرات ولا الشغل)"},
 {m:1, cmd:"disp",     ex:"disp(x)",       ar:"عرض قيمة أو نص بدون اسم المتغير وبدون ans"},
 {m:1, cmd:"Ctrl+C",   ex:"Ctrl + C",      ar:"إيقاف أمر شغال أو حلقة لا نهائية في نافذة الأوامر"},
 {m:2, cmd:"format",   ex:"format short g",ar:"بتغير صيغة عرض الأرقام في نافذة الأوامر (ما بتغير القيمة المخزنة)"},
 {m:2, cmd:"fix",      ex:"fix(3.7) → 3",  ar:"تقريب تجاه الصفر (بيقص الجزء العشري)"},
 {m:2, cmd:"floor",    ex:"floor(3.7) → 3",ar:"تقريب لأقرب عدد صحيح أصغر أو يساوي"},
 {m:2, cmd:"ceil / round", ex:"ceil(2.1) → 3", ar:"ceil تقرب لفوق دايماً، round لأقرب عدد صحيح"},
 {m:2, cmd:"rem",      ex:"rem(25,4) → 1", ar:"باقي قسمة x على y"},
 {m:2, cmd:"sign",     ex:"sign(-7) → -1", ar:"إشارة الرقم: 1 أو -1 أو 0"},
 {m:2, cmd:"log / log10 / exp", ex:"log(10)", ar:"log لوغاريتم طبيعي، log10 أساس 10، exp الأس الطبيعي e^x"},
 {m:2, cmd:"sin cos",  ex:"sin(pi/2) → 1",  ar:"الدوال المثلثية بتشتغل بالراديان افتراضياً"},
 {m:2, cmd:"atan2",    ex:"atan2(4,3)",     ar:"الظل العكسي بأربعة أرباع، بالراديان"},
 {m:2, cmd:"abs",      ex:"abs(3+4i) → 5",  ar:"القيمة المطلقة أو مقدار العدد المركب"},
 {m:2, cmd:"angle",    ex:"angle(3+4i)",    ar:"زاوية العدد المركب بالراديان"},
 {m:2, cmd:"conj",     ex:"conj(3+4i)",     ar:"المرافق المركب: بيقلب إشارة الجزء التخيلي"},
 {m:2, cmd:"real / imag", ex:"imag(3+4i) → 4", ar:"استخراج الجزء الحقيقي أو التخيلي من عدد مركب"},
 {m:2, cmd:"eps",      ex:"eps",            ar:"دقة الفاصلة الطافية: أصغر فرق بين 1 والعدد اللي بعدو (≈2.22e-16)"},
 {m:2, cmd:"NaN / inf", ex:"0/0 → NaN",     ar:"NaN مش رقم (0/0)، inf مالانهاية (1/0)"},
 {m:2, cmd:"clock",    ex:"clock",          ar:"متجه فيه التاريخ والوقت الحالي [سنة شهر يوم ساعة دقيقة ثانية]"},
 {m:2, cmd:"length",   ex:"length([5 9 2]) → 3", ar:"أكبر بُعد في المصفوفة (عدد العناصر في متجه)"},
 {m:2, cmd:"size",     ex:"size(A) → [2 3]", ar:"أبعاد المصفوفة [صفوف أعمدة]"},
 {m:2, cmd:"reshape",  ex:"reshape(A,3,2)", ar:"إعادة تشكيل المصفوفة عموداً عموداً لأبعاد جديدة"},
 {m:2, cmd:"mean / median / std", ex:"mean([3 7 2])", ar:"المتوسط، الوسيط، والانحراف المعياري للمتجه"},
 {m:2, cmd:"max",      ex:"[v,i]=max(A)",   ar:"أكبر قيمة، ومع مخرجين بيرجع القيمة وموقعها"},
 {m:2, cmd:"sort",     ex:"sort([3 1 2])",  ar:"ترتيب العناصر تصاعدياً"},
 {m:2, cmd:"det",      ex:"det(A)",         ar:"محدد المصفوفة المربعة"},
 {m:2, cmd:"dot / cross", ex:"dot(a,b)",    ar:"الضرب القياسي (ناتج رقم) والاتجاهي لمتجهين (ناتج متجه 3D)"},
 {m:2, cmd:"poly",     ex:"poly([1 2])",    ar:"عكس roots: إيجاد معاملات كثيرة الحدود من جذورها"},
 {m:2, cmd:"polyval",  ex:"polyval(p,2)",  ar:"حساب قيمة كثير حدود عند نقطة معينة"},
 {m:2, cmd:"roots",    ex:"roots([1 -3 2])",ar:"إيجاد جذور كثير الحدود من معاملاتو"},
 {m:2, cmd:"conv",     ex:"conv(p,q)",     ar:"ضرب كثيرتي حدود (التلافف بين المعاملات)"},
 {m:2, cmd:"deconv",   ex:"deconv(p,q)",   ar:"قسمة كثيرتي حدود، وترجع ناتج القسمة والباقي"},
 {m:4, cmd:"function", ex:"function y=f(x)",ar:"تعريف دالة بمدخلات ومخرجات؛ الدالة الرئيسية لها ملف باسمها، والمحلية ممكن تشارك الملف"},
 {m:4, cmd:"%",        ex:"% comment",     ar:"تعليق توثيقي داخل الكود"},
 {m:5, cmd:"if-else",  ex:"if x>0 ... end",ar:"جملة شرطية: تنفيذ حسب تحقق الشرط"},
 {m:5, cmd:"for",      ex:"for i=1:10 ... end",ar:"حلقة تكرار بعدد معلوم من المرات"},
 {m:5, cmd:"while",    ex:"while x<5 ... end",ar:"حلقة تكرار بتستمر طالما الشرط متحقق"},
 {m:6, cmd:"syms",     ex:"syms x y",      ar:"تعريف متغيرات رمزية للحساب الرمزي"},
 {m:6, cmd:"expand",   ex:"expand((x+1)^2)",ar:"فك ونشر التعبير الرمزي"},
 {m:6, cmd:"factor",   ex:"factor(x^2-1)", ar:"تحليل التعبير الرمزي لعوامل"},
 {m:6, cmd:"simplify", ex:"simplify(expr)",ar:"تبسيط التعبير الرمزي لأبسط صورة"},
 {m:6, cmd:"diff",     ex:"diff(x^3)",     ar:"التفاضل الرمزي"},
 {m:6, cmd:"int",      ex:"int(x^2,x)",    ar:"التكامل الرمزي"},
 {m:6, cmd:"solve",    ex:"solve(x^2==4,x)",ar:"حل المعادلات رمزياً بدون قيم عددية"},
 {m:7, cmd:"Integrator",ex:"1/s block",    ar:"لبنة التكامل في Simulink — بتحول المعدل لقيمة متراكمة"},
 {m:7, cmd:"Gain",     ex:"Gain = k",      ar:"لبنة ضرب الإشارة في ثابت"},
 {m:7, cmd:"Scope",    ex:"Scope block",   ar:"لبنة عرض الإشارة مع الزمن (زي الشاشة)"},
 {m:2, cmd:"diag", ex:"diag([1 2 3])", ar:"بيطلع العناصر القطرية من مصفوفة، أو بيبني مصفوفة قطرية من متجه"},
 {m:2, cmd:"sum / min", ex:"sum([1 2 3]) → 6", ar:"sum مجموع العناصر، min أصغر عنصر"},
 {m:2, cmd:"sqrt", ex:"sqrt(25) → 5", ar:"الجذر التربيعي"},
 {m:3, cmd:"triu / tril", ex:"triu(A)", ar:"بتاخد الجزء العلوي (triu) أو السفلي (tril) من المصفوفة وتصفّر الباقي"},
 {m:3, cmd:"fliplr / flipud", ex:"flipud(A)", ar:"قلب المصفوفة أفقي (يمين-شمال) أو رأسي (فوق-تحت)"},
 {m:3, cmd:"inv", ex:"inv(A)*B", ar:"المعكوس المصفوفي: بيحل AX=B لكن أبطأ وأقل دقة من القسمة اليسارية"},
 {m:3, cmd:"find", ex:"find(A>5)", ar:"بيرجع الأدلة الخطية للعناصر المتحققة للشرط (العد عمود بعمود)"},
 {m:3, cmd:"A \\ B", ex:"x = A\\B", ar:"القسمة اليسارية: الطريقة المعتمدة لحل أنظمة المعادلات الخطية (أسرع وأدق من inv)"},
 {m:3, cmd:"plot", ex:"plot(x,y,'r--o')", ar:"رسم منحنى ثنائي الأبعاد؛ النمط بيحدد اللون وشكل الخط ورمز النقاط"},
 {m:3, cmd:"grid on", ex:"grid on", ar:"بتظهر خطوط الشبكة في نافذة الرسم"},
 {m:3, cmd:"xlabel / ylabel / title", ex:"xlabel('Time')", ar:"عناوين المحاور وعنوان الرسم"},
 {m:3, cmd:"axis", ex:"axis([0 10 -1 1])", ar:"تحديد حدود المحاور يدوياً؛ axis equal بيساوي المقاييس"},
 {m:3, cmd:"hold on / off", ex:"hold on", ar:"تثبيت الرسم الحالي عشان الأوامر الجاية ترسم فوقه، وhold off بيلغي التثبيت"},
 {m:3, cmd:"legend", ex:"legend('y1','y2')", ar:"مربع توضيحي بيسمي المنحنيات في الرسم"},
 {m:3, cmd:"stairs / stem", ex:"stem(n,x)", ar:"stairs رسم درجي، stem نقاط منفصلة بسيقان رأسية"},
 {m:3, cmd:"pie", ex:"pie([30 50 20])", ar:"رسم دائري (فطيرة) للنسب"},
 {m:3, cmd:"scatter / area", ex:"scatter(x,y)", ar:"scatter نقاط مبعثرة، area مساحة معبأة تحت المنحنى"},
 {m:3, cmd:"semilogx / semilogy / loglog", ex:"loglog(x,y)", ar:"محاور لوغاريتمية: x بس، y بس، أو الاثنين مع بعض"},
 {m:3, cmd:"fplot", ex:"fplot('sin(x)',[0 pi])", ar:"رسم دالة مباشرة من نصها على مجال محدد بدون متجهات"},
 {m:3, cmd:"quiver", ex:"quiver(x,y,u,v)", ar:"رسم المجالات المتجهة بأسهم اتجاهية"},
 {m:3, cmd:"comet", ex:"comet(x,y)", ar:"رسم متحرك لمسار نقطة على المنحنى"},
 {m:3, cmd:"compass / rose", ex:"compass(3+4i)", ar:"compass أعداد مركبة كأسهم من الأصل، rose مدرج اتجاهي"},
 {m:3, cmd:"cla / close", ex:"close all", ar:"cla بتمسح محتوى الشكل الحالي، close بتقفل نافذة الرسم"},
 {m:4, cmd:"edit", ex:"edit cone", ar:"بيفتح المحرر لإنشاء أو تعديل ملف M"},
 {m:4, cmd:"F5 / Run", ex:"F5", ar:"تشغيل ملف M من المحرر (أو كتابة اسم الملف في نافذة الأوامر)"},
 {m:4, cmd:"type", ex:"type cone", ar:"بيطبع محتوى ملف M في نافذة الأوامر للقراءة بس، بيحميك من التعديل بالغلط"},
 {m:4, cmd:"tic / toc", ex:"tic, toc", ar:"مؤقت: tic بتبدأ وtoc بترجع الزمن المنقضي؛ ممكن تحفظ بداية المؤقت بـ timerVal = tic"},
 {m:4, cmd:"[a,b] = f(...)", ex:"[a,f] = calc(x)", ar:"استقبال مخارج الدالة بالترتيب: اطلب القدر المحتاجو، واستخدم ~ عشان تتجاهل مخرج في النص"},
 {m:4, cmd:"global", ex:"global h", ar:"متغير عام بتشوفو الدوال ومساحة العمل مع بعض (استخدمو بحذر)"},

];

['HUB_MODULE_1', 'HUB_MODULE_2', 'HUB_MODULE_3', 'HUB_MODULE_4', 'HUB_MODULE_5', 'HUB_MODULE_6', 'HUB_MODULE_7'].forEach(function(name, i){
  var d = window[name];
  if (d){ MODULES[i].lessonHtml = d.lessonHtml; MODULES[i].questions = d.questions || []; MODULES[i].flashcards = d.flashcards || []; if (d.setTitles) MODULES[i].setTitles = d.setTitles; if (d.blueprint) MODULES[i].blueprint = d.blueprint; }
});
/* cheat sheet rows stay grouped by module no matter the order rows are added */
var CS_SORTED = CHEATSHEET.slice().sort(function(a, b){ return a.m - b.m; });
var CATS = {tf:"True or False", syntax:"Syntax & Operators", output:"Code Output Prediction", debug:"Error Debugging", concept:"Conceptual & Modeling"};
var MATLAB_CATS_AR = {tf:"صح أو خطأ", syntax:"الصياغة والمعاملات", output:"توقع ناتج الكود", debug:"تصحيح الأخطاء", concept:"المفاهيم والنمذجة"};
var EXAM_MINUTES = 60;
/* the subject owns its modules: the shell (js/app.js) reads them from here, never from the global */
window.M37_SUBJECT_MATLAB.modules = MODULES;
