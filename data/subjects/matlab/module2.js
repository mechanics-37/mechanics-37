/* Module 2 content - authored from Mohamed's lecture2.ppt slides (Nov 28, 2026). Lesson enriched with extra practice walk-throughs and the question bank expanded to 70 for full-topic coverage (Dec 1, 2026) */
var HUB_MODULE_2 = {
  lessonHtml: "<h3>1. مقدمة وأهداف المحاضرة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Overview &amp; Learning Objectives)</bdi></h3>\n<p>المحاضرة دي بتبني على الأساس اللي اتعلمناه في المحاضرة الأولى: ماتلاب فيه <strong>مكتبة ضخمة من الدوال الجاهزة <bdi dir=\"ltr\" class=\"lesson-gloss\">(Built-in Functions)</bdi></strong> اللي بتوفر عليك كتابة الحسابات من الصفر، وفيها <strong>متغيرات معرفة مسبقاً</strong> زي pi و i، وبتتعامل مع <strong>كثيرات الحدود</strong> كمتجهات عادية.</p>\n<p>بنهاية المحاضرة ح تكون قادر على:</p>\n<ul><li>التحكم في صيغة عرض الأرقام بأوامر format.</li>\n<li>استخدام الدوال الرياضية الأساسية ودوال التقريب والدوال المثلثية ودوال الأعداد المركبة.</li>\n<li>التعامل مع المتغيرات المعرفة مسبقاً (ans, pi, eps, inf, NaN, i, j, clock, date).</li>\n<li>استخدام دوال المصفوفات: length, size, reshape, diag ودوال التحليل زي mean, max, sort, det, dot, cross.</li>\n<li>تمثيل كثيرات الحدود كمتجهات معاملات وحساب قيمتها وجذورها وضربها وقسمتها.</li></ul>\n<h3>2. صيغ عرض الأرقام <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Display Formats)</bdi></h3>\n<p>خلينا نمشي براحة خطوة خطوة. أول حاجة، الأمر <code>format</code> ما بيغير الحساب أبداً. الرقم المتخزن جوّا ماتلاب هو هو بدقته الكاملة، format بس بيغير الشكل اللي بيطلع ليك في الشاشة. يعني لو غيّرت الصيغة ورجعت حسبت، الناتج ما بيتأثر.</p>\n<p>عشان نفهم كل صيغة، ح نمشي على نفس المثال بتاع المحاضرة: 351 قسمة 7. الناتج الحقيقي 50.142857142857… وكسور ما بتخلص.</p>\n<p><strong><code>format short</code></strong>: ده الوضع الافتراضي، بيعرض 4 خانات بعد الفاصلة. جرّب:</p>\n<div class=\"code\">&gt;&gt; format short\n&gt;&gt; 351/7\nans = 50.1429</div>\n<p>لاحظ آخر خانة. الرقم الحقيقي بعد الفاصلة 142857… يعني الخانة الرابعة 8 واللي وراها 57. دي أكبر من النص، فالـ 8 اتقرّبت لفوق وبقت 9. عشان كده طلعت 50.1429 مش 50.1428.</p>\n<p><strong><code>format long</code></strong>: نفس الرقم بالظبط، بس بخانات أكتر بكثير:</p>\n<div class=\"code\">&gt;&gt; format long\n&gt;&gt; 351/7\nans = 50.14285714285715</div>\n<p>المهم تفهمه: الشكلين ديل نفس الرقم، واحد مختصر وواحد مفصّل، وما في أي حاجة اتغيّرت جوّا الذاكرة. لو شكيت، اكتب format short ورجّع احسب، ح يطلع 50.1429 تاني.</p>\n<p><strong><code>format short e</code> و <code>format long e</code></strong>: الصيغة العلمية. الحرف e معناه \"ضرب 10 أس\"، يعني e+01 يعني اضرب في 10 مرة واحدة:</p>\n<div class=\"code\">&gt;&gt; format short e\n&gt;&gt; 351/7\nans = 5.0143e+01</div>\n<p>خطوة خطوة: 5.0143e+01 يعني 5.0143 × 10 = 50.143، نفس الرقم. long e نفس الفكرة بخانات أكتر: 5.014285714285715e+01.</p>\n<p>الصيغة العلمية بتبان فايدتها مع الأرقام الكبيرة أو الصغيرة جداً. مثال إضافي:</p>\n<div class=\"code\">&gt;&gt; 123456.789\nans = 1.2346e+05</div>\n<p>يعني 1.2346 × 10^5، وده أسرع قراية من 123456.789 على طول.</p>\n<p><strong><code>format short g</code></strong>: حرف g يعني general، وماتلاب لحاله بيختار أحسن شكل للرقم بـ 5 خانات مهمة بس:</p>\n<div class=\"code\">&gt;&gt; format short g\n&gt;&gt; 351/7\nans = 50.143</div>\n<p>عدّ الخانات: 5، 0، 1، 4، 3، خمس خانات مهمة بالظبط. وشوف الفرق من short: short بتحسب الخانات بعد الفاصلة، short g بتحسب كل الخانات المهمة في الرقم كلو.</p>\n<p>وعشان تشوف الفرق عملي، مثال إضافي برقم كبير شوية:</p>\n<div class=\"code\">&gt;&gt; format short\n&gt;&gt; 12345.678\nans = 1.2346e+04</div>\n<p>شفت؟ من غير ما تطلب، short لجأت للصيغة العلمية لأن الرقم كبير. هسي جرّب نفس الرقم بـ short g:</p>\n<div class=\"code\">&gt;&gt; format short g\n&gt;&gt; 12345.678\nans = 12346</div>\n<p>short g اختارت الشكل الأوضح: خمس خانات مهمة (1، 2، 3، 4، 5 والستة قرّبت الأخيرة) وخلص. دي الفكرة بتاعتها: بتديك أحسن تمثيل ممكن في خمس خانات، سواء كان عادي أو علمي.</p>\n<p>وحاجة أخيرة: لو كتبت <code>format</code> لوحدها من غير تحديد، بترجع للوضع الافتراضي short.</p>\n<p><strong>خلاصة الموضوع:</strong> format بيغير شكل العرض بس وما بيغير الحساب. short أربع خانات بعد الفاصلة وبتتحول للصيغة العلمية لحالها لو الرقم كبير أو صغير جداً، long خانات كتيرة، e صيغة علمية دايماً، و short g ماتلاب بيختار أحسن شكل بخمس خانات مهمة.</p>\n<p><strong>اتأكد من نفسك:</strong> لو كتبت <code>format short</code> وبعدين <code>100/3</code>، شنو بيطلع؟ فكّر شوية قبل ما تقرأ الجواب… بيطلع 33.3333، أربع خانات بعد الفاصلة. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع للنقطة دي براحة وبعدها كمّل للموضوع التاني.</p>\n\n<h3>3. الدوال الرياضية الأساسية <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Elementary Math Functions)</bdi></h3>\n<p>الدالة في ماتلاب بنكتب اسمها وبعدها الرقم بين قوسين، وهي بترجع ليك الناتج على طول. زي ما بتقول ليها \"جيبي لي الجذر التربيعي للرقم ده\". في الموضوع ده عندنا <code>abs</code> و <code>sqrt</code> و <code>sign</code>، وأربع دوال تقريب، وبعدين <code>rem</code>، وفي الآخر <code>exp</code> و <code>log</code> و <code>log10</code>. خلينا نمشي عليهم واحد واحد براحة.</p>\n<p><code>abs</code>: القيمة المطلقة، يعني بتشيل الإشارة السالبة وبتديك الرقم موجب دايماً:</p>\n<div class=\"code\">&gt;&gt; abs(-7.5)\nans = 7.5000</div>\n<p><code>sqrt</code>: الجذر التربيعي:</p>\n<div class=\"code\">&gt;&gt; sqrt(144)\nans = 12</div>\n<div class=\"code\">&gt;&gt; sqrt(2)\nans = 1.4142</div>\n<p><code>sign</code>: بتديك إشارة الرقم، مش قيمته. لو الرقم سالب بترجع -1، لو صفر بترجع 0، ولو موجب بترجع 1:</p>\n<div class=\"code\">&gt;&gt; sign(-5)\nans = -1</div>\n<div class=\"code\">&gt;&gt; sign(0)\nans = 0</div>\n<div class=\"code\">&gt;&gt; sign(9)\nans = 1</div>\n<p>دلوقتي دوال التقريب الأربعة: <code>round</code> و <code>fix</code> و <code>floor</code> و <code>ceil</code>. كلها بتتعامل مع الكسر، لكن كل واحدة بطريقتها. عشان نحس بالفرق، خلينا ناخد 13/6 ودي 2.1667:</p>\n<div class=\"code\">&gt;&gt; round(13/6)\nans = 2</div>\n<div class=\"code\">&gt;&gt; fix(13/6)\nans = 2</div>\n<div class=\"code\">&gt;&gt; floor(13/6)\nans = 2</div>\n<div class=\"code\">&gt;&gt; ceil(13/6)\nans = 3</div>\n<p>مع الرقم الموجب التلاتة الأوائل طلعوا نفس الشي، عشان كده ناس كتيرة بتخربط بينهم. الفرق الحقيقي بيظهر مع السالب. خد -13/6، ودي -2.1667:</p>\n<div class=\"code\">&gt;&gt; round(-13/6)\nans = -2</div>\n<div class=\"code\">&gt;&gt; fix(-13/6)\nans = -2</div>\n<div class=\"code\">&gt;&gt; floor(-13/6)\nans = -3</div>\n<div class=\"code\">&gt;&gt; ceil(-13/6)\nans = -2</div>\n<p>اتخيّل خط الأرقام قدامك: <code>floor</code> دايماً بتروح لليسار (للأصغر)، و <code>ceil</code> دايماً لليمين (للأكبر)، و <code>fix</code> دايماً ناحية الصفر يعني بتقطع الكسر وبس. و <code>round</code> بتدور أقرب عدد صحيح، ولو الكسر نص بالظبط بتروح بعيد عن الصفر:</p>\n<div class=\"code\">&gt;&gt; round(2.5)\nans = 3</div>\n<div class=\"code\">&gt;&gt; round(-2.5)\nans = -3</div>\n<p>بعدها <code>rem</code>، ودي باقي القسمة (اسمها التاني modulus). <code>rem(17, 5)</code> يعني: 17 فيها كم 5؟ فيها 3 خمسات يعني 15، والباقي 2:</p>\n<div class=\"code\">&gt;&gt; rem(17, 5)\nans = 2</div>\n<p>ولو القسمة تامة الباقي صفر، زي <code>rem(10, 2)</code>. ومن أمثلة المحاضرة: <code>rem(25, 4)</code> بيدي 1، و <code>rem(100, 21)</code> بيدي 16 لأن 21 أربع مرات بتسوي 84 والباقي 16. وتنبيه صغير: لو الرقم الأول سالب، الناتج بياخد إشارته:</p>\n<div class=\"code\">&gt;&gt; rem(-7, 3)\nans = -1</div>\n<p>وفي الآخر الدوال الأسية واللوغاريتمات. <code>exp(x)</code> بتحسب e أس x، و e ده رقم مشهور تقريباً 2.718282:</p>\n<div class=\"code\">&gt;&gt; exp(1)\nans = 2.7183</div>\n<div class=\"code\">&gt;&gt; exp(2)\nans = 7.3891</div>\n<p>هسي انتبه للنقطة دي كويس، لأنها أشهر غلطة: <code>log</code> في ماتلاب هي اللوغاريتم الطبيعي، أساسها e، مش 10. عشان كده <code>log</code> بتلغي <code>exp</code> وبترد الرقم الأصلي:</p>\n<div class=\"code\">&gt;&gt; log(exp(2))\nans = 2</div>\n<p>ولو كتبت <code>log(100)</code> متوقع 2، ح تتفاجأ:</p>\n<div class=\"code\">&gt;&gt; log(100)\nans = 4.6052</div>\n<p>اللي بالأساس 10 هي <code>log10</code>. دي اللي بتديك الإجابة اللي في بالك:</p>\n<div class=\"code\">&gt;&gt; log10(100)\nans = 2</div>\n<div class=\"code\">&gt;&gt; log10(1000)\nans = 3</div>\n<p><strong>خلاصة الموضوع:</strong> <code>abs</code> بتشيل الإشارة، <code>sqrt</code> الجذر، <code>sign</code> إشارة الرقم، <code>round</code> أقرب صحيح، <code>fix</code> بتقطع الكسر ناحية الصفر، <code>floor</code> لتحت دايماً، <code>ceil</code> لفوق دايماً، <code>rem</code> باقي القسمة، <code>exp</code> أساسها e، <code>log</code> لوغاريتم طبيعي، و <code>log10</code> بالأساس 10. وركّز على الفرق بين التقريبات الأربعة مع الأرقام السالبة.</p>\n<p><strong>اتأكد من نفسك:</strong> شنو ناتج <code>ceil(-7/2)</code>؟ فكّر شوية… -7/2 هي -3.5، و <code>ceil</code> بتروح لفوق يعني ناحية اليمين في خط الأرقام، فبيطلع -3. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع لجزء التقريب براحة وبعدها كمّل.</p><h3>4. دوال التقريب <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Round-off Functions)</bdi></h3>\n<p>الموضوع ده فيه جزأين. الجزء الأول مراجعة سريعة لدوال التقريب اللي خديناها في موضوع الدوال الأساسية، بأمثلة المحاضرة نفسها. والجزء التاني جديد علينا: الأعداد المركبة، وفيها خمس دوال: <code>real</code> و <code>imag</code> و <code>abs</code> و <code>angle</code> و <code>conj</code>.</p>\n<p>نبدأ بالمراجعة. عندنا أربع دوال بتتعامل مع الكسر، والفرق بينهم بيظهر في الاتجاه:</p>\n<div class=\"code\">&gt;&gt; round(20/6)\nans = 3</div>\n<p>20/6 هي 3.3333، وأقرب عدد صحيح ليها 3. <code>fix</code> بتقطع الكسر ناحية الصفر:</p>\n<div class=\"code\">&gt;&gt; fix(13/6)\nans = 2</div>\n<p><code>ceil</code> بتروح لفوق دايماً، حتى لو الكسر صغير:</p>\n<div class=\"code\">&gt;&gt; ceil(13/5)\nans = 3</div>\n<p>وفي السالب <code>floor</code> بتروح لتحت دايماً، يعني للأصغر:</p>\n<div class=\"code\">&gt;&gt; floor(-10/4)\nans = -3</div>\n<p>انتبه هنا: -10/4 هي -2.5، وفيه ناس بتتوقع -2. لكن <code>floor</code> بتروح للأصغر على خط الأرقام، فبيطلع -3. لو عايز تراجع الفروق دي بأمثلة أكتر، ارجع لموضوع الدوال الأساسية.</p>\n<p>ومن جدول المحاضرة مثالين زيادة للتمرين: <code>rem(14,3)</code> بيدي 2، لأن 14 فيها 4 تلاتات يعني 12 والباقي 2. و <code>sign(7)</code> بيدي 1 لأن الرقم موجب.</p>\n<p><strong>خلاصة الجزء ده:</strong> <code>round</code> لأقرب صحيح، <code>fix</code> بتقطع الكسر ناحية الصفر، <code>ceil</code> لفوق دايماً، و <code>floor</code> لتحت دايماً، والفرق بيبان أوضح مع السالب.</p><h3>5. الدوال المثلثية والهايبرولية <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Trigonometric &amp; Hyperbolic)</bdi></h3>\n<p>قبل أي دالة في الموضوع ده، احفظ الجملة دي كويس: ماتلاب بيشتغل بالراديان، ما بالدرجات. يعني لما تكتب <code>sin(30)</code>، ماتلاب ما بيفهم إنك قاصد 30 درجة. دي أكثر نقطة بتضيّع ناس في الموضوع ده، عشان كده ح نرجع ليها كتير. عندنا <code>sin</code> و <code>cos</code> و <code>tan</code> وعكساتها، وبعدين <code>atan2</code>، وفي الآخر الدوال الهايبربولية. خلينا نمشي براحة.</p>\n<p>نبدأ بالمثلثية العادية. <code>pi</code> في ماتلاب هي العدد π، وπ/6 راديان هي نفسها 30 درجة، وπ/3 هي 60 درجة، وπ/4 هي 45 درجة:</p>\n<div class=\"code\">&gt;&gt; sin(pi/6)\nans = 0.5000</div>\n<div class=\"code\">&gt;&gt; cos(pi/3)\nans = 0.5000</div>\n<div class=\"code\">&gt;&gt; tan(pi/4)\nans = 1</div>\n<div class=\"code\">&gt;&gt; sin(pi/2)\nans = 1</div>\n<p>دلوقتي الغلطة المشهورة. لو كتبت <code>sin(30)</code> وانت قاصد 30 درجة:</p>\n<div class=\"code\">&gt;&gt; sin(30)\nans = -0.9880</div>\n<p>طلع رقم غريب، لأن ماتلاب اعتبر 30 دي راديان، مش درجات. الحل بسيط: حوّل الدرجات لراديان بضربها في <code>pi</code> وقسمتها على 180:</p>\n<div class=\"code\">&gt;&gt; sin(30*pi/180)\nans = 0.5000</div>\n<p>ولاحظ حاجة غريبة تانية، ممكن تلاقيك في يوم:</p>\n<div class=\"code\">&gt;&gt; sin(pi)\nans = 1.2246e-16</div>\n<p>من الرياضيات <code>sin(π)</code> المفروض صفر بالظبط. الرقم الصغير ده جه عشان الكمبيوتر بيقرّب π لرقم محدود الخانات، فالناتج بيطلق قريب من الصفر بس ما صفر تماماً. لا تتفاجأ بيه، ده في الأصل صفر.</p>\n<p>بعدها العكسيات: <code>asin</code> و <code>acos</code> و <code>atan</code>. دي بتعمل العكس، بتديها القيمة وبترجع ليك الزاوية، وبرضه بالراديان:</p>\n<div class=\"code\">&gt;&gt; asin(0.5)\nans = 0.5236</div>\n<div class=\"code\">&gt;&gt; acos(0.5)\nans = 1.0472</div>\n<div class=\"code\">&gt;&gt; atan(1)\nans = 0.7854</div>\n<p>لو عايز الزاوية بالدرجات، اضرب في 180 واقسم على <code>pi</code>:</p>\n<div class=\"code\">&gt;&gt; asin(0.5)*180/pi\nans = 30.0000</div>\n<p>هسي في دالة ذكية اسمها <code>atan2</code>. بتاخد رقمين، y و x، وبتعرف من إشاراتهم الزاوية دي في أي ربع من الدائرة:</p>\n<div class=\"code\">&gt;&gt; atan2(1, 1)\nans = 0.7854</div>\n<div class=\"code\">&gt;&gt; atan2(1, -1)\nans = 2.3562</div>\n<div class=\"code\">&gt;&gt; atan2(-1, -1)\nans = -2.3562</div>\n<p>الأولى 45 درجة (الربع الأول)، التانية 135 درجة (الربع التاني)، والتالتة سالب 135 (الربع التالت). قارن دي بـ <code>atan</code> العادية: لو كتبت <code>atan(1/-1)</code> بتحسب النسبة أولاً وتديك -0.7854 يعني سالب 45 درجة، وده غلط لو النقطة بتاعتك أصلها في الربع التاني. عشان كده <code>atan2</code> أحسن لما تكون شغال بنقطة ليها x و y.</p>\n<p>وفي الآخر الدوال الهايبربولية: <code>sinh</code> و <code>cosh</code> و <code>tanh</code> وعكساتها. شغلها مختلف تماماً، ما ليه علاقة بالزوايا:</p>\n<div class=\"code\">&gt;&gt; sinh(1)\nans = 1.1752</div>\n<div class=\"code\">&gt;&gt; cosh(1)\nans = 1.5431</div>\n<div class=\"code\">&gt;&gt; tanh(1)\nans = 0.7616</div>\n<p>والعكسيات:</p>\n<div class=\"code\">&gt;&gt; asinh(1)\nans = 0.8814</div>\n<div class=\"code\">&gt;&gt; acosh(2)\nans = 1.3170</div>\n<div class=\"code\">&gt;&gt; atanh(0.5)\nans = 0.5493</div>\n<p><strong>خلاصة الموضوع:</strong> ماتلاب بيشتغل بالراديان، حوّل الدرجات بضربها في <code>pi</code>/180، ولو رجّعت زاوية لدرجات اضرب في 180/<code>pi</code>. <code>sin(pi)</code> بتطلع رقم صغير جداً مش صفر بالظبط وده طبيعي. واستخدم <code>atan2(y, x)</code> لما الربع مهم.</p>\n<p><strong>اتأكد من نفسك:</strong> شنو ناتج <code>cos(pi)</code>؟ فكّر شوية… <code>cos(π)</code> هي نفسها <code>cos(180°)</code>، وبيطلع -1. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع لأول جزء في الموضوع براحة وبعدها كمّل.</p><h3>6. دوال الأعداد المركبة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Complex Number Functions)</bdi></h3>\n<p>دلوقتي الأعداد المركبة. العدد المركب له جزأين: جزء حقيقي وجزء تخيلي. بنكتبه في ماتلاب زي ده:</p>\n<div class=\"code\">&gt;&gt; z = 3 + 4i\nz = 3.0000 + 4.0000i</div>\n<p>التلاتة هي الجزء الحقيقي، والأربعة هي الجزء التخيلي. الخمس دوال بيفكّوه لأجزاء:</p>\n<div class=\"code\">&gt;&gt; real(z)\nans = 3</div>\n<div class=\"code\">&gt;&gt; imag(z)\nans = 4</div>\n<div class=\"code\">&gt;&gt; conj(z)\nans = 3.0000 - 4.0000i</div>\n<p><code>real</code> بترجع الجزء الحقيقي، <code>imag</code> بترجع الجزء التخيلي، و <code>conj</code> وهي المرافق بتقلب إشارة الجزء التخيلي بس. بعدها <code>abs</code>، ودي بترجع طول العدد المركب يعني المسافة بتاعتو من الصفر. هنا الجذر التربيعي لـ 9 زائد 16، وده 5:</p>\n<div class=\"code\">&gt;&gt; abs(z)\nans = 5</div>\n<p>و <code>angle</code> بترجع الزاوية بالراديان:</p>\n<div class=\"code\">&gt;&gt; angle(z)\nans = 0.9273</div>\n<p>ولو عايزها بالدرجات، نفس التحويل بتاع الموضوع الفات، اضرب في 180 واقسم على <code>pi</code>:</p>\n<div class=\"code\">&gt;&gt; angle(z)*180/pi\nans = 53.1301</div>\n<p>والحاجة الحلوة إن ماتلاب بيحسب بالأعداد المركبة عادي، زي ما بيحسب بأي أرقام:</p>\n<div class=\"code\">&gt;&gt; (3+4i)*(1-2i)\nans = 11.0000 - 2.0000i</div>\n<div class=\"code\">&gt;&gt; (2+3i)*(1+i)\nans = -1.0000 + 5.0000i</div>\n<div class=\"code\">&gt;&gt; (2+3i)/(1+i)\nans = 2.5000 + 0.5000i</div>\n<p>لو ضربت الأولى بايدك: كل حد في كل حد، و i² بـ -1، ح يطلع ليك 11 ناقص 2i نفس الشي. وبالمناسبة:</p>\n<div class=\"code\">&gt;&gt; i^2\nans = -1.0000 + 0.0000i</div>\n<p>وده التعريف الأساسي بتاع الوحدة التخيلية: مربعها سالب واحد.</p>\n<p>تنبيه مهم: جدول المحاضرة كاتب أوصاف الدوال الأربعة <code>real</code> و <code>imag</code> و <code>abs</code> و <code>angle</code> متبدلة في بعض، يعني الوصف مش قدام الدالة الصح. اعتمد على اللي فوق ده، هو الصح.</p>\n<p><strong>خلاصة الموضوع:</strong> <code>real</code> الجزء الحقيقي، <code>imag</code> التخيلي، <code>conj</code> بتقلب إشارتو، <code>abs</code> الطول، و <code>angle</code> الزاوية بالراديان.</p>\n<p><strong>اتأكد من نفسك:</strong> شنو ناتج <code>conj(2-5i)</code>؟ فكّر شوية… <code>conj</code> بتقلب إشارة الجزء التخيلي بس، فـ 2-5i بتبقى 2+5i. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع لجزء الأعداد المركبة براحة وبعدها كمّل.</p><h3>7. المتغيرات المعرفة مسبقاً <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Predefined Variables)</bdi></h3>\n<p>ماتلاب جاي ومعاه متغيرات معرفة من الأول، جاهزة تستخدمها من غير ما تعملها بنفسك. عندنا <code>ans</code> و <code>pi</code> و <code>eps</code> و <code>inf</code> و <code>NaN</code> و <code>i</code> و <code>j</code> و <code>clock</code> و <code>date</code>. خلينا نمشي عليهم براحة، لأن فيهم فروق صغيرة بتفرق.</p>\n<p><code>ans</code> بتشيل ناتج آخر تعبير ما خزنته في متغير. جرّب:</p>\n<div class=\"code\">&gt;&gt; 7*6\nans = 42</div>\n<div class=\"code\">&gt;&gt; ans + 1\nans = 43</div>\n<p>شفت؟ أول سطر ما فيهو علامة يساوي، فالناتج راح لـ <code>ans</code>. وتاني سطر استخدمناها على طول واتحدثت بالناتج الجديد. <code>pi</code> هي العدد π:</p>\n<div class=\"code\">&gt;&gt; pi\nans = 3.1416</div>\n<p>و <code>eps</code> بدون مدخل هي الفرق بين 1.0 وأقرب عدد <code>double</code> أكبر منو. الفرق بين الأعداد العشرية الممثلة بيتغيّر حسب القيمة:</p>\n<div class=\"code\">&gt;&gt; eps\nans = 2.2204e-16</div>\n<p>دلوقتي نقطتين ناس كتيرة بتخلط بينهم: <code>inf</code> و <code>NaN</code>. اتنيناتهم بيظهروا من القسمة على صفر، بس في فرق مهم. لو قسمت رقم غير صفري على صفر بيطلع <code>inf</code> يعني ما لا نهاية، ومعاه رسالة تحذير:</p>\n<div class=\"code\">&gt;&gt; 1/0\nans = Inf</div>\n<p>لكن لو قسمت صفر على صفر، النتيجة غير معرفة أصلاً، فماتلاب بيرجع <code>NaN</code> يعني \"مش رقم\":</p>\n<div class=\"code\">&gt;&gt; 0/0\nans = NaN</div>\n<p>احفظ الفرق ده: قسمة على صفر بـ <code>inf</code>، وصفر على صفر بـ <code>NaN</code>.</p>\n<p>بعدها <code>i</code> و <code>j</code>، واتنيناتهم الوحدة التخيلية جذر السالب واحد:</p>\n<div class=\"code\">&gt;&gt; i\nans = 0.0000 + 1.0000i</div>\n<p>وتنبيه مهم هنا: <code>i</code> و <code>j</code> متغيرات عادية، مش محمية. لو كتبت <code>i</code> = 5 وخزنت فيها قيمة، بتفقد معناها كوحدة تخيلية لحد ما تعمل <code>clear</code> <code>i</code> وترجعها. عشان كده في ناس بتفضل تستخدم 1i بدل <code>i</code> في الحسابات، عشان ما تتلخبط لو <code>i</code> اتخزن فيها رقم.</p>\n<p>وفي الآخر اتنين بيعرفوك بالوقت. <code>clock</code> بترجع الوقت الحالي كمتجه صف من ست عناصر بالترتيب: سنة، شهر، يوم، ساعة، دقيقة، ثانية:</p>\n<div class=\"code\">&gt;&gt; clock\nans = 2026.0000   12.0000    1.0000    9.0000   30.0000   15.1234</div>\n<p>و <code>date</code> بترجع التاريخ الحالي كنص:</p>\n<div class=\"code\">&gt;&gt; date\nans = '01-Dec-2026'</div>\n<p>طبعاً الأرقام دي ح تكون مختلفة عندك حسب وقت ما تجرب.</p>\n<p><strong>خلاصة الموضوع:</strong> <code>ans</code> ناتج آخر تعبير، <code>pi</code> و <code>eps</code> ثوابت جاهزة، 1/0 بيدي <code>Inf</code> و 0/0 بيدي <code>NaN</code> والفرق ده مهم، <code>i</code> و <code>j</code> الوحدة التخيلية ولو خزنت فيهم قيمة بتضيع لحد <code>clear</code>، و <code>clock</code> و <code>date</code> للوقت والتاريخ. وقاعدة عامة: ما تسمي متغيراتك بأسماء المتغيرات الجاهزة دي.</p>\n<p><strong>اتأكد من نفسك:</strong> شنو ناتج 0/0 في ماتلاب؟ فكّر شوية… القسمة دي غير معرفة، فماتلاب بيرجع <code>NaN</code>. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع لجزء <code>inf</code> و <code>NaN</code> براحة وبعدها كمّل.</p><h3>8. دوال التعامل مع المصفوفات <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Handling Arrays)</bdi></h3>\n<p>الدوال دي بتشتغل على المتجه أو المصفوفة كلها مرة واحدة، بدل ما تمشي على عنصر عنصر. عندنا دوال الشكل <code>length</code> و <code>size</code> و <code>reshape</code> و <code>diag</code>، وبعدين الإحصاء <code>mean</code> و <code>max</code> و <code>min</code> و <code>sum</code> و <code>sort</code> و <code>median</code> و <code>std</code>، وفي الآخر <code>det</code> و <code>dot</code> و <code>cross</code>. خلينا نمشي براحة.</p>\n<p>نبدأ بدوال الشكل. <code>length</code> بتديك عدد عناصر المتجه:</p>\n<div class=\"code\">&gt;&gt; length([5 9 2 4])\nans = 4</div>\n<p>و <code>size</code> بتديك الأبعاد، عدد الصفوف وبعدها عدد الأعمدة:</p>\n<div class=\"code\">&gt;&gt; A = [1 2 3; 4 5 6];\n&gt;&gt; size(A)\nans = 2     3</div>\n<p>يعني صفين وتلاتة أعمدة. <code>reshape</code> بتغيّر شكل البيانات من غير ما تغيّر الأرقام نفسها، بشرط عدد العناصر يفضل هو هو:</p>\n<div class=\"code\">&gt;&gt; reshape(1:6, 3, 2)\nans =\n     1     4\n     2     5\n     3     6</div>\n<p>انتبه للنقطة دي: ماتلاب بيملي بالأعمدة، مش بالصفوف. فالعمود الأول اخد 1 2 3 والتاني اخد 4 5 6. و <code>diag</code> ليها وجهين: لو اديتها متجه بتبني مصفوفة قطرية:</p>\n<div class=\"code\">&gt;&gt; diag([1 2 3])\nans =\n     1     0     0\n     0     2     0\n     0     0     3</div>\n<p>ولو اديتها مصفوفة، بتستخرج ليك عناصر القطر كمتجه. يعني <code>diag([1 8 3; 4 2 6; 7 8 3])</code> بترجع 1 و 2 و 3.</p>\n<p>ولأن الدكتور طالب تتمرن على كل عبارات الجدول في ماتلاب، دي أمثلة الجدول نفسها، جرّبها بيدك:</p>\n<div class=\"code\">&gt;&gt; A = [2 3 0 8 11; 6 17 5 7 1];\n&gt;&gt; size(A)\nans = 2     5</div>\n<div class=\"code\">&gt;&gt; A = [3 1 4; 9 0 7];\n&gt;&gt; B = reshape(A, 3, 2)\nB =\n     3     0\n     9     4\n     1     7</div>\n<div class=\"code\">&gt;&gt; v = [3 2 1];\n&gt;&gt; A = diag(v)\nA =\n     3     0     0\n     0     2     0\n     0     0     1</div>\n<p>لاحظ في مثال reshape: الملء بالأعمدة زي ما شرحنا، العمود الأول اخد 3 و 9 و 1.</p><h3>9. دوال تحليل المصفوفات <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Built-in Array Functions)</bdi></h3>\n<p>دلوقتي الإحصاء. خلينا ناخد الأرقام 4 9 2 7 8 ونطبق عليها كل حاجة:</p>\n<div class=\"code\">&gt;&gt; mean([4 9 2 7 8])\nans = 6</div>\n<p>المتوسط: بنجمع الكل، 30، ونقسم على عددهم، 5. <code>max</code> أكبر رقم و <code>min</code> أصغر رقم و <code>sum</code> المجموع:</p>\n<div class=\"code\">&gt;&gt; max([4 9 2 7 8])\nans = 9</div>\n<div class=\"code\">&gt;&gt; min([4 9 2 7 8])\nans = 2</div>\n<div class=\"code\">&gt;&gt; sum([4 9 2 7 8])\nans = 30</div>\n<p>ومن أمثلة المحاضرة، <code>max</code> تقدر ترجع ليك حاجتين: القيمة وموقع أول ظهور ليها:</p>\n<div class=\"code\">&gt;&gt; [d, n] = max([3 7 2 16 9 5 18 13 0 4])\nd = 18\nn = 7</div>\n<p><code>sort</code> بترتب من الأصغر للأكبر، و <code>median</code> بترجع الرقم اللي في النص بعد الترتيب:</p>\n<div class=\"code\">&gt;&gt; sort([4 9 2 7 8])\nans = 2     4     7     8     9</div>\n<div class=\"code\">&gt;&gt; median([4 9 2 7 8])\nans = 7</div>\n<p>لاحظ: المتوسط طلع 6 والوسيط طلع 7، ما نفس الشي. الوسيط هو اللي في النص بعد الترتيب، مش المتوسط. ولو عدد العناصر زوجي، <code>median</code> بتاخد متوسط العنصرين اللي في النص، زي <code>median([3 7 2 16])</code> بتديك 5 لأنها (3+7)/2. و <code>std</code> هي الانحراف المعياري، بتقيس الأرقام متباعدة قدر شنو عن متوسطها:</p>\n<div class=\"code\">&gt;&gt; std([4 9 2 7 8])\nans = 2.9155</div>\n<p>وأمثلة جدول المحاضرة على المتجه A = [3 7 2 16]، طبّقها بنفسك:</p>\n<div class=\"code\">&gt;&gt; A = [3 7 2 16];\n&gt;&gt; mean(A)\nans = 7\n&gt;&gt; max(A)\nans = 16\n&gt;&gt; min(A)\nans = 2\n&gt;&gt; sum(A)\nans = 28\n&gt;&gt; sort(A)\nans = 2     3     7    16\n&gt;&gt; std(A)\nans = 6.3770</div>\n<p>ومن الجدول برضه: <code>dot([5 6 7], [4 3 2])</code> بيدي 52، يعني 5 في 4 زائد 6 في 3 زائد 7 في 2.</p>\n<p>وفي الآخر تلات دوال مهمين. <code>det</code> بتحسب المحدد للمصفوفة المربعة:</p>\n<div class=\"code\">&gt;&gt; det([2 1; 3 4])\nans = 5</div>\n<p>عشان 2 في 4 ناقص 1 في 3 يعني 8 ناقص 3. ومن أمثلة المحاضرة <code>det([1 2; 3 4])</code> بيدي -2. <code>dot</code> هي الضرب النقطي بمتجهين، بتضرب كل عنصر في نظيره وتجمع:</p>\n<div class=\"code\">&gt;&gt; dot([1 2 3], [4 5 6])\nans = 32</div>\n<p>عشان 1 في 4 زائد 2 في 5 زائد 3 في 6 يعني 4 زائد 10 زائد 18. و <code>cross</code> هو الضرب الاتجاهي، والمتجهين لازم يكونوا 3 عناصر:</p>\n<div class=\"code\">&gt;&gt; cross([1 0 0], [0 1 0])\nans = 0     0     1</div>\n<p>يعني محور x ضرب اتجاهي في محور y بيديك محور z. ومن أمثلة المحاضرة: <code>cross([5 6 7], [4 3 2])</code> بيديك -9 18 -9.</p>\n<p><strong>خلاصة الموضوع:</strong> <code>size</code> للأبعاد و <code>length</code> للعدد، <code>reshape</code> بتغيّر الشكل وبتملي بالأعمدة، <code>diag</code> بتبني من متجه وبتستخرج من مصفوفة. <code>mean</code> و <code>max</code> و <code>min</code> و <code>sum</code> للإحصاء الأساسي، <code>sort</code> للترتيب، <code>median</code> للنص بعد الترتيب، و <code>std</code> للانحراف. وخلي في بالك: <code>dot</code> بترجع رقم واحد، لكن <code>cross</code> بترجع متجه.</p>\n<p><strong>اتأكد من نفسك:</strong> شنو ناتج <code>median([5 1 9 3 7])</code>؟ فكّر شوية… نرتب الأول: 1 3 5 7 9، والرقم اللي في النص هو 5. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع لجزء الإحصاء براحة وبعدها كمّل.</p><h3>10. تمرين: استخراج عناصر من مصفوفة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Matrix Extraction Exercise)</bdi></h3>\n<p>عندنا المصفوفة a (6×6) دي:</p>\n<div class=\"code\">a = [ 1  9 17 21 10  2;\n     13  5 27 30  6 14;\n     23 14 23  5 56 24;\n     25 29 47 67 32 26;\n     15  7 28 32  8 16;\n      3 11 20 22 12  4 ]</div>\n<p>المطلوب: اكتب تعبير ماتلاب مناسب لاستخراج كل جزء:</p>\n<table class=\"cs-table\">\n<tr><th>الجزء المطلوب</th><th>التعبير</th></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[13 5 27 30 6 14]</bdi></td><td><code>a(2,:)</code> (الصف الثاني كلو)</td></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[1 2; 3 4]</bdi> (أركان المصفوفة)</td><td><code>a([1 6],[1 6])</code></td></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[17 30]</bdi></td><td><code>[a(1,3) a(2,4)]</code></td></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[6; 56; 32; 8]</bdi></td><td><code>a(2:5,5)</code></td></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[2 6 5 47 7 3]</bdi> (القطر العكسي)</td><td><code>diag(fliplr(a))'</code></td></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[56 5; 32 67]</bdi></td><td><code>a(3:4,[5 4])</code></td></tr>\n<tr><td><bdi dir=\"ltr\" class=\"lesson-matrix\">[13 30 14]</bdi></td><td><code>a(2,[1 4 6])</code></td></tr>\n</table>\n<h3>11. كثيرات الحدود <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Polynomials)</bdi></h3>\n<p>الموضوع الأخير في المحاضرة. في ماتلاب كثيرة الحدود بنكتبها كمتجه من معاملاتها، مرتبة من أعلى أس لأقل أس. يعني x³ - 6x² + 11x - 6 بنكتبها زي ده:</p>\n<div class=\"code\">&gt;&gt; p = [1 -6 11 -6]\np = 1    -6    11    -6</div>\n<p>والنقطة الجوهرية: أي حد ناقص بتحط مكانه صفر. من مثال المحاضرة: 5s⁵ + 7s⁴ + 2s² - 6s + 10 ما فيها حد s³، فبنحط صفر في مكانه، والمتجه بيكون [5 7 0 2 -6 10]. الصفر التالت ده مكان معامل s³. عندنا أربع دوال: <code>polyval</code> و <code>roots</code> و <code>conv</code> و <code>deconv</code>.</p>\n<p><code>polyval</code> بتحسب قيمة كثيرة الحدود عند رقم معين. بتديها المتجه وبعده الرقم:</p>\n<div class=\"code\">&gt;&gt; polyval(p, 4)\nans = 6</div>\n<p>تحقق بايدك: 4³ يعني 64، ناقص 6 في 16 يعني 96، زائد 11 في 4 يعني 44، ناقص 6. 64 - 96 + 44 - 6 = 6. ولو جربنا <code>polyval(p, 1)</code> بيطلع 0، ومعناها 1 ده جذر لكثيرة الحدود لأنها بتصفر عنده. ومن مثال المحاضرة: <code>polyval([5 7 0 2 -6 10], 2)</code> بيديك 278.</p>\n<p><code>roots</code> بتحسب الجذور، يعني القيم اللي بتخلي كثيرة الحدود بصفر:</p>\n<div class=\"code\">&gt;&gt; roots([1 -5 6])\nans =\n    3.0000\n    2.0000</div>\n<p>وده منطقي: x² - 5x + 6 بتتحلل لـ <bdi dir=\"ltr\" class=\"lesson-gloss\">(x-2)</bdi><bdi dir=\"ltr\" class=\"lesson-gloss\">(x-3)</bdi>. ولو طلبت <code>roots(p)</code> بتاعة التكعيبية اللي فوق بترجع 3 و 2 و 1. لاحظ: عدد الجذور دايماً يساوي أعلى أس، التكعيبية ليها 3 جذور، وبعضها ممكن يطلع مركب وده عادي.</p>\n<p>ومن المحاضرة، جذور متجه المثال الأساسي x = [5 7 0 2 -6 10] نفسه:</p>\n<div class=\"code\">&gt;&gt; roots([5 7 0 2 -6 10])\nans =\n   -1.8652\n   -0.4641 + 1.0832i\n   -0.4641 - 1.0832i\n    0.6967 + 0.5355i\n    0.6967 - 0.5355i</div>\n<p>شفت؟ جذر حقيقي واحد وأربعة جذور مركبة، وده طبيعي لكثيرة حدود من الدرجة الخامسة.</p>\n<p><code>conv</code> بتضرب كثيرتي حدود. بتديها معاملات الأولى والتانية وبترجع معاملات الناتج:</p>\n<div class=\"code\">&gt;&gt; conv([1 2], [1 3])\nans = 1     5     6</div>\n<p>يعني (x + 2) في (x + 3) طلعت x² + 5x + 6. تحقق: x في x يعني x²، وبعدين 3x زائد 2x يعني 5x، وبعدين 2 في 3 يعني 6. ومن مثال المحاضرة: (2x + 5) في (x² + 3x + 7) يعني <code>conv([2 5], [1 3 7])</code> بيديك 2 11 29 35.</p>\n<p><code>deconv</code> هي العكس، القسمة. وبتختلف عن أخواتها في حاجة: بترجع قيمتين، ناتج القسمة q والباقي r:</p>\n<div class=\"code\">&gt;&gt; [q, r] = deconv([1 5 6], [1 2])\nq = 1     3\nr = 0     0     0</div>\n<p>يعني x² + 5x + 6 قسمة (x + 2) بيديك (x + 3) والباقي صفر، قسمة تامة. وده متوقع، لأننا ضربنا (x + 2) في (x + 3) شوية فوق وطلعت لينا x² + 5x + 6 نفسها. لو الباقي r طلع فيه أرقام غير الصفر، معناها القسمة ما تامة والباقي ده جزء من الإجابة.</p>\n<p>ومثال المحاضرة للقسمة: بنقسم ناتج الضرب [2 11 29 35] على [2 5]:</p>\n<div class=\"code\">&gt;&gt; [g, t] = deconv([2 11 29 35], [2 5])\ng = 1     3     7\nt = 0     0     0     0</div>\n<p>الناتج g هو [1 3 7] يعني x² + 3x + 7، وهي نفس الكثيرة اللي ضربناها في مثال conv فوق، والباقي t كله أصفار يعني قسمة تامة.</p>\n<p>خلاصة الموضوع وخلاصة المحاضرة كلها: كثيرة الحدود متجه معاملات مرتب من أعلى أس، وبأصفار مكان الحدود الناقصة. <code>polyval</code> للقيمة عند نقطة، <code>roots</code> للجذور، <code>conv</code> للضرب، و <code>deconv</code> للقسمة وبياخد ناتجين. بعد ده أحسن طريقة تحفظ بيها هي تفتح ماتلاب وتجرب كل أمر بنفسك.</p>\n<p><strong>اتأكد من نفسك:</strong> شنو ناتج <code>polyval([1 0 -4], 3)</code>؟ فكّر شوية… المعاملات دي معناها x² - 4، وعند x بـ 3: 9 ناقص 4 يعني 5. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع لجزء <code>polyval</code> براحة وبعدها كمّل.</p><h3>12. ملخص المحاضرة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Summary)</bdi></h3>\n<ul><li>format بيغير العرض فقط، مش القيمة المخزنة.</li><li>الدوال المثلثية بالراديان، وatan2<bdi dir=\"ltr\" class=\"lesson-gloss\">(y,x)</bdi> بيميز الأربعة أرباع.</li><li>دوال التقريب الأربعة بتختلف في الاتجاه، وبالذات مع السالب.</li><li>eps, inf, NaN, i, j, ans, pi, clock, date متغيرات جاهزة، ما تستخدمها كأسماء لمتغيراتك.</li><li>diag بيبني من متجه وبيستخرج من مصفوفة، وreshape لازم يحافظ على عدد العناصر.</li><li>كثيرة الحدود = متجه معاملات بأصفار للحدود الناقصة، و polyval/roots/conv/deconv بتكمل بعضها.</li></ul>\n<h3>فرق مهم: الباقي مع القيم السالبة</h3><p><code>rem</code> بيتبع إشارة المقسوم وبيستخدم القسمة المقرّبة نحو الصفر، و<code>mod</code> بيتبع إشارة المقسوم عليه وبيستخدم التقريب لأسفل. الاتنين ممكن يتساووا للموجب، لكن هنا بيدّوا نتيجتين مختلفتين.</p><div class=\"code\" dir=\"ltr\" lang=\"en\">rem(-11,4)   % -3\nmod(-11,4)   %  1</div>",
  questions: 
[
  {"cat": "syntax", "q": "Which display setting shows `351/7` as `50.1429`?", "options": ["`format short`", "`format long`", "`format short g`", "`format bank`"], "answer": 0, "ar": "short بيدي أربع خانات بعد النقطة للقيمة دي من غير ما يغيّر الرقم المخزّن."},
  {
    "cat": "syntax",
    "q": "Which command displays 351/7 as 5.0143e+01?",
    "options": [
      "format short",
      "format long e",
      "format short e",
      "format short g"
    ],
    "answer": 2,
    "ar": "الترميز العلمي بـ 4 خانات عشرية هو format short e، وبيديك 5.0143e+01."
  },
  {
    "cat": "syntax",
    "q": "The function ________ computes the square root of x.",
    "options": [
      "root(x)",
      "sqrt(x)",
      "sqr(x)",
      "x^(1/2) only"
    ],
    "answer": 1,
    "ar": "الجذر التربيعي في ماتلاب هو sqrt(x)، الدوال الجاهزة اسمها sqrt مش root."
  },
  {"cat": "output", "q": "What does `[rem(-11,4), mod(-11,4)]` return?", "options": ["`[1 -3]`", "`[-3 1]`", "`[-3 -3]`", "`[1 1]`"], "answer": 1, "ar": "rem بيتبع إشارة المقسوم: −11−4×(−2)=−3. mod بيتبع إشارة المقسوم عليه: −11−4×(−3)=1."},
  {
    "cat": "syntax",
    "q": "The function ________ computes e raised to the power x.",
    "options": [
      "e^x",
      "pow(e,x)",
      "exp(x)",
      "ln(x)"
    ],
    "answer": 2,
    "ar": "exp(x) بتحسب e^x، و e ≈ 2.718282 هو أساس اللوغاريتم الطبيعي. ما في دالة اسمها e^x."
  },
  {
    "cat": "syntax",
    "q": "In MATLAB, log(x) computes:",
    "options": [
      "log base 10 of x",
      "log base 2 of x",
      "the natural logarithm ln x",
      "e^x"
    ],
    "answer": 2,
    "ar": "log(x) هو اللوغاريتم الطبيعي (الأساس e)، ولو عايز الأساس 10 استخدم log10(x)."
  },
  {
    "cat": "syntax",
    "q": "Which inverse tangent function takes (y, x) and returns an angle between -pi and pi?",
    "options": [
      "atan(x)",
      "atan2(y,x)",
      "tan(y/x)",
      "asin(y/x)"
    ],
    "answer": 1,
    "ar": "atan2(y,x) بتاخد y الأول وبعدين x، وبتستخدم إشاراتهم عشان تحدد الربع الصح، فالناتج بين -π و π."
  },
  {
    "cat": "syntax",
    "q": "The function ________ returns the complex conjugate of x.",
    "options": [
      "imag(x)",
      "conj(x)",
      "angle(x)",
      "real(x)"
    ],
    "answer": 1,
    "ar": "conj(x) بترجع المرافق المركب: لو x = a + ib الناتج a - ib (بقلب إشارة الجزء التخيلي)."
  },
  {
    "cat": "syntax",
    "q": "The function ________ extracts the imaginary part of the complex number x.",
    "options": [
      "imag(x)",
      "im(x)",
      "real(x)",
      "angle(x)"
    ],
    "answer": 0,
    "ar": "imag(x) بترجع الجزء التخيلي، real(x) بترجع الجزء الحقيقي."
  },
  {
    "cat": "syntax",
    "q": "Which two predefined variables represent the square root of -1?",
    "options": [
      "i and j",
      "e and pi",
      "inf and NaN",
      "x and y"
    ],
    "answer": 0,
    "ar": "i و j الاتنين معرفين مسبقاً كـ √(-1) يعني 0 + 1.0000i."
  },
  {
    "cat": "syntax",
    "q": "The function ________ returns the dimensions of the array A as a row vector [m n].",
    "options": [
      "length(A)",
      "size(A)",
      "dim(A)",
      "reshape(A)"
    ],
    "answer": 1,
    "ar": "size(A) بترجع متجه صف [m n] فيه عدد الصفوف والأعمدة، أما length بترجع أكبر بُعد."
  },
  {
    "cat": "syntax",
    "q": "The function ________ rearranges an r-by-s matrix into an m-by-n matrix.",
    "options": [
      "resize(A,m,n)",
      "diag(A)",
      "reshape(A,m,n)",
      "size(A,m,n)"
    ],
    "answer": 2,
    "ar": "reshape(A,m,n) بتعيد تشكيل المصفوفة، بشرط r*s = m*n (عدد العناصر ما بيتغير)."
  },
  {
    "cat": "syntax",
    "q": "The command ________ multiplies two polynomials given as coefficient vectors.",
    "options": [
      "poly(x,y)",
      "conv(x,y)",
      "deconv(x,y)",
      "cross(x,y)"
    ],
    "answer": 1,
    "ar": "conv(x,y) بضرب كثيرتي حدود (التلافف بين المعاملات)، و deconv بتقسمهم."
  },
  {
    "cat": "syntax",
    "q": "The command ________ evaluates the polynomial p at the point 2.",
    "options": [
      "roots(p,2)",
      "polyval(p,2)",
      "value(p,2)",
      "conv(p,2)"
    ],
    "answer": 1,
    "ar": "polyval(p,2) بتحسب قيمة كثيرة الحدود p عند النقطة 2."
  },
  {
    "cat": "syntax",
    "q": "The command ________ finds the roots of a polynomial from its coefficient vector.",
    "options": [
      "roots(p)",
      "zeros(p)",
      "solve(p)",
      "poly(p)"
    ],
    "answer": 0,
    "ar": "roots(p) بترجع جذور كثيرة الحدود من متجه المعاملات."
  },
  {"cat": "syntax", "q": "Two lab reports need long displays of `pi`. The first needs fixed-point notation; the second needs scientific notation with an exponent. Which settings fit, in that order?", "options": ["`format long e`, then `format long`", "`format short`, then `format long e`", "`format long`, then `format long e`", "`format long`, then `format short e`"], "answer": 2, "ar": "للقيمة دي long بعرض الخانات بالصيغة العشرية وlong e بعرضها مع الأس. الرقم نفسو ما بتغيّر."},
  {
    "cat": "output",
    "q": "What is the result of round(20/6)?",
    "options": [
      "2",
      "3",
      "3.3333",
      "4"
    ],
    "answer": 1,
    "ar": "20/6 = 3.333، و round بتقرب لأقرب عدد صحيح فيكون الناتج 3."
  },
  {
    "cat": "output",
    "q": "What is the result of fix(13/6)?",
    "options": [
      "2",
      "3",
      "2.1667",
      "2.5"
    ],
    "answer": 0,
    "ar": "13/6 = 2.1667، و fix بتقص الجزء العشري (تقريب تجاه الصفر) فيكون الناتج 2."
  },
  {
    "cat": "output",
    "q": "What is the result of ceil(13/5)?",
    "options": [
      "2",
      "2.6",
      "3",
      "4"
    ],
    "answer": 2,
    "ar": "13/5 = 2.6، و ceil بتقرب لفوق دايماً (تجاه الموجب ما لا نهاية) فيكون الناتج 3."
  },
  {
    "cat": "output",
    "q": "What is the result of floor(-10/4)?",
    "options": [
      "-2",
      "-2.5",
      "-3",
      "-4"
    ],
    "answer": 2,
    "ar": "-10/4 = -2.5، و floor بتقرب لتحت دايماً (تجاه السالب ما لا نهاية) فيكون الناتج -3، مش -2."
  },
  {
    "cat": "output",
    "q": "What is the result of rem(25,4)?",
    "options": [
      "6",
      "1",
      "0.25",
      "4"
    ],
    "answer": 1,
    "ar": "25 = 4×6 + 1، فباقي القسمة 1."
  },
  {
    "cat": "output",
    "q": "What is the result of sign(7)?",
    "options": [
      "0",
      "-1",
      "1",
      "7"
    ],
    "answer": 2,
    "ar": "sign بترجع 1 لأي رقم موجب، -1 للسالب، و 0 للصفر. 7 موجبة فالناتج 1."
  },
  {"cat": "syntax", "q": "Which expression puts the readings in descending order without changing their signs?", "options": ["`sort(abs(x))`", "`sort(x)`", "`sort(-x)`", "`sort(x,'descend')`"], "answer": 3, "ar": "descend من الأكبر للأصغر. الناتج [7 4 −1 −3]؛ ما محتاجين نغيّر الإشارات.", "code": "x = [4 -1 7 -3];"},
  {
    "cat": "output",
    "q": "For A = [2 3 0 8 11; 6 17 5 7 1], what does size(A) return?",
    "options": [
      "10",
      "[5 2]",
      "2     5",
      "11"
    ],
    "answer": 2,
    "ar": "المصفوفة فيها صفين و 5 أعمدة، ف size بترجع المتجه 2 5."
  },
  {
    "cat": "output",
    "q": "What is the result of mean([3 7 2 16])?",
    "options": [
      "5",
      "7",
      "28",
      "6.3770"
    ],
    "answer": 1,
    "ar": "المجموع 28 على 4 عناصر، فالمتوسط 7."
  },
  {"cat": "output", "q": "What does `min(A)` return for the matrix shown?", "options": ["`[3 1 2]`", "`[1 1 1]`", "`[4 9 3]`", "`[1; 1]`"], "answer": 0, "ar": "min(A) على مصفوفة بيشتغل عمود عمود. أصغر عناصر الأعمدة هنا 3 و1 و2.", "code": "A = [4 1 3; 3 9 2];"},
  {
    "cat": "output",
    "q": "What is the result of median([3 7 2 16])?",
    "options": [
      "7",
      "5",
      "4.5",
      "2"
    ],
    "answer": 1,
    "ar": "بعد الترتيب [2 3 7 16] العنصرين النص 3 و 7، ومتوسطهم 5."
  },
  {
    "cat": "output",
    "q": "What is the result of det([1 2; 3 4])?",
    "options": [
      "2",
      "-2",
      "10",
      "-5"
    ],
    "answer": 1,
    "ar": "محدد المصفوفة 2×2 هو 1×4 - 2×3 = 4 - 6 = -2."
  },
  {
    "cat": "output",
    "q": "What is the result of polyval([5 7 0 2 -6 10], 2)?",
    "options": [
      "35",
      "278",
      "10",
      "5552"
    ],
    "answer": 1,
    "ar": "نعوض s=2: 5(32) + 7(16) + 0 + 2(4) - 6(2) + 10 = 160 + 112 + 8 - 12 + 10 = 278."
  },
  {
    "cat": "output",
    "q": "What is the result of conv([2 5],[1 3 7])?",
    "options": [
      "[2 11 29 35]",
      "[3 8 12]",
      "[2 6 14 5 15 35]",
      "[1 3 7 2 5]"
    ],
    "answer": 0,
    "ar": "(2x+5)(x^2+3x+7) = 2x^3 + 11x^2 + 29x + 35، فالمعاملات [2 11 29 35]."
  },
  {
    "cat": "debug",
    "q": "What is the output of `sin(90)`?",
    "options": [
      "`0.8940`",
      "`0`",
      "`1`",
      "`Error`"
    ],
    "answer": 0,
    "ar": "الدوال المثلثية في ماتلاب بتشتغل بالراديان، فـ sin(90) هي جيب 90 راديان = 0.8940. عايز الدرجات استخدم sind(90) أو sin(pi/2)."
  },
  {
    "cat": "debug",
    "q": "The polynomial 5s^5 + 7s^4 + 2s^2 - 6s + 10 is entered as the vector ________.",
    "options": [
      "`[5 7 2 -6 10]`",
      "`[10 -6 2 7 5]`",
      "`[5 7 0 2 -6 10]`",
      "`[5 7 0 2 -6]`"
    ],
    "answer": 2,
    "ar": "الحد الناقص (s^3) بيتحط مكانو صفر، والترتيب تنازلي للأسس. المتجه الصح [5 7 0 2 -6 10]."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code?\n`reshape([3 1 4; 9 0 7], 4, 2)`",
    "options": [
      "A 2 × 3 matrix",
      "Error",
      "`[3 9; 1 0; 4 7; 0 0]`",
      "`[3 0; 9 4; 1 7]`"
    ],
    "answer": 1,
    "ar": "المصفوفة فيها 6 عناصر و 4×2 = 8، فالأبعاد ما متوافقة وبتطلع Error. الصح reshape(A,3,2)."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code?\n`cross([1 2],[3 4])`",
    "options": [
      "`[3 8]`",
      "Error",
      "`-2`",
      "`[-2]`"
    ],
    "answer": 1,
    "ar": "cross معرف للمتجهات ثلاثية العناصر بس، فبتطلع Error."
  },
  {
    "cat": "debug",
    "q": "For a real input `x`, over which closed interval does `asin(x)` return a real angle?",
    "options": [
      "0 and 1",
      "0 and pi",
      "-1 and 1",
      "-pi and pi"
    ],
    "answer": 2,
    "ar": "لما x حقيقي، asin(x) ناتجها حقيقي من −1 إلى 1، شامل الطرفين. خارج المجال ده الناتج مركّب."
  },
  {"cat": "output", "q": "Which output is returned by `a(2:5,5)`?", "options": ["`[30;5;67;32]`", "`[6 56 32 8]`", "`[10;6;56;32]`", "`[6;56;32;8]`"], "answer": 3, "ar": "عمود 5 ثابت؛ الصفوف 2 لحد 5 بتدي القيم 6، 56، 32، 8 كعمود.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "output", "q": "Which pair `[v k]` represents the outputs of `[v,k] = min([5 -2 8 -2])`?", "options": ["`[-2 4]`", "`[5 1]`", "`[-2 2]`", "`[8 3]`"], "answer": 2, "ar": "أصغر قيمة −2. لو اتكررت، الفهرس k بيكون لأول ظهور، وهنا 2."},
  {
    "cat": "debug",
    "q": "What is the output of `fix(-10/4)`?",
    "options": [
      "`-3`",
      "`-2.5`",
      "`-2`",
      "`2`"
    ],
    "answer": 2,
    "ar": "fix بتقص الكسر تجاه الصفر: -2.5 تبقى -2. أما floor(-10/4) فبتديك -3."
  },
  {"cat": "syntax", "q": "For a text label, you need the current date as a character vector from a single built-in call. Which call does that directly?", "options": ["`clock`", "`date`", "`datetime(\"now\")`", "`now`"], "answer": 1, "ar": "date بترجع نص تاريخ بالأحرف. clock متجه أرقام، datetime بيرجع قيمة من نوع datetime وnow رقم تسلسلي. في كود جديد ممكن تنسّق datetime للنص حسب الحاجة."},
  {
    "cat": "debug",
    "q": "What is the output of the following command?\n`formatlong`",
    "options": [
      "Error",
      "`long`",
      "Nothing is displayed",
      "Sets the display to long format"
    ],
    "answer": 0,
    "ar": "الصيغة الصحيحة format long بمسافة. formatlong كلمة واحدة وماتلاب ما بيعرفها كأمر."
  },
  {
    "cat": "concept",
    "q": "The `format` command changes only ________ of the numbers.",
    "options": [
      "the number of variables",
      "the precision of the calculation",
      "the stored value",
      "the display"
    ],
    "answer": 3,
    "ar": "format بيغير شكل العرض فقط. القيمة المخزنة في الذاكرة والحسابات الداخلية ما بتتأثر أبداً."
  },
  {
    "cat": "concept",
    "q": "For double-precision numbers, what does `eps` with no input measure?",
    "options": [
      "The gap from zero to the smallest positive double",
      "The gap from 2.0 to the next larger double",
      "The gap from 1.0 to the next larger double",
      "The gap from 0.5 to the next larger double"
    ],
    "answer": 2,
    "ar": "eps بدون مدخل هو الفرق بين 1.0 وأقرب عدد double أكبر منو، تقريباً 2.22e-16. المسافة بين الأعداد الممثلة ما ثابتة."
  },
  {
    "cat": "concept",
    "q": "What are the two results, in order, from `a = 1/0; b = Inf-Inf;`?",
    "options": [
      "`Inf`, `Inf`",
      "`NaN`, `Inf`",
      "`Inf`, `NaN`",
      "`NaN`, `NaN`"
    ],
    "answer": 2,
    "ar": "القسمة 1/0 بتدي Inf، لكن طرح Inf من Inf غير محدد وبيطلع NaN."
  },
  {
    "cat": "concept",
    "q": "The function `clock` returns ________.",
    "options": [
      "the time in seconds since startup",
      "a six-element row vector [year month day hour minute seconds]",
      "a random number",
      "the current date as a string"
    ],
    "answer": 1,
    "ar": "clock بترجع الوقت الحالي كمتجه صف من 6 عناصر [سنة شهر يوم ساعة دقيقة ثانية]. date هي اللي بترجع التاريخ كنص."
  },
  {
    "cat": "concept",
    "q": "The predefined variable `ans` stores ________.",
    "options": [
      "the value of pi",
      "the number of open figures",
      "the answer of the last `roots` command",
      "the result of the last expression that was not assigned to a variable"
    ],
    "answer": 3,
    "ar": "أي تعبير بتنفذه بدون ما تخزنه في متغير، نتيجته بتتحط تلقائياً في ans."
  },
  {
    "cat": "concept",
    "q": "The function `atan2(y,x)` returns an angle between ________.",
    "options": [
      "0 and pi",
      "-pi and pi",
      "-pi/2 and pi/2",
      "0 and 2*pi"
    ],
    "answer": 1,
    "ar": "atan2 بتستخدم إشارات x و y فبترجع الزاوية في الربع الصحيح بين -π و π. أما atan(y/x) فبترجع بين -π/2 و π/2 بس."
  },
  {
    "cat": "concept",
    "q": "A polynomial of degree n is stored as a vector with ________ coefficients.",
    "options": [
      "n + 1",
      "2n",
      "n",
      "n - 1"
    ],
    "answer": 0,
    "ar": "المتجه بيبدأ من معامل x^n لحد الحد الثابت (أس صفر)، ففيه n+1 معامل، وأي حد ناقص بيتحط مكانه صفر."
  },
  {
    "cat": "concept",
    "q": "A polynomial of degree 5 has ________ roots (some may be complex).",
    "options": [
      "4",
      "6",
      "10",
      "5"
    ],
    "answer": 3,
    "ar": "الدرجة بتساوي أكبر أس، وهنا 5، وكثيرة حدود من الدرجة الخامسة عندها 5 جذور بالضبط، وبعضها ممكن يكون أزواج مركبة."
  },
  {
    "cat": "concept",
    "q": "The function `reshape` takes the elements of the matrix ________.",
    "options": [
      "at random",
      "column by column",
      "diagonally",
      "row by row"
    ],
    "answer": 1,
    "ar": "ماتلاب بياخد العناصر عموداً عموداً (3, 9, 1, 0, 4, 7) وبيوزعها على الأبعاد الجديدة بنفس الطريقة."
  },
  {
    "cat": "concept",
    "q": "In `[d,n] = max(A)`, the output `n` is ________.",
    "options": [
      "the number of elements larger than 10",
      "the number of elements in A",
      "the value of the smallest element",
      "the position of the largest element"
    ],
    "answer": 3,
    "ar": "مع مخرجين، max بترجع القيمة d وموقعها n. 18 موجودة في الموقع 7، ولو القيمة اتكررت بيرجع موقع أول ظهور."
  },
  {
    "cat": "tf",
    "q": "For the polynomial `p = [1 -2 0]`, `polyval(p,0)` is zero.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "المعامل الأخير هو الحد الثابت. عند x=0 تختفي الحدود التانية، والناتج صفر."
  },
  {
    "cat": "tf",
    "q": "Typing format alone, with no option, returns the display to the default short format.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "format من غير وسيط بترجع للوضع الافتراضي format short."
  },
  {"cat": "output", "q": "What is `asinh(sinh(-2))` for this real input?", "options": ["`2`", "`-2`", "`0`", "`sinh(-2)`"], "answer": 1, "ar": "asinh هي الدالة العكسية لـ sinh على الأعداد الحقيقية، فبنرجع لـ −2."},
  {
    "cat": "tf",
    "q": "In MATLAB, log10(x) is the natural logarithm of x.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "اللوغاريتم الطبيعي (أساس e) هي log(x). log10 أساسها 10: log10(1000) = 3."
  },
  {
    "cat": "tf",
    "q": "In MATLAB, sin, cos and tan expect the angle in degrees.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "الدوال المثلثية بتاخد الزاوية بالراديان. عايز بالدرجات استخدم sind و cosd و tand."
  },
  {
    "cat": "tf",
    "q": "For real inputs, `acos(0)` returns the principal angle `pi/2`.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "cos(π/2)=0، وπ/2 داخل المدى الرئيسي الحقيقي لـ acos، من 0 إلى π."
  },
  {"cat": "syntax", "q": "Which expression gives the nonnegative real `x` satisfying `cosh(x) = 3`?", "options": ["`acos(3)`", "`asinh(3)`", "`cosh(3)`", "`acosh(3)`"], "answer": 3, "ar": "acosh(3) بتدي القيمة الحقيقية غير السالبة المطلوبة. acos عكس جيب التمام العادي، ما الزائدي."},
  {"cat": "syntax", "q": "For a real `x`, which MATLAB expression solves `tanh(x) = 0.25`?", "options": ["`atan(0.25)`", "`tanh(0.25)`", "`atanh(0.25)`", "`asinh(0.25)`"], "answer": 2, "ar": "atanh هي عكس tanh. القيمة 0.25 داخل المجال الحقيقي المفتوح بين −1 و1."},
  {
    "cat": "tf",
    "q": "fix(-2.7) returns -3.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "fix بتقرب تجاه الصفر: fix(-2.7) = -2. اللي بتديك -3 هي floor."
  },
  {
    "cat": "tf",
    "q": "For z = 3 + 4i, abs(z) returns 5.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "المقدار = جذر (3² + 4²) = جذر 25 = 5."
  },
  {
    "cat": "tf",
    "q": "angle(z) is computed as atan2(imag(z), real(z)).",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "angle(z) = atan2(imag(z), real(z))، والناتج بين -π و π."
  },
  {
    "cat": "output",
    "q": "What is the logical vector returned by `isnan([1/0, 0/0, -1/0])`?",
    "options": [
      "`[0 1 0]`",
      "`[1 0 1]`",
      "`[1 1 1]`",
      "`[0 0 0]`"
    ],
    "answer": 0,
    "ar": "بس 0/0 غير محدد ويدي NaN. 1/0 و−1/0 نتائج لا نهائية، فـ isnan بترجع ليها false."
  },
  {
    "cat": "tf",
    "q": "If you store a value in i (say i = 5), it keeps working as the imaginary unit.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "i متغير عادي، بتخزن فيه قيمة بتغطي على الوحدة التخيلية لحد ما تعمل clear i."
  },
  {
    "cat": "tf",
    "q": "For a matrix, max(A) returns a row vector with the largest element of each column.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "مع المصفوفات max(A) بترجع أكبر عنصر من كل عمود كمتجه صف. عايز أكبر عنصر في الكل: max(max(A))."
  },
  {
    "cat": "tf",
    "q": "To represent 3x^3 + 2x + 1 as a coefficient vector you write [3 2 1].",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "لازم صفر مكان معامل x² الناقص: [3 0 2 1]. أي حد ناقص بتحط مكانه صفر."
  },
  {
    "cat": "syntax",
    "q": "Which function computes (e^x + e^-x)/2?",
    "options": [
      "sinh(x)",
      "cosh(x)",
      "tanh(x)",
      "exp(x)"
    ],
    "answer": 1,
    "ar": "cosh(x) = (e^x + e^-x)/2، و sinh نفسها بس بإشارة طرح."
  },
  {
    "cat": "syntax",
    "q": "Which function returns the phase angle of a complex number z?",
    "options": [
      "abs(z)",
      "angle(z)",
      "conj(z)",
      "imag(z)"
    ],
    "answer": 1,
    "ar": "angle(z) بترجع زاوية الطور (بين -π و π)، و abs بترجع المقدار."
  },
  {
    "cat": "syntax",
    "q": "A is a 4-by-3 matrix. Which expression returns a 1-by-3 row containing one sample standard deviation per column?",
    "options": [
      "mean(A)",
      "var(A)",
      "std(A)",
      "median(A)"
    ],
    "answer": 2,
    "ar": "مع مصفوفة فيها عدة صفوف، std(A) بيحسب الانحراف المعياري لكل عمود مستقل، افتراضياً بتطبيع N−1."
  },
  {
    "cat": "syntax",
    "q": "Which command divides polynomial z by polynomial x and returns the quotient and the remainder?",
    "options": [
      "[g,t] = deconv(z,x)",
      "[g,t] = conv(z,x)",
      "g = roots(z,x)",
      "g = polyval(z,x)"
    ],
    "answer": 0,
    "ar": "deconv بترجع ناتج القسمة g والباقي t. لو t أصفار القسمة تامة."
  },
  {"cat": "syntax", "q": "Which expression extracts the two cells `[17 30]` as one row from the displayed matrix?", "options": ["`a(1:2,3:4)`", "`[a(1,3) a(2,4)]`", "`[a(1,4) a(2,3)]`", "`a(2,3:4)`"], "answer": 1, "ar": "17 في (1,3) و30 في (2,4). لو مرّرت قائمتين فهارس مرة واحدة بياخد كل التقاطعات، ما زوجين محددين.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "syntax", "q": "Which setting chooses a compact display, switching between fixed-point and scientific notation depending on the value?", "options": ["`format short g`", "`format short e`", "`format long e`", "`format short`"], "answer": 0, "ar": "short g بيختار العرض المختصر المناسب للقيمة. short e وlong e بيعرضوا الصيغة العلمية، وshort هو العرض القصير العادي."},
  {"cat": "debug", "q": "You want a 3-by-3 matrix with `d` on its diagonal, but `diag(d(2))` gives one number. Which call fixes it?", "options": ["`diag(d(2:3))`", "`diag(d)`", "`diag([d; d; d])`", "`diag([d 0])`"], "answer": 1, "ar": "d متجه فيه 3 عناصر. diag(d) بتعمل مصفوفة 3×3 فيها 4 و7 و2 على القطر وأصفار برا القطر. d(2) عنصر واحد بس.", "code": "d = [4 7 2];"},
  {"cat": "syntax", "q": "Which expression returns `[56 5; 32 67]` from the displayed matrix?", "options": ["`a(3:4,[4 5])`", "`a([5 4],3:4)`", "`a(3:4,[5 4])`", "`a([4 3],[5 4])`"], "answer": 2, "ar": "اختار الصفوف 3 و4 بالترتيب، والأعمدة 5 وبعدها 4. ترتيب الفهارس بيحدّد ترتيب الخرج.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "output", "q": "What is the result of `log10(100) - log(exp(1))`?", "options": ["`0`", "`1`", "`2`", "`3`"], "answer": 1, "ar": "log10(100)=2، وlog الطبيعي لدالة exp عند 1 بيدي 1. الفرق 1."},
  {"cat": "output", "q": "If `x = pi/6` radians, what is `sin(x)` approximately?", "options": ["`0.8660`", "`1`", "`0.5`", "`0`"], "answer": 2, "ar": "π/6 تساوي 30 درجة، وsin في MATLAB بتاخد الراديان افتراضياً."},
  {"cat": "output", "q": "What is `atan2(1,-1)` in radians?", "options": ["`-pi/4`", "`pi/4`", "`3*pi/4`", "`-3*pi/4`"], "answer": 2, "ar": "x سالب وy موجب، فالنقطة في الربع التاني والزاوية 135 درجة، يعني 3π/4."},
  {"cat": "debug", "q": "If `(x,y) = (-2,-2)`, why is `atan(y/x)` insufficient to determine the direction?", "options": ["`atan` expects degrees", "Division discards the sign of `y` in every case", "The ratio alone does not identify the quadrant", "`atan` cannot accept negative inputs"], "answer": 2, "ar": "النسبة 1 ممكن تجي من الربع الأول أو التالت. atan2(y,x) بتستخدم إشارتين بدل النسبة وحدها."},
  {"cat": "output", "q": "What is the value of `sinh(0) + cosh(0)`?", "options": ["`1`", "`0`", "`2`", "`-1`"], "answer": 0, "ar": "القيم عند صفر: sinh(0)=0 وcosh(0)=1."},
  {"cat": "output", "q": "What is the result of `[fix(-2.7) floor(-2.7) ceil(-2.7)]`?", "options": ["`[-3 -2 -3]`", "`[-2 -3 -2]`", "`[-3 -3 -2]`", "`[-2 -2 -3]`"], "answer": 1, "ar": "fix ناحية الصفر، floor ناحية ناقص ما لا نهاية وceil ناحية زائد ما لا نهاية."},
  {"cat": "output", "q": "After the code runs, what coefficient vector is stored in the quotient `q`?", "options": ["`[1 1]`", "`[1 3]`", "`[1 2 0]`", "`[1 2]`"], "answer": 3, "ar": "القسمة هي (x²+3x+2) على (x+1). حاصل القسمة x+2، والباقي صفر.", "code": "p = [1 3 2];\nd = [1 1];\n[q,r] = deconv(p,d);"},
  {"cat": "tf", "q": "For a real vector, `sign` returns −1 for each negative element.", "options": ["True", "False"], "answer": 0, "ar": "sign بتعبّر عن الاتجاه بس ما حجم الرقم. أي عنصر سالب يدي −1."},
  {"cat": "output", "q": "For `z = 2-3i`, what does `z+conj(z)` return?", "options": ["`-6i`", "`4`", "`4-6i`", "`0`"], "answer": 1, "ar": "المرافق 2+3i، فالأجزاء التخيلية بتتلغى والأجزاء الحقيقية بتتجمع."},
  {"cat": "debug", "q": "A student used `real(z)` to find the magnitude of `z = 3-4i`. Which call is correct?", "options": ["`imag(z)`", "`abs(z)`", "`conj(z)`", "`angle(z)`"], "answer": 1, "ar": "real بترجع الجزء الحقيقي بس. abs(z) بترجع المقدار الكامل، وهنا √(3²+4²)=5."},
  {"cat": "output", "q": "For the displayed matrix, what does `a(2,[1 4 6])` return?", "options": ["`[13 27 14]`", "`[9 29 11]`", "`[13;30;14]`", "`[13 30 14]`"], "answer": 3, "ar": "ثبتنا الصف الثاني، واخترنا أعمدة 1 و4 و6 بالترتيب، فعندنا متجه صف.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "syntax", "q": "For `c=clock`, which expression selects the minute field?", "options": ["`c(4)`", "`c(5)`", "`c(3)`", "`c(6)`"], "answer": 1, "ar": "الترتيب: السنة، الشهر، اليوم، الساعة، الدقائق، الثواني. الدقائق في الخانة الخامسة."},
  {"cat": "output", "q": "For the matrix shown, what does `a(2,:)` return?", "options": ["`[9;5;14;29;7;11]`", "`[1 9 17 21 10 2]`", "`[13 5 27 30 6 14]`", "`[13;5;27;30;6;14]`"], "answer": 2, "ar": "الرقم 2 قبل الفاصلة هو الصف، والنقطتين بعد الفاصلة معناها كل الأعمدة. الناتج متجه صف.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "tf", "q": "For a 2-by-3 matrix `A`, `length(A)` returns 6.", "options": ["True", "False"], "answer": 1, "ar": "length بتدي طول أكبر بُعد، هنا 3. عشان تجيب عدّ العناصر كلّها استخدم numel(A)."},
  {"cat": "output", "q": "For the matrix shown, what is the second column of `reshape(A,3,2)`?", "options": ["`[4;0;7]`", "`[1;0;7]`", "`[9;0;7]`", "`[0;4;7]`"], "answer": 3, "ar": "ترتيب القراءة عمود عمود هو 3،9،1،0،4،7. أول تلاتة في العمود الأول والباقي في التاني.", "code": "A = [3 1 4; 9 0 7];"},
  {"cat": "output", "q": "What is the result of `diag([5 9;2 7])`?", "options": ["`[5 7]`", "`[9;2]`", "`[5;7]`", "`[5 0;0 7]`"], "answer": 2, "ar": "لما المدخل مصفوفة، diag بتستخرج القطر الرئيسي وتطلعو كمتجه عمودي."},
  {"cat": "output", "q": "After `[v,k] = max([4 9 2 9])`, what is `k`?", "options": ["`4`", "`9`", "`[2 4]`", "`2`"], "answer": 3, "ar": "لو القيمة العظمى متكررة، فهرس أول ظهور هو الراجع. 9 ظهرت أول مرة في الموضع التاني."},
  {"cat": "output", "q": "For the matrix shown, what does `sum(A)` return?", "options": ["`[10;6;5]`", "`21`", "`[9 12]`", "`[5 7]`"], "answer": 2, "ar": "sum افتراضياً بتجمع كل عمود لوحدو: 3+5+1=9، و7+1+4=12.", "code": "A = [3 7; 5 1; 1 4];"},
  {"cat": "debug", "q": "A student sorted `[2 10 4 6]` and chose 4 as its median. What did they miss?", "options": ["The median is the largest value", "The median is the smallest value", "With an even count, average the two middle values", "Average all four values"], "answer": 2, "ar": "بعد ترتيب القيم [2 4 6 10]، متوسط 4 و6 يدي 5."},
  {"cat": "output", "q": "For the two vectors shown, what does `dot(a,b)` return?", "options": ["`9`", "`1`", "`[3 -2 0]`", "`[8 -4 -7]`"], "answer": 1, "ar": "dot بيجمع الجداءات المتناظرة: 1×3 + 2×(−1) + 0×4 = 1.", "code": "a = [1 2 0]; b = [3 -1 4];"},
  {"cat": "output", "q": "What is the result of `cross([1 0 0],[0 1 0])`?", "options": ["`[0 0 -1]`", "`[0 0 1]`", "`[1 1 0]`", "`0`"], "answer": 1, "ar": "باتباع قاعدة اليد اليمنى، اتجاه x ضرب اتجاه y بيدي اتجاه z الموجب."},
  {"cat": "output", "q": "What does `a([1 6],[1 6])` return from this matrix?", "options": ["`[1 2; 3 4]`", "`[1 3; 2 4]`", "`[1 4]`", "`[1 2 3 4]`"], "answer": 0, "ar": "الأمر بيجمع كل تقاطعات الصفين والعمودين في مصفوفة 2×2، ما عنصرين بس.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "syntax", "q": "Which expression extracts `[2 6 5 47 7 3]` as a row from this matrix?", "options": ["`diag(a).'`", "`diag(fliplr(a))`", "`diag(flipud(a)).'`", "`diag(fliplr(a)).'`"], "answer": 3, "ar": "اقلب الأعمدة يمين/شمال، استخرج القطر الرئيسي كعمود، بعدين حوّلو لصف بالنقل.", "code": "a = [\n 1  9 17 21 10  2;\n13  5 27 30  6 14;\n23 14 23  5 56 24;\n25 29 47 67 32 26;\n15  7 28 32  8 16;\n 3 11 20 22 12  4];"},
  {"cat": "syntax", "q": "Which coefficient vector represents `2*s^4 - 3*s^2 + 8`?", "options": ["`[2 0 -3 0 8]`", "`[2 -3 8]`", "`[8 0 -3 0 2]`", "`[2 0 -3 8 0]`"], "answer": 0, "ar": "نبدأ من أس 4 ونمشي لحد أس 0. أس 3 وأس 1 ناقصين، فبنحط صفر مكان كل واحد."},
  {"cat": "output", "q": "What does `polyval([2 0 -3],-2)` return?", "options": ["`-11`", "`1`", "`13`", "`5`"], "answer": 3, "ar": "المتجه يعني 2x²−3. عند x=−2 الناتج 2×4−3=5."},
  {"cat": "output", "q": "Which values does `roots([1 -5 6])` return, in either order?", "options": ["`2` and `3`", "`-2` and `-3`", "`1` and `6`", "`5` and `6`"], "answer": 0, "ar": "المعادلة x²−5x+6 تتحلل إلى (x−2)(x−3)، فالجذور 2 و3."},
  {"cat": "output", "q": "What is the output of `conv([1 2],[1 -2])`?", "options": ["`[1 0 -4]`", "`[1 4]`", "`[1 0 4]`", "`[2 0 -4]`"], "answer": 0, "ar": "المتجهات تمثل (x+2) و(x−2). الضرب x²−4، وصفر لمعامل x."}
],
  flashcards: 
[
    {
      "front": "format short vs format long",
      "back": "الاتنين بيغيروا شكل العرض فقط مش القيمة المخزنة. short فاصلة ثابتة بـ 4 خانات عشرية (50.1429)، long بـ 14 خانة (50.14285714285715)."
    },
    {
      "front": "rem(x, y)",
      "back": "باقي قسمة x على y، وبتتسمى دالة الموديولس. rem(25,4) = 1 و rem(100,21) = 16. ترتيب الوسيطات مهم."
    },
    {
      "front": "round / fix / ceil / floor",
      "back": "round لأقرب صحيح، fix بتقص تجاه الصفر، ceil لفوق دايماً، floor لتحت دايماً. مع السالب: fix(-2.5) = -2 لكن floor(-2.5) = -3."
    },
    {
      "front": "log vs log10 vs exp",
      "back": "log لوغاريتم طبيعي (الأساس e)، log10 عشري (الأساس 10)، exp بتحسب e^x و e ≈ 2.718282."
    },
    {
      "front": "atan2(y, x)",
      "back": "ظل عكسي بياخد y الأول ثم x، وبيستخدم إشاراتهم لتحديد الربع الصح، فالناتج بين -π و π. atan العادية بين -π/2 و π/2 بس."
    },
    {
      "front": "Complex functions: conj, real, imag, abs, angle",
      "back": "لو x = a+ib: conj بترجع a-ib، real الجزء الحقيقي، imag التخيلي، abs المقدار، angle الزاوية بين -π و π."
    },
    {
      "front": "Predefined variables",
      "back": "ans آخر نتيجة غير مخزنة، pi العدد π، eps أصغر فرق بين رقمين، inf مالانهاية (1/0)، NaN مش رقم (0/0)، i و j هي √(-1)."
    },
    {
      "front": "clock vs date",
      "back": "clock متجه صف من 6 عناصر [سنة شهر يوم ساعة دقيقة ثانية]، date التاريخ الحالي كنص."
    },
    {
      "front": "length vs size vs reshape",
      "back": "length عدد عناصر المتجه، size بترجع [صفوف أعمدة]، reshape بتعيد التشكيل عموداً عموداً بشرط ثبات عدد العناصر."
    },
    {
      "front": "diag in both directions",
      "back": "diag(متجه) بتبني مصفوفة مربعة قطرها المتجه، diag(مصفوفة) بتستخرج عناصر القطر كمتجه."
    },
    {
      "front": "Polynomial as a vector",
      "back": "كثيرة الحدود = متجه معاملات بالترتيب التنازلي، وأي حد ناقص صفر. 5s^5+7s^4+2s^2-6s+10 ← [5 7 0 2 -6 10]."
    },
    {
      "front": "polyval / roots / conv / deconv",
      "back": "polyval(p,v) قيمة كثيرة الحدود عند نقطة، roots الجذور، conv ضرب كثيرتين، deconv القسمة وبترجع الناتج والباقي."
    }
  ]

};


