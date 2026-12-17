/* Module 4 content - authored from Mohamed's Lecture 4 slides (M-files, scripts, user-defined functions). Slide-by-slide lesson, 100 questions covering every slide, 12 flashcards (Dec 1, 2026) */
var HUB_MODULE_4 = {
  lessonHtml: "<h3>1. مقدمة وأهداف المحاضرة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Overview &amp; Learning Objectives)</bdi></h3>\n<p>لحدي هسه كنا بنكتب الأوامر سطر سطر في نافذة الأوامر. المحاضرة دي بتنقلنا لخطوة أهم: <strong>نحفظ البرنامج في ملف</strong> ونرجع نشغّلو متى ما عايزين، وبعدين <strong>نكتب دوال خاصة بينا <bdi dir=\"ltr\" class=\"lesson-gloss\">(User-Defined Functions)</bdi></strong> زي دوال ماتلاب الجاهزة.</p>\n<p>بنهاية المحاضرة ح تكون قادر على:</p>\n<ul><li>إنشاء ملف M من المحرر (Editor) وحفظو وتشغيلو.</li>\n<li>كتابة تعليقات بعلامة <code>%</code> وعمل ترويسة (header) للبرنامج.</li>\n<li>تصحيح خطأ في برنامج وإعادة تشغيلو، وأخذ مدخلات من المستخدم بـ <code>input</code>.</li>\n<li>كتابة دالة بالصيغة <code>function y = my_function(x)</code> وحفظها باسمها واستدعائها.</li>\n<li>كتابة دوال بمداخل ومخارج متعددة، وبدون مداخل، وبدون مخارج.</li>\n<li>فهم المتغيرات المحلية (local variables) داخل الدوال، واستخدام <code>type</code>.</li></ul>\n<h3>2. المحرر وملفات M <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Editor &amp; M-Files)</bdi></h3>\n<p>ملف M (M-file) في ماتلاب زي ملف txt في المفكرة (Notepad). بتنشئو في <strong>محرر ماتلاب النصي (MATLAB text editor)</strong>.</p>\n<p>تقدر تحفظ برامجك (قائمة الأوامر القابلة للتنفيذ) كملفات M. وده بدّيك حاجتين:</p>\n<ul><li>ترجع تفتح البرنامج وتعدّلو.</li>\n<li>بتفيدك في <strong>التنقيح (debugging)</strong>: تصحح الأخطاء وإنت بتطوّر برنامجك.</li></ul>\n<h3>3. التعليقات في البرامج <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Comments)</bdi></h3>\n<p>كل ما تكتب برنامج عشان تحفظو، من المفيد توثّقو بتعليقات (تشرح فيها الكود). عشان تكتب تعليق في سطر، في المحرر أو في نافذة الأوامر، استخدم <strong>عامل التعليق <code>%</code></strong> وبعدو اكتب تعليقك.</p>\n<ul><li>ماتلاب <strong>ما بشغّل</strong> الأسطر اللي بتبدأ بـ <code>%</code>، وفي المحرر التعليقات بتظهر <strong>بالأخضر</strong>.</li>\n<li>التعليقات بتسهّل فهم برنامجك ليك ولغيرك، والكود الواضح أسهل في الاستخدام بعدين.</li></ul>\n<div class=\"code\">% السطر ده كلو تعليق، ماتلاب بتجاهلو\nx = 3;   % الجزء ده تعليق بعد كود\n&gt;&gt; x\nx =\n     3</div>\n<p><strong>فن كتابة الكود (Art of well-written code):</strong> البرنامج الكويس زي الأدب، فيهو تعليقات بتشرح:</p>\n<ul><li>شنو مدخلات البرنامج (what your program requires as input).</li>\n<li>المتغيرات في البرنامج بتمثّل شنو.</li>\n<li>شنو البرنامج بيحسب وبيعرض.</li></ul>\n<p>ومفيد تضيف في أول الملف <strong>تعليقات ترويسة (header comments)</strong> فيها اسم البرنامج، اسمك كمبرمج، وتاريخ إنشاء البرنامج أو آخر تعديل.</p>\n<h3>4. حفظ الكود في ملف M: البرنامج cone</h3>\n<p>افتح المحرر بطريقتين: اكتب الأمر <code>edit</code> في نافذة الأوامر، أو اضغط أيقونة الورقة البيضاء في الزاوية العلوية اليسرى تحت File.</p>\n<p>بعدين اكتب الأسطر دي عشان تحسب حجم مخروط (volume of a cone):</p>\n<div class=\"code\">rr = 4\nh = 12\nv = (pi.*r.^2.*h)./3</div>\n<p>الصيغة هي V = π r² h / 3. لاحظ إنو السطر الأول فيهو <code>rr</code> بدل <code>r</code>، وده خطأ مقصود في المحاضرة وح نشوف نتيجتو الجاية.</p>\n<p>ملاحظة: لو ح تحفظو، ضيف تعليقات ترويسة وتعليقات تشرح البرنامج بيعمل شنو. بعد ما تكتب الكود احفظو باسم <strong><code>cone.m</code></strong>. شكل الملف في المحرر:</p>\n<div class=\"code\">%\n% Tool to compute the volume of a cone\n% A simple sample for first program\n% اسم المبرمج ... التاريخ\n%\nrr = 4\nh = 12\nv = (pi.*r.^2.*h)./3</div>\n<h3>5. تشغيل ملف M والخطأ المقصود</h3>\n<p>شغّل البرنامج (execute or run) بإحدى الطرق دي:</p>\n<ul><li>اضغط <strong>F5</strong> من المحرر.</li>\n<li>اكتب اسم الملف في نافذة الأوامر: <code>&gt;&gt; cone</code> وبعدين Enter.</li>\n<li>اضغط زر <strong>Run</strong> (شكلو صفحة وجنبها سهم لتحت، وبتلقاهو تحت Help في شريط أدوات المحرر).</li></ul>\n<p>لو كتبت الكود زي ما هو في الفقرة السابقة (بـ <code>rr</code>) ح يطلع ليك <strong>خطأ</strong>. ده اللي بيحصل في نافذة الأوامر:</p>\n<div class=\"code\">&gt;&gt; cone\nrr =\n     4\nh =\n    12\nUndefined function or variable 'r'.\n\nError in cone (line 9)\nv = (pi.*r.^2.*h)./3</div>\n<p>شنو الغلط؟ ماتلاب نفّذ السطرين الأولين (rr و h)، لكن السطر التالت بيستخدم <code>r</code> وإنت ما عرّفتو. إنت عرّفت <code>rr</code>. (في النسخ الأحدث رسالة الخطأ بتبقى <em>Unrecognized function or variable 'r'</em>، والمعنى واحد.)</p>\n<p><strong>الإصلاح:</strong> غيّر <code>rr = 4</code> لـ <code>r = 4</code>، احفظ الملف، وشغّلو تاني:</p>\n<div class=\"code\">r = 4\nh = 12\nv = (pi.*r.^2.*h)./3\n\n&gt;&gt; cone\nr =\n     4\nh =\n    12\nv =\n  201.0619</div>\n<p>تأكد بالإيد: π × 16 × 12 / 3 = 64π = 201.0619. في الـ Workspace بتشوف h و r و v، يعني <strong>السكربت بيخلّي متغيراتو في مساحة العمل</strong>.</p>\n<p>بعدين المحاضرة بتقول: غيّر الارتفاع لـ 24، احفظ وشغّل تاني. <strong>مهم تحفظ الملف قبل ما تشغّلو</strong> وإلا ماتلاب بيشغّل النسخة القديمة. بعد التغيير:</p>\n<div class=\"code\">h = 24\n&gt;&gt; cone\nv =\n  402.1239</div>\n<p>(الارتفاع ضعف، فالحجم ضعف: 201.0619 × 2 = 402.1239.)</p>\n<h3>6. إدخال البيانات من نافذة الأوامر <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Input data)</bdi></h3>\n<p>بدل ما نكتب قيمة r و h جوه الملف، نخلّي البرنامج <strong>يسأل المستخدم</strong>. الدالة <code>disp</code> بتطبع رسالة، والدالة <code>input</code> بتطبع سؤال وبتستنى المستخدم يكتب قيمة وتخزّنها في متغير:</p>\n<div class=\"code\">disp('Enter radius and height of cone')\nr = input('radius = ');\nh = input('height = ');\nv = (pi.*r.^2.*h)./3</div>\n<p>لما تشغّلو بـ <code>cone</code> وتكتب 4 و 12:</p>\n<div class=\"code\">&gt;&gt; cone\nEnter radius and height of cone\nradius = 4\nheight = 12\n\nv =\n  201.0619</div>\n<p>لاحظ إنو السطرين اللي فيهم input خلّيناهم بفاصلة منقوطة (;) عشان ما يطبع ماتلاب قيم r و h تاني، والسطر الأخير من غير فاصلة منقوطة عشان يطبع v.</p>\n<h3>7. ملخص السكربتات <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Script files)</bdi> والفرق بينها وبين الدوال</h3>\n<ul><li>ماتلاب ممكن يُستخدم زي آلة حاسبة لعمل الحسابات.</li>\n<li>تقدر تعرّف (تسند) متغيرات بأرقام وتعبيرات وتحسب، زي مثال حجم المخروط.</li>\n<li>ميزة حفظ البرامج كملفات M إنك بتفتحو، تغيّر فيهو أو تشغّلو تاني من غير ما تكتب كل حاجة من الأول.</li></ul>\n<p>ماتلاب مبني على <strong>أوامر (commands)</strong> و<strong>دوال (functions)</strong>. الاتنين أكواد بتستقبل مدخلات من المستخدم وبتدّي مخرجات. الفرق: <strong>الدالة ما بتستخدم ولا بتحفظ متغيرات في مساحة العمل</strong> (workspace)، بينما السكربت بيشتغل جوه مساحة العمل وبيخلّي متغيراتو فيها (زي r و h و v في cone).</p>\n<p>الدوال والسكربتات بتخليك تعمل الحسابات التقنية بكفاءة، والكود المصمّم كويس بيساعدك تكرر المهام أكتر من مرة. ولازم إنت كمبرمج تعرف بالضبط كيف الدالة بتنفّذ مهمتها، وإلا كيف ح تتأكد إنها شغّالة صح.</p>\n<h3>8. مفهوم الدالة وصيغتها <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Function M-files)</bdi></h3>\n<p>الدوال اللي بنكتبوها (User-defined functions) <strong>شبيهة بدوال ماتلاب الجاهزة</strong>: بتاخد عدد معيّن من المداخل، بتعمل عملية، وبتدّي مخرج أو أكتر. وزي الدوال الجاهزة، لازم نعرف الدالة المفروض بتعمل شنو ونتأكد إنها بتعملو صح.</p>\n<p><strong>استدعاء</strong> دالة:</p>\n<div class=\"code\">my_function(x)</div>\n<p><strong>تعريف</strong> دالة:</p>\n<div class=\"code\">function y = my_function(x)</div>\n<ul><li><code>x</code> قيمة هي <strong>المدخل (input)</strong> للدالة.</li>\n<li><code>my_function</code> هو اسم الدالة، والدالة بتعمل العملية المطلوبة.</li>\n<li><code>y</code> قيمة هي <strong>المخرج (output)</strong> للدالة.</li>\n<li>لو دي الدالة الرئيسية وعايز تناديها من مكان تاني باسمها، احفظها في ملف <code>my_function.m</code>. الدوال المحلية ممكن تكون مع الدالة الرئيسية في نفس الملف. والدالة المجهولة زي <code>f = @(x) x.^2</code> ممكن تعرّفها من غير ملف مستقل.</li></ul>\n<p><strong>ملاحظات على الدوال:</strong></p>\n<ul><li>قاعدة تسمية الدالة نفس قاعدة تسمية المتغيرات: تبدأ بحرف، يفضّل يكون اسم له معنى، ما يكون اسم دالة موجودة أصلاً، وما يكون طويل زيادة.</li>\n<li>سمّي المتغيرات جوه الدالة بأسماء ليها معنى عشان إنت وغيرك تفهموا الدالة بتعمل شنو.</li>\n<li>التعليقات بتبقى مهمة جداً في الدوال، لأنها بتساعدك وبتساعد أي زول يستخدم الدالة.</li></ul>\n<h3>9. أمثلة لدوال وكيف نستدعيها</h3>\n<p>التلات دوال دي من المحاضرة. كل واحدة بتتحفظ في ملف باسمها:</p>\n<div class=\"code\">function volume = volume_sphere(radius)\n   volume = (4/3)*pi.*(radius^3);\n\nfunction perimeter = perimeter_square(side)\n   perimeter = 4 .* side;\n\nfunction root = square_root(x)\n   root = x.^(1/2);</div>\n<p>الدوال بتتستدعى بنفس طريقة دوال ماتلاب الجاهزة. الدالة <code>perimeter_square</code> لازم تتحفظ باسم <strong><code>perimeter_square.m</code></strong> في الـ current directory (أو لازم تكون في المسار path). في نافذة الأوامر:</p>\n<div class=\"code\">&gt;&gt; perimeter_square(4)\nans =\n    16</div>\n<p><strong>تنبيه:</strong> خلي ملف الدالة في المجلد الحالي، أو أضف المجلد اللي فيه الملف لمسار البحث.</p>\n<p>نجرب كمان على قيم تانية. لاحظ إنو <code>perimeter_square</code> و <code>square_root</code> بيشتغلوا على المتجهات لأنهم استخدموا العمليات عنصر بعنصر (<code>.*</code> و <code>.^</code>):</p>\n<div class=\"code\">&gt;&gt; perimeter_square([1 2 3])\nans =\n     4     8    12\n&gt;&gt; square_root([4 9 16])\nans =\n     2     3     4\n&gt;&gt; square_root(2)\nans =\n    1.4142\n&gt;&gt; volume_sphere(3)\nans =\n  113.0973</div>\n<p><code>volume_sphere(3)</code> = (4/3) × π × 27 = 36π = 113.0973. وانتبه: <code>volume_sphere</code> بتستخدم <code>radius^3</code> (من غير نقطة)، فبتشتغل على رقم واحد بس. لو مرّرت ليها متجه زي [1 2 3] ح يطلع Error.</p>\n<h3>10. أنواع الدوال حسب المداخل والمخارج</h3>\n<p>في أربعة أنواع بتتكوّن من تركيبات مختلفة من مداخل ومخارج:</p>\n<ul><li>دوال بمداخل ومخارج (input and output arguments).</li>\n<li>دوال بمداخل وبدون مخارج.</li>\n<li>دوال بمخارج وبدون مداخل.</li>\n<li>دوال بدون مداخل وبدون مخارج.</li></ul>\n<p><strong>دالة بعدة مداخل (Function with multiple inputs):</strong> الدالة ممكن يكون ليها كذا مدخل، وكمان كذا مخرج. معادلة الإزاحة بتسارع ثابت (free fall): x = x₀ + v₀t + (1/2)at². بنكتبها كدالة:</p>\n<div class=\"code\">function x = displacement(xo, vo, a, t)\n   x = xo + vo.*t + (1/2).*a.*t.^2;</div>\n<div class=\"code\">&gt;&gt; displacement(0, 10, 2, 3)\nans =\n    39</div>\n<p>تأكد: 0 + 10×3 + 0.5×2×9 = 30 + 9 = 39.</p>\n<p><strong>دالة بعدة مداخل ومخارج:</strong> تسارع جسيم والقوة المؤثرة عليه:</p>\n<div class=\"code\">a = (v2-v1)./(t2-t1)   % تقريب\nF = m.*a                % قانون نيوتن التاني</div>\n<p>ننشئ دالة وحدة بتحسب الاتنين. لما تفتح ملف دالة جديد ماتلاب بيديك قالب (template) فيهو السطر <code>function [output_args] = untitled(input_args)</code> وتعليقات وكلمة end. نغيّرو لدالتنا ونحفظو باسم <code>acceleration_calculation.m</code>:</p>\n<div class=\"code\">function [a, F] = acceleration_calculation(v2, v1, t2, t1, m)\n   a = (v2-v1)./(t2-t1);   % An approximation!\n   F = m.*a;               % Newton's second law</div>\n<p><strong>تطبيق عملي (Hands on):</strong> احسب التسارع والقوة لجسم: v1 = 4 m/s، v2 = 7 m/s، m = 2 kg، t1 = 0 s، t2 = 10 s. الدالة ليها مخرجين. اطلب الاتنين لو محتاج التسارع والقوة مع بعض:</p>\n<div class=\"code\">&gt;&gt; [acceleration, force] = acceleration_calculation(v2, v1, t2, t1, m)</div>\n<p>لو محتاج التسارع بس، خُد المخرج الأول في متغير واحد. ولو محتاج القوة بس، استخدم <code>[~, F]</code> عشان تتجاهل الأول. نفس النتيجة بالقيم مباشرة لو طلبت الاتنين:</p>\n<div class=\"code\">&gt;&gt; [a, F] = acceleration_calculation(7, 4, 10, 0, 2)\na =\n    0.3000\nF =\n    0.6000</div>\n<p>تأكد: a = (7 − 4)/(10 − 0) = 0.3 و F = 2 × 0.3 = 0.6. وانتبه لترتيب المداخل: (v2, v1, t2, t1, m) يعني v2 أول، v1 تاني.</p>\n<p>لو استدعيت الدالة من غير ما تسند المخرجات، ماتلاب بيحفظ <strong>المخرج الأول بس</strong> في <code>ans</code>:</p>\n<div class=\"code\">&gt;&gt; acceleration_calculation(7, 4, 10, 0, 2)\nans =\n    0.3000</div>\n<h3>11. دوال بدون مدخل أو بدون مخرج أو بدونهم</h3>\n<p><strong>دالة بدون مدخل (Functions with no input):</strong> لو محتاج قيمة ثابتة كذا مرة، بدل ما تكتبها كل مرة، نكتبها مرة واحدة جوه دالة ما ليها مدخلات، ولما نحتاجها ننادي الدالة. مثلاً كتلة الأرض بالكيلوجرام:</p>\n<div class=\"code\">function mass_of_earth = moe()\n   mass_of_earth = 5.976E24;</div>\n<div class=\"code\">&gt;&gt; moe\nans =\n   5.9760e+24</div>\n<p><strong>دالة بدون مخرج (Functions with no output):</strong> بتُستخدم لأغراض كتيرة، زي رسم شكل من بيانات مدخلة، أو طباعة معلومات في نافذة الأوامر. (المخرج هنا معناه نتيجة عمليات على المدخلات، العرض بس ما بيتحسب مخرج.) لتوقيت كود، استخدم <code>tic</code> ثم <code>toc</code>. وممكن تخزّن بداية مؤقت محدّد بـ <code>timerVal = tic</code>، وبعد الشغل تستخدم <code>toc(timerVal)</code> لقياس الزمن من البداية دي.</p>\n<p><strong>دالة بدون مدخل ولا مخرج:</strong> بتحتوي معلومات ثابتة بتُستخدم في إجراء معيّن. مثلاً دالة بترسم شكل محدد. الرسم هو الحاجة الوحيدة اللي بتعملها، وما عندها مدخل ولا عمليات بتنتج قيم مخرجة. دالة النجمة من المحاضرة:</p>\n<div class=\"code\">function [] = star()\n   theta = pi/2 : 0.8*pi : 4.8*pi;\n   r = [1 1 1 1 1 1];\n   polar(theta, r);</div>\n<p>ملاحظة: بالرغم من إنو <code>star</code> بترسم شكل (نجمة خماسية في إحداثيات قطبية)، بالمعنى الدقيق ما عندها مخرج. لو حاولت تكتب <code>A = star</code> ح يطلع <strong>Error</strong> لأنو star ما عندها مخرج:</p>\n<div class=\"code\">&gt;&gt; A = star\nError using star\nToo many output arguments.</div>\n<p>وانتبه: <code>pi/2 : 0.8*pi : 4.8*pi</code> بتولّد 6 زوايا (من π/2 بخطوة 0.8π)، وده السبب إنو r فيها ستة آحاد.</p>\n<h3>12. المتغيرات المحلية وأمر type</h3>\n<p><strong>المتغيرات المحلية (local variables):</strong> المتغيرات اللي بتتكوّن جوه دالة بتتشاف من جوه الدالة بس. بعد ما الدالة تنتهي، المتغيرات المحلية <strong>بتتمسح من الذاكرة</strong>. المتغير الوحيد اللي بيظهر في مساحة العمل هو <strong>المخرج</strong> (لو في). وفي المقابل، الدوال <strong>ما بتقدر</strong> توصل لمتغيرات مساحة العمل، إلا مداخلها (input parameters) أو المتغيرات العامة (global variables، شوف help في ماتلاب).</p>\n<p>نجرب بدالة صغيرة فيها متغير محلي <code>temp</code>:</p>\n<div class=\"code\">function y = f(x)\n   temp = x*2;\n   y = temp + 1;</div>\n<div class=\"code\">&gt;&gt; f(3)\nans =\n     7\n&gt;&gt; temp\nUndefined function or variable 'temp'.</div>\n<p>الدالة حسبت 3×2+1 = 7، وبعد ما انتهت المتغير temp اتمسح. ولو في مساحة العمل عندك <code>x = 5</code> والدالة استخدمت x من غير ما تاخدو كمدخل، ح يطلع Error.</p>\n<p><strong>أمر type:</strong> بيطبع محتوى ملف M في نافذة الأوامر. بيشمل أي دالة أو سكربت متاح في ماتلاب، سواء من تكتبو إنت أو جاهز. استخدام <code>type</code> بدل المحرر بيحميك من تغيير محتوى ملفاتك بالغلط. وهو بديل لقائمة Help أو المحرر لمعرفة تفاصيل الدوال والأوامر.</p>\n<div class=\"code\">&gt;&gt; type perimeter_square\nfunction perimeter = perimeter_square(side)\n   perimeter = 4 .* side;</div>\n<h3>13. تمارين وملخص</h3>\n<p><strong>تمارين من المحاضرة:</strong></p>\n<ul><li>اكتب دالة بتحوّل درجات الحرارة من سيلزيوس لفهرنهايت.</li>\n<li>اكتب دالة بتاخد القوة والإزاحة والزاوية (بالدرجات) وبتطلّع الشغل. استخدم help في ماتلاب عشان تلاقي دالة cosine بتشتغل بالدرجات.</li></ul>\n<p>حل مقترح للتمرين الأول (F = C × 9/5 + 32):</p>\n<div class=\"code\">function F = c2f(C)\n   F = C .* 9/5 + 32;\n\n&gt;&gt; c2f(100)\nans =\n   212\n&gt;&gt; c2f(0)\nans =\n    32\n&gt;&gt; c2f(37)\nans =\n   98.6000</div>\n<p>حل مقترح للتمرين التاني. الشغل W = F × d × cos θ، والدالة اللي بتشتغل بالدرجات هي <code>cosd</code>:</p>\n<div class=\"code\">function W = work(F, d, theta)\n   W = F .* d .* cosd(theta);\n\n&gt;&gt; work(10, 5, 0)\nans =\n    50\n&gt;&gt; work(10, 5, 90)\nans =\n     0</div>\n<p>(لما الزاوية 0 القوة في اتجاه الحركة فالشغل أكبر ما يمكن 10×5 = 50، ولما 90 درجة القوة عمودية على الحركة فالشغل صفر.)</p>\n<p><strong>ملخص:</strong></p>\n<ul><li>ملف M بيتكتب في المحرر (<code>edit</code>) وبيتحفظ بامتداد <code>.m</code>. التعليق بـ <code>%</code> وبيظهر أخضر.</li>\n<li>التشغيل: F5 أو اسم الملف في نافذة الأوامر أو زر Run. احفظ قبل ما تشغّل.</li>\n<li><code>disp</code> بتطبع رسالة و <code>input</code> بتاخد قيمة من المستخدم.</li>\n<li>الدالة: <code>function y = my_function(x)</code> في ملف M بنفس الاسم لو دي الدالة الرئيسية القابلة للاستدعاء باسمها.</li>\n<li>مخرجات متعددة: <code>[a, F] = f(...)</code>. لو سبت المخرجات من غير إسناد بتاخد <code>ans</code> الأول بس.</li>\n<li>أنواع الدوال: بمداخل ومخارج، مداخل بس، مخارج بس، أو من غير مداخل ولا مخارج.</li>\n<li>المتغيرات الداخلية في الدالة محلية وبتتمسح بعد انتهاء الدالة.</li>\n<li><code>type name</code> بيطبع محتوى ملف M بأمان.</li></ul><h3>تدريب كتابة وتتبع (اختياري)</h3><p>جرّب من غير فتح الحل. التمارين دي مراجعة ذاتية، ما داخلة في الدرجة.</p><div class=\"matlab-construct\"><p dir=\"ltr\" lang=\"en\">Trace the whole Command Window dialogue for cone.m. Start at &gt;&gt; cone, enter radius 3 and height 6, and assume format short. Include everything the script prints.</p><div class=\"code\" dir=\"ltr\" lang=\"en\">disp(&#x27;Cone dimensions&#x27;)\nr = input(&#x27;r: &#x27;);\nh = input(&#x27;h: &#x27;);\nv = pi*r^2*h/3</div><details><summary>راجع الحل النموذجي</summary><div class=\"code\" dir=\"ltr\" lang=\"en\">&gt;&gt; cone\nCone dimensions\nr: 3\nh: 6\n\nv =\n   56.5487</div><p>السطر بتاع <code>disp</code> قبل السؤالين. ما في طباعة إضافية لـ r ولا h بعد الإدخال بسبب الفاصلة المنقوطة. v بتنطبع لأنو آخر سطر بدونها.</p></details></div><div class=\"matlab-construct\"><p dir=\"ltr\" lang=\"en\">Write and save a function named ring_area that takes outer radius R and inner radius r. Return the area pi*(R^2-r^2). It must also accept matching vectors of radii. Test it with R = 5 and r = 3.</p><details><summary>راجع الحل النموذجي</summary><div class=\"code\" dir=\"ltr\" lang=\"en\">function area = ring_area(R,r)\n  area = pi*(R.^2-r.^2);\nend</div><div class=\"code\" dir=\"ltr\" lang=\"en\">&gt;&gt; ring_area(5,3)\nans =\n   50.2655</div><p>احفظها في <code>ring_area.m</code>. استخدمنا <code>.^</code> عشان كل عنصر يتربّع براهو. ناتج المثال 16π.</p></details></div>",
  questions: [
  {
    "cat": "syntax",
    "q": "An M-file is created in the MATLAB ________.",
    "options": [
      "Workspace",
      "Current Folder",
      "Command History",
      "text editor"
    ],
    "answer": 3,
    "ar": "ملف الـ M بيتنشأ في محرر ماتلاب النصي (MATLAB text editor)."
  },
  {
    "cat": "syntax",
    "q": "Which command opens the MATLAB editor from the Command Window?",
    "options": [
      "`notepad`",
      "`edit`",
      "`editor`",
      "`write`"
    ],
    "answer": 1,
    "ar": "الأمر edit بيفتح المحرر. ممكن كمان تضغط أيقونة الورقة البيضاء."
  },
  {
    "cat": "syntax",
    "q": "M-files are saved with the extension ________.",
    "options": [
      "`.m`",
      "`.txt`",
      "`.mat`",
      "`.mfile`"
    ],
    "answer": 0,
    "ar": "ملفات البرامج بتتحفظ بامتداد m، زي cone.m."
  },
  {
    "cat": "concept",
    "q": "An M-file in MATLAB is analogous to ________.",
    "options": [
      "a txt-file in Microsoft Notepad",
      "a Word document",
      "an Excel sheet",
      "a PDF file"
    ],
    "answer": 0,
    "ar": "ملف M نصي عادي، زي ملف txt في المفكرة، فيهو قائمة أوامر."
  },
  {
    "cat": "concept",
    "q": "M-files are useful for ________ (correcting errors) as you develop your programs.",
    "options": [
      "compiling",
      "encrypting",
      "debugging",
      "plotting"
    ],
    "answer": 2,
    "ar": "الـ debugging يعني تصحيح الأخطاء، وملف M بيخليك تعدّل وتجرب تاني."
  },
  {
    "cat": "concept",
    "q": "What is the main advantage of saving a program as an M-file?",
    "options": [
      "It removes the need for comments",
      "It converts the program to a function",
      "It makes MATLAB run faster",
      "You can reopen it, modify it and run it again without retyping it"
    ],
    "answer": 3,
    "ar": "الميزة إنك بتفتح الملف وتعدّل وتشغّل من غير ما تكتب كل حاجة من الأول."
  },
  {
    "cat": "syntax",
    "q": "Which symbol is the comment operator in MATLAB?",
    "options": [
      "`%`",
      "`!`",
      "`//`",
      "`'`"
    ],
    "answer": 0,
    "ar": "العلامة % هي عامل التعليق في ماتلاب."
  },
  {
    "cat": "syntax",
    "q": "Which line is a comment in MATLAB?",
    "options": [
      "`// compute the volume`",
      "`% compute the volume`",
      "`-- compute the volume`",
      "`/* compute the volume */`"
    ],
    "answer": 1,
    "ar": "السطر اللي بيبدأ بـ % هو تعليق، والباقي مش عوامل تعليق في ماتلاب."
  },
  {
    "cat": "output",
    "q": "What is the output of the following code? `x = 3; % x = 10` followed by `x`",
    "options": [
      "`x = 3`",
      "Error",
      "`x = 13`",
      "`x = 10`"
    ],
    "answer": 0,
    "ar": "كل حاجة بعد % تعليق وما بتتنفّذ، فـ x بتفضل 3."
  },
  {
    "cat": "output",
    "q": "If a file contains only the line `% v = 5` and it is run, what is displayed?",
    "options": [
      "`v = 5`",
      "`ans = 5`",
      "Error",
      "Nothing"
    ],
    "answer": 3,
    "ar": "السطر كلو تعليق، فماتلاب ما بنفذ حاجة وما بيطبع حاجة."
  },
  {
    "cat": "tf",
    "q": "MATLAB runs the lines that begin with the comment operator.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. الأسطر اللي بتبدأ بـ % ماتلاب ما بيشغّلها."
  },
  {
    "cat": "tf",
    "q": "The color of a comment determines whether MATLAB executes that line.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "لون العرض في المحرر للتوضيح بس. علامة % هي البتخلي النص تعليق ويتجاوزو ماتلاب."
  },
  {
    "cat": "concept",
    "q": "A well-written program contains comments explaining ________.",
    "options": [
      "only the date of the last backup",
      "the size of the Workspace",
      "what the program requires as input, what the variables represent and what it computes and displays",
      "only the name of the file"
    ],
    "answer": 2,
    "ar": "التعليقات بتشرح المدخلات، شنو بتمثّل المتغيرات، وشنو البرنامج بيحسب وبيعرض."
  },
  {
    "cat": "concept",
    "q": "Header comments at the top of a program should include ________.",
    "options": [
      "only the output of the program",
      "the Workspace contents",
      "the list of all variables only",
      "the program name, the programmer's name and the date of creation or modification"
    ],
    "answer": 3,
    "ar": "الترويسة فيها اسم البرنامج واسم المبرمج وتاريخ الإنشاء أو آخر تعديل."
  },
  {
    "cat": "syntax",
    "q": "The volume of a cone is computed with the line ________ (r and h are defined).",
    "options": [
      "`v = (pi.*r.^3)./3`",
      "`v = pi.*r.*h./3`",
      "`v = (pi.*r.^2.*h)./3`",
      "`v = (pi.*r.^2.*h)./2`"
    ],
    "answer": 2,
    "ar": "حجم المخروط = π r² h / 3. الأمر بيستخدم pi و r.^2 و h ويقسم على 3."
  },
  {
    "cat": "syntax",
    "q": "To run `cone.m` from the Command Window, type ________.",
    "options": [
      "`cone`",
      "`save cone`",
      "`type cone`",
      "`edit cone`"
    ],
    "answer": 0,
    "ar": "كتابة اسم الملف cone بتشغّل البرنامج. edit بتفتحو و type بتطبعو."
  },
  {
    "cat": "syntax",
    "q": "Which key runs an M-file from the editor?",
    "options": [
      "`F5`",
      "`F12`",
      "`F10`",
      "`F1`"
    ],
    "answer": 0,
    "ar": "F5 بتشغّل الملف. (زر Run بيعمل نفس الشي.)"
  },
  {
    "cat": "output",
    "q": "If `r = 4` and `h = 12`, what is the output of `v = (pi.*r.^2.*h)./3`?",
    "options": [
      "`v = 67.0206`",
      "`v = 150.7964`",
      "`v = 603.1858`",
      "`v = 201.0619`"
    ],
    "answer": 3,
    "ar": "π × 16 × 12 / 3 = 64π = 201.0619. الاختيار 603.1858 هو من غير القسمة على 3."
  },
  {
    "cat": "output",
    "q": "If `r = 4` and `h = 24`, what is the output of `v = (pi.*r.^2.*h)./3`?",
    "options": [
      "`v = 1206.3716`",
      "`v = 402.1239`",
      "`v = 134.0413`",
      "`v = 201.0619`"
    ],
    "answer": 1,
    "ar": "الارتفاع ضعف فالحجم ضعف: 128π = 402.1239."
  },
  {
    "cat": "output",
    "q": "If `r = 3` and `h = 10`, what is the output of `v = (pi.*r.^2.*h)./3`?",
    "options": [
      "`v = 31.4159`",
      "`v = 94.2478`",
      "`v = 188.4956`",
      "`v = 282.7433`"
    ],
    "answer": 1,
    "ar": "π × 9 × 10 / 3 = 30π = 94.2478."
  },
  {
    "cat": "output",
    "q": "After running `cone.m` (with r = 4 and h = 12), which variables appear in the Workspace?",
    "options": [
      "`ans` only",
      "`h`, `r` and `v`",
      "`v` only",
      "None"
    ],
    "answer": 1,
    "ar": "السكربت بيخلّي متغيراتو في مساحة العمل: h و r و v."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `rr = 4; h = 12; v = (pi.*r.^2.*h)./3` (the variable `r` has not been defined)",
    "options": [
      "`v = 0`",
      "`v = 603.1858`",
      "`v = 201.0619`",
      "Error"
    ],
    "answer": 3,
    "ar": "إنت عرّفت rr لكن السطر التالت بيستخدم r. ماتلاب بيطلع Undefined function or variable 'r'."
  },
  {
    "cat": "debug",
    "q": "Running `cone.m` gives `Undefined function or variable 'r'`. What is the cause?",
    "options": [
      "The file must be saved as `cone.txt`",
      "The last line must end with a semicolon",
      "`pi` is not defined in MATLAB",
      "The first line defines `rr = 4` but the formula uses `r`"
    ],
    "answer": 3,
    "ar": "المتغير اتكتب rr في السطر الأول والصيغة بتستخدم r. الإصلاح: r = 4."
  },
  {
    "cat": "debug",
    "q": "After fixing `rr = 4` to `r = 4` in the editor, what must be done before running `cone` again?",
    "options": [
      "Delete the comments",
      "Save the file",
      "Restart MATLAB",
      "Rename the file"
    ],
    "answer": 1,
    "ar": "لازم تحفظ الملف عشان ماتلاب يشغّل النسخة الجديدة."
  },
  {
    "cat": "syntax",
    "q": "Which function displays a message in the Command Window?",
    "options": [
      "`input()`",
      "`edit()`",
      "`type()`",
      "`disp()`"
    ],
    "answer": 3,
    "ar": "disp بتطبع نص أو قيمة في نافذة الأوامر."
  },
  {
    "cat": "syntax",
    "q": "Which function asks the user to enter a value in the Command Window?",
    "options": [
      "`find()`",
      "`input()`",
      "`edit()`",
      "`disp()`"
    ],
    "answer": 1,
    "ar": "input بتطبع سؤال وبتستنى المستخدم يكتب قيمة."
  },
  {
    "cat": "syntax",
    "q": "Which line asks the user for the radius and stores it in `r`?",
    "options": [
      "`r = 'radius = ' input;`",
      "`r = input('radius = ');`",
      "`input r = 'radius = ';`",
      "`r = disp('radius = ');`"
    ],
    "answer": 1,
    "ar": "الصيغة هي المتغير = input('النص'). النص بين علامتي تنصيص."
  },
  {
    "cat": "tf",
    "q": "MATLAB can be used like a hand calculator to do arithmetic.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. ده من ملخص السكربتات."
  },
  {
    "cat": "concept",
    "q": "Which statement correctly compares a script and a function?",
    "options": [
      "A script keeps its variables in the Workspace, while a function does not save its variables there",
      "Neither can use variables",
      "Both always delete their variables after running",
      "A function keeps all its variables in the Workspace, a script does not"
    ],
    "answer": 0,
    "ar": "الدالة ما بتستخدم ولا بتحفظ متغيرات في مساحة العمل، والسكربت بيخلّي متغيراتو فيها."
  },
  {
    "cat": "tf",
    "q": "A function does not use or save variables in the Workspace.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. ده الفرق بين الدوال والسكربتات حسب المحاضرة."
  },
  {
    "cat": "concept",
    "q": "User-defined functions are similar to ________.",
    "options": [
      "Plots only",
      "Workspace variables",
      "MATLAB pre-defined (built-in) functions",
      "Comments"
    ],
    "answer": 2,
    "ar": "بتاخد مداخل وبتعمل عملية وبتدّي مخرجات زي الدوال الجاهزة."
  },
  {
    "cat": "syntax",
    "q": "Which line defines a user-defined function named `my_function` with input `x` and output `y`?",
    "options": [
      "`function my_function(x) = y`",
      "`function y = my_function(x)`",
      "`my_function(x) = function y`",
      "`y = function my_function(x)`"
    ],
    "answer": 1,
    "ar": "الصيغة: function مخرج = اسم_الدالة(مدخل)."
  },
  {
    "cat": "syntax",
    "q": "How is `my_function` called with the value `x`?",
    "options": [
      "`function my_function(x)`",
      "`my_function(x)`",
      "`call my_function(x)`",
      "`my_function[x]`"
    ],
    "answer": 1,
    "ar": "الاستدعاء بكتابة اسم الدالة وبعدو المدخل بين قوسين."
  },
  {
    "cat": "concept",
    "q": "In `function y = my_function(x)`, `x` is the ________ and `y` is the ________.",
    "options": [
      "output, input",
      "function name, input",
      "input, function name",
      "input, output"
    ],
    "answer": 3,
    "ar": "x هو المدخل و y هو المخرج، و my_function هو اسم الدالة."
  },
  {
    "cat": "concept",
    "q": "You need a named primary function `perimeter_square` that you can call from another file. Where should you save its definition?",
    "options": [
      "In `perimeter_square.m`",
      "In `perimeter.m`",
      "In `square.m`",
      "In `side.m`"
    ],
    "answer": 0,
    "ar": "الدالة الرئيسية القابلة للاستدعاء باسمها من ملفات تانية تحفظ في ملف بنفس الاسم. الدوال المحلية ممكن تشارك الملف، والمجهولة ما بتحتاج ملف باسمها."
  },
  {
    "cat": "tf",
    "q": "Every user-defined function needs its own separate `.m` file.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "ممكن دوال محلية تشارك ملف واحد. والدالة المجهولة زي f = @(x) x.^2 بتتكتب من غير ملف مستقل."
  },
  {
    "cat": "tf",
    "q": "If a local helper is defined only inside `model.m`, a script outside `model.m` cannot normally call that helper directly by name.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "الدالة المحلية اسمها متاح للدوال جوه نفس الملف، ما للسكربتات الخارجية."
  },
  {
    "cat": "debug",
    "q": "A student saves the function `volume_sphere` in a file named `sphere.m`. What is the problem?",
    "options": [
      "The function name must contain a digit",
      "Functions cannot be saved in M-files",
      "The file must be saved as `function.m`",
      "The M-file must have the same name as the function"
    ],
    "answer": 3,
    "ar": "اسم الملف لازم يطابق اسم الدالة، يعني volume_sphere.m."
  },
  {
    "cat": "debug",
    "q": "A student tries to define `function y = f(x)` directly at the Command Window prompt. Which fix works for a named primary function?",
    "options": [
      "Rename the function because `f` is reserved",
      "Assign `y` in the Workspace before defining `f`",
      "Save the definition in `f.m` and call it with an input, e.g. `f(3)`",
      "Add a semicolon at the end of the declaration"
    ],
    "answer": 2,
    "ar": "احفظ التعريف في f.m، وبعدها استدعي الدالة بمدخل، مثلاً f(3). الدالة المجهولة زي f = @(x) x+1 ممكن تتعرّف في الموجه من غير ملف."
  },
  {
    "cat": "concept",
    "q": "The convention for naming functions is the same as the convention for naming ________.",
    "options": [
      "variables",
      "comments",
      "matrices",
      "plots"
    ],
    "answer": 0,
    "ar": "قاعدة تسمية الدالة نفس قاعدة تسمية المتغيرات."
  },
  {
    "cat": "debug",
    "q": "A function named `2nd_root` fails. What is the problem?",
    "options": [
      "A function name must start with a letter",
      "Function names must not contain letters",
      "Function names must be uppercase",
      "Function names must have at least 10 characters"
    ],
    "answer": 0,
    "ar": "اسم الدالة لازم يبدأ بحرف."
  },
  {
    "cat": "debug",
    "q": "A student names a function `sin`. Why is this a bad idea?",
    "options": [
      "`sin` is too long",
      "Function names must start with a digit",
      "Function names cannot have 3 letters",
      "A function name should not use the name of an existing function"
    ],
    "answer": 3,
    "ar": "سمّي دالتك باسم ما موجود أصلاً في ماتلاب، وإلا ممكن تتلخبط مع الدالة الجاهزة."
  },
  {
    "cat": "tf",
    "q": "A function name can start with a digit.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. اسم الدالة لازم يبدأ بحرف."
  },
  {
    "cat": "tf",
    "q": "MATLAB needs a comment above a function before it can run the definition.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "التعليقات مفيدة لشرح المدخلات والنتيجة، لكن ماتلاب ما بيشترطها لتشغيل الدالة."
  },
  {
    "cat": "syntax",
    "q": "Which is the first line of the function that computes the volume of a sphere from `radius`?",
    "options": [
      "`volume = function volume_sphere(radius)`",
      "`function volume = volume_sphere(radius)`",
      "`def volume_sphere(radius)`",
      "`function volume_sphere(radius) = volume`"
    ],
    "answer": 1,
    "ar": "المخرج volume والدالة volume_sphere والمدخل radius."
  },
  {
    "cat": "syntax",
    "q": "Which is the first line of the function that finds the square root of `x`?",
    "options": [
      "`root = function square_root(x)`",
      "`function root = square_root(x)`",
      "`function square_root(x) root`",
      "`function root(x) = square_root`"
    ],
    "answer": 1,
    "ar": "function مخرج = اسم(مدخل)."
  },
  {
    "cat": "syntax",
    "q": "Which line computes the perimeter inside `perimeter_square`?",
    "options": [
      "`perimeter = 4 .* side;`",
      "`perimeter = side + 4;`",
      "`perimeter = side .^ 4;`",
      "`perimeter = 2 .* side;`"
    ],
    "answer": 0,
    "ar": "محيط المربع = 4 × الضلع."
  },
  {
    "cat": "output",
    "q": "What is the output of `perimeter_square(4)`?",
    "options": [
      "`ans = 16`",
      "`ans = 4`",
      "`ans = 64`",
      "`ans = 8`"
    ],
    "answer": 0,
    "ar": "4 × 4 = 16. القيمة بتتخزّن في ans."
  },
  {
    "cat": "output",
    "q": "What is the output of `perimeter_square([1 2 3])`?",
    "options": [
      "`ans = [4 8 12]`",
      "Error",
      "`ans = 24`",
      "`ans = [4 4 4]`"
    ],
    "answer": 0,
    "ar": "الضرب .* بيشتغل على كل عنصر لوحدو: 4 و 8 و 12. ما فيه Error."
  },
  {
    "cat": "output",
    "q": "What is the output of `square_root(25)`?",
    "options": [
      "`ans = 50`",
      "`ans = 625`",
      "`ans = 12.5000`",
      "`ans = 5`"
    ],
    "answer": 3,
    "ar": "x.^(1/2) هو الجذر التربيعي: 5."
  },
  {
    "cat": "output",
    "q": "What is the output of `square_root([4 9 16])`?",
    "options": [
      "`ans = [2 4.5 8]`",
      "`ans = 29`",
      "`ans = [16 81 256]`",
      "`ans = [2 3 4]`"
    ],
    "answer": 3,
    "ar": "الرفع للأس 1/2 عنصر بعنصر: 2 و 3 و 4."
  },
  {
    "cat": "output",
    "q": "What is the output of `square_root(2)`?",
    "options": [
      "`ans = 4`",
      "`ans = 0.5000`",
      "`ans = 1`",
      "`ans = 1.4142`"
    ],
    "answer": 3,
    "ar": "الجذر التربيعي لـ 2 = 1.4142."
  },
  {"cat": "output", "q": "What is the output of `volume_sphere(3)`?", "options": ["`ans = 37.6991`", "`ans = 36`", "`ans = 84.8230`", "`ans = 113.0973`"], "answer": 3, "ar": "(4/3) × π × 27 = 36π = 113.0973.", "code": "function v = ...\n  volume_sphere(r)\n  v = (4/3)*pi*r^3;\nend"},
  {"cat": "output", "q": "What is the output of `volume_sphere(1)`?", "options": ["`ans = 1.3333`", "`ans = 3.1416`", "`ans = 12.5664`", "`ans = 4.1888`"], "answer": 3, "ar": "(4/3) × π × 1 = 4.1888.", "code": "function v = ...\n  volume_sphere(r)\n  v = (4/3)*pi*r^3;\nend"},
  {
    "cat": "debug",
    "q": "What is the output of the following code? `volume_sphere([1 2 3])` where the function uses `radius^3`",
    "options": [
      "`ans = [4.1888 33.5103 113.0973]`",
      "Error",
      "`ans = 4.1888`",
      "`ans = [1 8 27]`"
    ],
    "answer": 1,
    "ar": "radius^3 من غير نقطة بتحاول ترفع مصفوفة لأس، والمتجه 1×3 مش مربع، فبتطلع Error. الصحيح radius.^3."
  },
  {
    "cat": "concept",
    "q": "The function `perimeter_square` must be saved as ________ in the current directory (otherwise it must be in the path).",
    "options": [
      "`perimeter.m`",
      "`perimeter_square.m`",
      "`square.txt`",
      "`function.m`"
    ],
    "answer": 1,
    "ar": "اسم الملف = اسم الدالة + امتداد m."
  },
  {
    "cat": "tf",
    "q": "If a standalone `f.m` is in the current folder, MATLAB can find it without adding that folder to the search path.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "ماتلاب بيفتش في المجلد الحالي كمان. لو الملف في مجلد تاني، حط المجلد في المسار أو روح ليهو."
  },
  {
    "cat": "debug",
    "q": "A function is saved but MATLAB cannot find it when it is called. What should be checked first?",
    "options": [
      "That the file is named after the function and is in the current directory or on the path",
      "That the function has no comments",
      "That the Workspace is empty",
      "That the function name has no letters"
    ],
    "answer": 0,
    "ar": "لازم الملف يكون باسم الدالة وفي المجلد الحالي أو في المسار."
  },
  {
    "cat": "concept",
    "q": "How many kinds of functions are listed by input/output combinations in the lecture?",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "answer": 2,
    "ar": "مداخل ومخارج، مداخل بدون مخارج، مخارج بدون مداخل، وبدون مداخل ولا مخارج."
  },
  {
    "cat": "tf",
    "q": "A function can have input arguments and no output arguments.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. زي دالة بتطبع أو بترسم بس."
  },
  {
    "cat": "syntax",
    "q": "Which line is the first line of the function `displacement` with inputs `xo, vo, a, t` and output `x`?",
    "options": [
      "`function x = displacement[xo, vo, a, t]`",
      "`function x = displacement(xo, vo, a, t)`",
      "`function x : displacement(xo, vo, a, t)`",
      "`function displacement = x(xo, vo, a, t)`"
    ],
    "answer": 1,
    "ar": "المخرج x، اسم الدالة displacement، والمداخل بين قوسين دائريين."
  },
  {
    "cat": "concept",
    "q": "The code `x = xo + vo.*t + (1/2).*a.*t.^2` in `displacement` represents ________.",
    "options": [
      "the perimeter of a square",
      "the constant-acceleration equation of free fall",
      "the volume of a cone",
      "Newton's second law"
    ],
    "answer": 1,
    "ar": "x = x0 + v0 t + (1/2) a t²."
  },
  {"cat": "output", "q": "What is the output of `displacement(0, 10, 2, 3)`?", "options": ["`ans = 48`", "`ans = 39`", "`ans = 30`", "`ans = 36`"], "answer": 1, "ar": "0 + 10×3 + 0.5×2×9 = 39.", "code": "function x = ...\n  displacement(xo,vo,a,t)\n  x = xo + vo.*t + 0.5*a.*t.^2;\nend"},
  {"cat": "output", "q": "What is the output of `displacement(5, 0, 10, 2)`?", "options": ["`ans = 45`", "`ans = 20`", "`ans = 5`", "`ans = 25`"], "answer": 3, "ar": "5 + 0 + 0.5×10×4 = 25.", "code": "function x = ...\n  displacement(xo,vo,a,t)\n  x = xo + vo.*t + 0.5*a.*t.^2;\nend"},
  {
    "cat": "syntax",
    "q": "Which line is the first line of `acceleration_calculation` (inputs v2, v1, t2, t1, m; outputs a, F)?",
    "options": [
      "`function a, F = acceleration_calculation(v2, v1, t2, t1, m)`",
      "`function [a, F] = acceleration_calculation(v2, v1, t2, t1, m)`",
      "`function [a F] acceleration_calculation(v2, v1, t2, t1, m)`",
      "`function (a, F) = acceleration_calculation(v2, v1, t2, t1, m)`"
    ],
    "answer": 1,
    "ar": "المخرجات المتعددة بتكتب بين أقواس مربعة قبل علامة =."
  },
  {
    "cat": "concept",
    "q": "In `acceleration_calculation`, the line `F = m.*a` represents ________.",
    "options": [
      "Newton's second law",
      "the volume of a sphere",
      "the perimeter of a square",
      "the free-fall equation"
    ],
    "answer": 0,
    "ar": "F = ma هو قانون نيوتن التاني."
  },
  {
    "cat": "concept",
    "q": "When a new function file is created in the editor, MATLAB shows a template whose first line is ________.",
    "options": [
      "`function untitled`",
      "`% untitled`",
      "`edit untitled`",
      "`function [output_args] = untitled(input_args)`"
    ],
    "answer": 3,
    "ar": "القالب بيبدأ بـ function [output_args] = untitled(input_args) ونغيّرو لدالتنا."
  },
  {
    "cat": "syntax",
    "q": "To receive both outputs of `acceleration_calculation`, the call must be ________.",
    "options": [
      "`acceleration_calculation(v2, v1, t2, t1, m) = [acceleration, force]`",
      "`acceleration, force = acceleration_calculation(v2, v1, t2, t1, m)`",
      "`[acceleration, force] = acceleration_calculation(v2, v1, t2, t1, m)`",
      "`(acceleration, force) = acceleration_calculation(v2, v1, t2, t1, m)`"
    ],
    "answer": 2,
    "ar": "المخرجات بتتستقبل بين أقواس مربعة، بعدد المخرجات وبنفس الترتيب."
  },
  {"cat": "output", "q": "What are `a` and `F` after `[a, F] = accel(7, 4, 10, 0, 2)`?", "options": ["`a = 0.3000, F = 0.3000`", "`a = 0.3000, F = 0.6000`", "`a = 0.6000, F = 0.3000`", "`a = 3.0000, F = 6.0000`"], "answer": 1, "ar": "a = (7−4)/(10−0) = 0.3 و F = 2×0.3 = 0.6.", "code": "function [a,F] = ...\n  accel(v2,v1,t2,t1,m)\n  a = (v2-v1)./(t2-t1);\n  F = m.*a;\nend"},
  {"cat": "output", "q": "What are `a` and `F` after `[a, F] = accel(10, 0, 5, 0, 3)`?", "options": ["`a = 2, F = 6`", "`a = 2, F = 10`", "`a = 0.5000, F = 1.5000`", "`a = 6, F = 2`"], "answer": 0, "ar": "a = 10/5 = 2 و F = 3×2 = 6.", "code": "function [a,F] = ...\n  accel(v2,v1,t2,t1,m)\n  a = (v2-v1)./(t2-t1);\n  F = m.*a;\nend"},
  {"cat": "output", "q": "What is displayed by `accel(7, 4, 10, 0, 2)` when no output variable is assigned?", "options": ["Error", "`ans = 0.3000`", "`ans = [0.3000 0.6000]`", "`ans = 0.6000`"], "answer": 1, "ar": "من غير إسناد بتتخزّن أول مخرج بس في ans، وهو a = 0.3000.", "code": "function [a,F] = ...\n  accel(v2,v1,t2,t1,m)\n  a = (v2-v1)./(t2-t1);\n  F = m.*a;\nend"},
  {
    "cat": "debug",
    "q": "What is the output of the following code? `x = acceleration_calculation(7, 4, 10)`",
    "options": [
      "`x = 0.3000`",
      "Error",
      "`x = 0.6000`",
      "`x = 3`"
    ],
    "answer": 1,
    "ar": "الدالة محتاجة 5 مداخل وإنت مرّرت 3، فـ t1 و m ما معرّفين وبتطلع Error."
  },
  {
    "cat": "syntax",
    "q": "Which line defines a function with no input arguments that stores the mass of the earth?",
    "options": [
      "`function mass_of_earth(moe) = 5.976E24`",
      "`mass_of_earth = function moe()`",
      "`function = moe() mass_of_earth`",
      "`function mass_of_earth = moe()`"
    ],
    "answer": 3,
    "ar": "القوسين فاضيين يعني ما في مدخلات: function مخرج = اسم()."
  },
  {
    "cat": "output",
    "q": "What is the output of `moe` when `moe` returns `5.976E24`?",
    "options": [
      "`ans = 5.9760e+24`",
      "`ans = 5976`",
      "`ans = 5.976`",
      "`ans = 5.9760e+23`"
    ],
    "answer": 0,
    "ar": "5.976E24 = 5.976 × 10²⁴ وبتتعرض بصيغة 5.9760e+24."
  },
  {
    "cat": "tf",
    "q": "A function with no input arguments can be used to store a constant that is needed many times.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. بنكتب القيمة مرة وحدة ونناديها لما نحتاجها."
  },
  {
    "cat": "concept",
    "q": "Why do we hard-code a constant once inside a function with no input?",
    "options": [
      "So MATLAB can plot it",
      "So it is deleted after use",
      "So its value can be called whenever it is needed instead of retyping it",
      "So it becomes a local variable of the Workspace"
    ],
    "answer": 2,
    "ar": "نكتب الثابت مرة وحدة ونناديه بدل ما نكرره."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `moe(5)` where `moe` is defined with no input arguments",
    "options": [
      "`ans = 5.9760e+24`",
      "`ans = 2.9880e+25`",
      "`ans = 5`",
      "Error"
    ],
    "answer": 3,
    "ar": "الدالة معرّفة من غير مداخل، فلو مرّرت ليها قيمة بتطلع Error: Too many input arguments."
  },
  {
    "cat": "syntax",
    "q": "Which built-in function starts a timer?",
    "options": [
      "`tic`",
      "`toc`",
      "`timer`",
      "`clock`"
    ],
    "answer": 0,
    "ar": "tic بتبدأ المؤقت و toc بتوقفو وبترجّع الزمن."
  },
  {
    "cat": "syntax",
    "q": "Which built-in function is used together with `tic`?",
    "options": [
      "`tac`",
      "`time`",
      "`toc`",
      "`stop`"
    ],
    "answer": 2,
    "ar": "tic و toc بيشتغلوا مع بعض."
  },
  {
    "cat": "tf",
    "q": "`tic` can start the timer only if you call it without assigning an output.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "ممكن تستخدم tic ثم toc عادي. وممكن تحفظ بداية مؤقت محدد بـ timerVal = tic وبعدها تقيس الزمن بـ toc(timerVal)."
  },
  {
    "cat": "concept",
    "q": "Which function has neither input nor output arguments?",
    "options": [
      "A function that only plots a specific figure",
      "A function that returns the perimeter of a square",
      "A function that computes the acceleration",
      "A function that returns the mass of the earth"
    ],
    "answer": 0,
    "ar": "دالة بترسم شكل محدد بس، ما عندها مدخل ولا مخرج."
  },
  {
    "cat": "syntax",
    "q": "Which line defines a function named `star` with no output and no input?",
    "options": [
      "`function star = []()`",
      "`function [star] = ()`",
      "`function () = star[]`",
      "`function [] = star()`"
    ],
    "answer": 3,
    "ar": "المخرجات [] فاضية والمدخلات () فاضية."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `A = star` where `star` is a function with no output that draws a polar plot",
    "options": [
      "`A = 0`",
      "`A = []`",
      "Error",
      "A star plot is drawn and `A = 1`"
    ],
    "answer": 2,
    "ar": "star ما عندها مخرج، فمحاولة إسنادها لمتغير بتطلع Error: Too many output arguments."
  },
  {
    "cat": "tf",
    "q": "`A = star` works because the function `star` returns a value.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. star ما عندها مخرج، فبتطلع Error."
  },
  {
    "cat": "tf",
    "q": "A function with no input and no output has no visible effect when called.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "ممكن دالة بدون مداخل أو مخارج ترسم شكل أو تطبع رسالة. عدم وجود قيمة راجعة ما معناه ما بتعمل حاجة واضحة."
  },
  {
    "cat": "output",
    "q": "For `function y = f(x)` with `temp = x*2; y = temp + 1;`, what is the output of `f(3)`?",
    "options": [
      "`ans = 7`",
      "`ans = 6`",
      "`ans = 4`",
      "`ans = 3`"
    ],
    "answer": 0,
    "ar": "3×2 = 6 ثم 6+1 = 7."
  },
  {
    "cat": "output",
    "q": "After calling `perimeter_square(4)`, which variable appears in the Workspace?",
    "options": [
      "`perimeter`",
      "`side` and `perimeter`",
      "`ans`",
      "`side`"
    ],
    "answer": 2,
    "ar": "متغيرات الدالة محلية وبتتمسح. بيظهر المخرج في ans بس."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `f(3); temp` where `temp` is a variable created inside `f`",
    "options": [
      "Error",
      "`temp = 3`",
      "`temp = 6`",
      "`temp = 7`"
    ],
    "answer": 0,
    "ar": "temp متغير محلي جوه f وبيتمسح بعد انتهاء الدالة، فبتطلع Error."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `v = f(3)` where `f` is `function y = f(x); z = 2*x; end` (it never assigns `y`)",
    "options": [
      "Error",
      "`v = 6`",
      "`v = 3`",
      "`v = 0`"
    ],
    "answer": 0,
    "ar": "المخرج y ما اتحدّد قيمة جوه الدالة، فبتطلع Error: Output argument not assigned."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `x = 5; g()` where `g` is `function y = g(); y = x + 1; end`",
    "options": [
      "`ans = 6`",
      "Error",
      "`ans = 5`",
      "`ans = 1`"
    ],
    "answer": 1,
    "ar": "الدالة ما بتشوف x من مساحة العمل لأنو ما اتمرّر كمدخل، فبتطلع Error."
  },
  {
    "cat": "concept",
    "q": "Without globals or shared scope, which variables can a standalone function use directly?",
    "options": [
      "Its input arguments and its local variables",
      "Its local variables and the caller’s variables",
      "The caller’s variables and all other locals",
      "Its input arguments and all other locals"
    ],
    "answer": 0,
    "ar": "الدالة المستقلة بتشوف مداخلها ومتغيراتها المحلية. متغيرات الدالة المستدعية ما بتظهر ليها تلقائياً."
  },
  {
    "cat": "tf",
    "q": "Local variables created inside a function are deleted from memory after the function completes.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. المتغير الوحيد اللي بيظهر هو المخرج."
  },
  {
    "cat": "tf",
    "q": "A function can access any variable of the Workspace without it being passed in.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. الدالة ما بتقدر توصل لمتغيرات مساحة العمل إلا بالمداخل أو المتغيرات العامة."
  },
  {
    "cat": "syntax",
    "q": "Which command prints the contents of the M-file `cone.m` in the Command Window?",
    "options": [
      "`edit cone`",
      "`type cone`",
      "`run cone`",
      "`open cone`"
    ],
    "answer": 1,
    "ar": "type بتطبع محتوى الملف. edit و open بيفتحوه، و run بتشغّلو."
  },
  {
    "cat": "tf",
    "q": "The `type` command can be used instead of the editor to avoid accidentally changing the contents of a file.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. type بتقرأ بس وما بتعدّل."
  },
  {
    "cat": "syntax",
    "q": "Which function computes the cosine of an angle given in degrees?",
    "options": [
      "`cos()`",
      "`acos()`",
      "`cosd()`",
      "`cosh()`"
    ],
    "answer": 2,
    "ar": "cosd بتاخد الزاوية بالدرجات، و cos بالراديان."
  },
  {
    "cat": "syntax",
    "q": "Which line converts a temperature `C` in Celsius to Fahrenheit?",
    "options": [
      "`F = C .* 9/5 + 32;`",
      "`F = (C + 32) .* 9/5;`",
      "`F = C .* 5/9 + 32;`",
      "`F = C - 32 .* 5/9;`"
    ],
    "answer": 0,
    "ar": "F = C × 9/5 + 32."
  },
  {
    "cat": "output",
    "q": "If `c2f` is `function F = c2f(C); F = C .* 9/5 + 32;`, what is the output of `c2f(100)`?",
    "options": [
      "`ans = 180`",
      "`ans = 212`",
      "`ans = 132`",
      "`ans = 100`"
    ],
    "answer": 1,
    "ar": "100 × 9/5 = 180 ثم 180 + 32 = 212."
  },
  {
    "cat": "output",
    "q": "If `work` is `function W = work(F, d, theta); W = F .* d .* cosd(theta);`, what is the output of `work(10, 5, 90)`?",
    "options": [
      "`ans = 50`",
      "`ans = 5`",
      "`ans = 0`",
      "`ans = 10`"
    ],
    "answer": 2,
    "ar": "cosd(90) = 0، فالشغل صفر (القوة عمودية على الحركة)."
  },
  {
    "cat": "output",
    "q": "With the same `work` function, what is the output of `work(10, 5, 0)`?",
    "options": [
      "`ans = 50`",
      "`ans = 0`",
      "`ans = 15`",
      "`ans = 5`"
    ],
    "answer": 0,
    "ar": "cosd(0) = 1 فالشغل 10×5×1 = 50."
  }
],
  flashcards: [
  {
    "front": "ملف M (M-file)",
    "back": "زي ملف txt في المفكرة، بتنشئو في محرر ماتلاب (أمر edit) وبتحفظو بامتداد .m. بتفتحو وتعدّلو وتشغّلو تاني من غير ما تكتب كل شي من الأول."
  },
  {
    "front": "التعليقات %",
    "back": "عامل التعليق %. ماتلاب ما بشغّل السطر اللي بيبدأ بيهو، وبيظهر أخضر في المحرر. الترويسة فيها اسم البرنامج واسم المبرمج والتاريخ."
  },
  {
    "front": "تشغيل ملف M",
    "back": "F5 من المحرر، أو اكتب اسم الملف في نافذة الأوامر (cone)، أو زر Run. احفظ الملف قبل ما تشغّلو."
  },
  {
    "front": "برنامج المخروط cone.m",
    "back": "v = (pi.*r.^2.*h)./3. لو r = 4 و h = 12 يطلع v = 201.0619. لو h = 24 يطلع 402.1239. كتابة rr بدل r بتدّي Undefined function or variable 'r'."
  },
  {
    "front": "disp و input",
    "back": "disp('نص') بتطبع رسالة. r = input('radius = '); بتسأل المستخدم وبتخزّن القيمة في r."
  },
  {
    "front": "السكربت والدالة",
    "back": "السكربت بيخلّي متغيراتو في الـ Workspace (r, h, v). الدالة ما بتستخدم ولا بتحفظ متغيرات في الـ Workspace، غير المخرج."
  },
  {
    "front": "صيغة الدالة",
    "back": "function y = my_function(x). x مدخل، y مخرج. لو دي الدالة الرئيسية القابلة للاستدعاء باسمها، احفظها في my_function.m. استدعاؤها: my_function(x)."
  },
  {
    "front": "تسمية الدالة",
    "back": "زي المتغيرات: تبدأ بحرف، اسم ليهو معنى، ما يكون اسم دالة موجودة، وما يكون طويل زيادة. المجلد لازم يكون في المسار (path)."
  },
  {
    "front": "دوال من المحاضرة",
    "back": "volume_sphere(radius) = (4/3)*pi.*(radius^3)، perimeter_square(side) = 4 .* side، square_root(x) = x.^(1/2). مثلاً perimeter_square(4) يدّي ans = 16."
  },
  {
    "front": "مداخل ومخارج متعددة",
    "back": "function [a, F] = acceleration_calculation(v2, v1, t2, t1, m). الاستدعاء: [a, F] = acceleration_calculation(7,4,10,0,2) يدّي a = 0.3000 و F = 0.6000."
  },
  {
    "front": "أنواع الدوال",
    "back": "مداخل ومخارج، مداخل بدون مخارج، مخارج بدون مداخل (moe)، وبدون مداخل ولا مخارج (star). A = star بتدّي Error لأنو ما عندها مخرج. tic و toc مؤقت."
  },
  {
    "front": "المتغيرات المحلية و type",
    "back": "متغيرات الدالة محلية وبتتمسح بعد ما تنتهي، والدالة ما بتشوف متغيرات الـ Workspace إلا مداخلها أو global. type cone بتطبع محتوى الملف بأمان."
  }
]
};
