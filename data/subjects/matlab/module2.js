/* Module 2 content - authored from Mohamed's lecture2.ppt slides (Nov 28, 2026). Lesson enriched with extra practice walk-throughs and the question bank expanded to 70 for full-topic coverage (Dec 1, 2026) */
var HUB_MODULE_2 = {
  lessonHtml: "<h3>1. مقدمة وأهداف المحاضرة (Overview &amp; Learning Objectives)</h3>\n<p>المحاضرة دي بتبني على الأساس اللي اتعلمناه في المحاضرة الأولى: ماتلاب فيه <strong>مكتبة ضخمة من الدوال الجاهزة (Built-in Functions)</strong> اللي بتوفر عليك كتابة الحسابات من الصفر، وفيها <strong>متغيرات معرفة مسبقاً</strong> زي pi و i، وبتتعامل مع <strong>كثيرات الحدود</strong> كمتجهات عادية.</p>\n<p>بنهاية المحاضرة ح تكون قادر على:</p>\n<ul><li>التحكم في صيغة عرض الأرقام بأوامر format.</li>\n<li>استخدام الدوال الرياضية الأساسية ودوال التقريب والدوال المثلثية ودوال الأعداد المركبة.</li>\n<li>التعامل مع المتغيرات المعرفة مسبقاً (ans, pi, eps, inf, NaN, i, j, clock, date).</li>\n<li>استخدام دوال المصفوفات: length, size, reshape, diag ودوال التحليل زي mean, max, sort, det, dot, cross.</li>\n<li>تمثيل كثيرات الحدود كمتجهات معاملات وحساب قيمتها وجذورها وضربها وقسمتها.</li></ul>\n<h3>2. صيغ عرض الأرقام (Display Formats)</h3>\n<p>خلينا نمشي براحة خطوة خطوة. أول حاجة، الأمر <code>format</code> ما بيغير الحساب أبداً. الرقم المتخزن جوّا ماتلاب هو هو بدقته الكاملة، format بس بيغير الشكل اللي بيطلع ليك في الشاشة. يعني لو غيّرت الصيغة ورجعت حسبت، الناتج ما بيتأثر.</p>\n<p>عشان نفهم كل صيغة، ح نمشي على نفس المثال بتاع المحاضرة: 351 قسمة 7. الناتج الحقيقي 50.142857142857… وكسور ما بتخلص.</p>\n<p><strong><code>format short</code></strong>: ده الوضع الافتراضي، بيعرض 4 خانات بعد الفاصلة. جرّب:</p>\n<div class=\"code\">&gt;&gt; format short\n&gt;&gt; 351/7\nans = 50.1429</div>\n<p>لاحظ آخر خانة. الرقم الحقيقي بعد الفاصلة 142857… يعني الخانة الرابعة 8 واللي وراها 57. دي أكبر من النص، فالـ 8 اتقرّبت لفوق وبقت 9. عشان كده طلعت 50.1429 مش 50.1428.</p>\n<p><strong><code>format long</code></strong>: نفس الرقم بالظبط، بس بخانات أكتر بكثير:</p>\n<div class=\"code\">&gt;&gt; format long\n&gt;&gt; 351/7\nans = 50.14285714285715</div>\n<p>المهم تفهمه: الشكلين ديل نفس الرقم، واحد مختصر وواحد مفصّل، وما في أي حاجة اتغيّرت جوّا الذاكرة. لو شكيت، اكتب format short ورجّع احسب، ح يطلع 50.1429 تاني.</p>\n<p><strong><code>format short e</code> و <code>format long e</code></strong>: الصيغة العلمية. الحرف e معناه \"ضرب 10 أس\"، يعني e+01 يعني اضرب في 10 مرة واحدة:</p>\n<div class=\"code\">&gt;&gt; format short e\n&gt;&gt; 351/7\nans = 5.0143e+01</div>\n<p>خطوة خطوة: 5.0143e+01 يعني 5.0143 × 10 = 50.143، نفس الرقم. long e نفس الفكرة بخانات أكتر: 5.014285714285715e+01.</p>\n<p>الصيغة العلمية بتبان فايدتها مع الأرقام الكبيرة أو الصغيرة جداً. مثال إضافي:</p>\n<div class=\"code\">&gt;&gt; 123456.789\nans = 1.2346e+05</div>\n<p>يعني 1.2346 × 10^5، وده أسرع قراية من 123456.789 على طول.</p>\n<p><strong><code>format short g</code></strong>: حرف g يعني general، وماتلاب لحاله بيختار أحسن شكل للرقم بـ 5 خانات مهمة بس:</p>\n<div class=\"code\">&gt;&gt; format short g\n&gt;&gt; 351/7\nans = 50.143</div>\n<p>عدّ الخانات: 5، 0، 1، 4، 3، خمس خانات مهمة بالظبط. وشوف الفرق من short: short بتحسب الخانات بعد الفاصلة، short g بتحسب كل الخانات المهمة في الرقم كلو.</p>\n<p>وعشان تشوف الفرق عملي، مثال إضافي برقم كبير شوية:</p>\n<div class=\"code\">&gt;&gt; format short\n&gt;&gt; 12345.678\nans = 1.2346e+04</div>\n<p>شفت؟ من غير ما تطلب، short لجأت للصيغة العلمية لأن الرقم كبير. هسي جرّب نفس الرقم بـ short g:</p>\n<div class=\"code\">&gt;&gt; format short g\n&gt;&gt; 12345.678\nans = 12346</div>\n<p>short g اختارت الشكل الأوضح: خمس خانات مهمة (1، 2، 3، 4، 5 والستة قرّبت الأخيرة) وخلص. دي الفكرة بتاعتها: بتديك أحسن تمثيل ممكن في خمس خانات، سواء كان عادي أو علمي.</p>\n<p>وحاجة أخيرة: لو كتبت <code>format</code> لوحدها من غير تحديد، بترجع للوضع الافتراضي short.</p>\n<p><strong>خلاصة الموضوع:</strong> format بيغير شكل العرض بس وما بيغير الحساب. short أربع خانات بعد الفاصلة وبتتحول للصيغة العلمية لحالها لو الرقم كبير أو صغير جداً، long خانات كتيرة، e صيغة علمية دايماً، و short g ماتلاب بيختار أحسن شكل بخمس خانات مهمة.</p>\n<p><strong>اتأكد من نفسك:</strong> لو كتبت <code>format short</code> وبعدين <code>100/3</code>، شنو بيطلع؟ فكّر شوية قبل ما تقرأ الجواب… بيطلع 33.3333، أربع خانات بعد الفاصلة. أحسنت لو جاوبت صح، ولو ما صح ما في مشكلة، ارجع للنقطة دي براحة وبعدها كمّل للموضوع التاني.</p>\n\n<h3>3. الدوال الرياضية الأساسية (Elementary Math Functions)</h3>\n<ul><li><code>abs(x)</code>: القيمة المطلقة لـ x.</li>\n<li><code>sqrt(x)</code>: الجذر التربيعي.</li>\n<li><code>exp(x)</code>: بيحسب e^x، و e ≈ 2.718282 (أساس اللوغاريتم الطبيعي).</li>\n<li><code>log(x)</code>: اللوغاريتم الطبيعي ln x (الأساس e).</li>\n<li><code>log10(x)</code>: لوغاريتم عشري، الأساس 10.</li>\n<li><code>rem(x,y)</code>: باقي قسمة x على y، وبيتسمى كمان دالة الموديولس (modulus). مثال: rem(25,4) = 1 و rem(100,21) = 16.</li>\n<li><code>sign(x)</code>: بترجع -1 لو x سالبة، 0 لو x صفر، و 1 لو موجبة.</li></ul>\n<p>أمثلة تثبيت: log(exp(1)) = 1 لأن log هي العكس بتاع exp، و log10(1000) = 3 لأن 10^3 = 1000.</p>\n<h3>4. دوال التقريب (Round-off Functions)</h3>\n<table class=\"cs-table\">\n<tr><th>Function</th><th>الاتجاه</th><th>مثال</th></tr>\n<tr><td><code>round(x)</code></td><td>لأقرب عدد صحيح</td><td>round(20/6) → 3</td></tr>\n<tr><td><code>fix(x)</code></td><td>تجاه الصفر (بيقص الكسر)</td><td>fix(13/6) → 2</td></tr>\n<tr><td><code>ceil(x)</code></td><td>تجاه الموجب ما لا نهاية (لفوق دايماً)</td><td>ceil(13/5) → 3</td></tr>\n<tr><td><code>floor(x)</code></td><td>تجاه السالب ما لا نهاية (لتحت دايماً)</td><td>floor(-10/4) → -3</td></tr>\n</table>\n<p>انتبه للفرق في الأرقام السالبة: fix(-10/4) = -2 لكن floor(-10/4) = -3.</p>\n<h3>5. الدوال المثلثية والهايبرولية (Trigonometric &amp; Hyperbolic)</h3>\n<ul><li><code>sin(x)</code> و <code>cos(x)</code> و <code>tan(x)</code>: الزاوية x <strong>بالراديان</strong>، مش بالدرجات.</li>\n<li><code>asin(x)</code>: الجيب العكسي، x لازم بين -1 و 1، والناتج بين -π/2 و π/2.</li>\n<li><code>acos(x)</code>: جيب التمام العكسي، x بين -1 و 1، والناتج بين 0 و π.</li>\n<li><code>atan(x)</code>: الظل العكسي، ناتج بين -π/2 و π/2.</li>\n<li><code>atan2(y,x)</code>: ظل عكسي للقيمة y/x بياخد إشارات x و y في الحسبان، فالناتج بين -π و π (بيميز الأربعة أرباع).</li>\n<li><code>sinh(x)</code> = (e^x − e^−x)/2، <code>cosh(x)</code> = (e^x + e^−x)/2، <code>tanh(x)</code> = sinh/cosh.</li>\n<li><code>asinh(x)</code> = ln(x + √(x²+1))، <code>acosh(x)</code> = ln(x + √(x²−1))، <code>atanh(x)</code> = ln√((1+x)/(1−x)) لـ |x| &lt; 1.</li></ul>\n<p>فرق عملي مهم: atan(1/-1) = -0.7854 (زاوية الربع الرابع)، لكن atan2(1,-1) = 2.3562 يعني 3π/4 (الربع التاني)، لأن atan2 بتشوف إشارات y و x وتختار الربع الصح.</p>\n<h3>6. دوال الأعداد المركبة (Complex Number Functions)</h3>\n<ul><li><code>conj(x)</code>: المرافق المركب، لو x = a + ib بيرجع a − ib.</li>\n<li><code>real(x)</code>: الجزء الحقيقي.</li>\n<li><code>imag(x)</code>: الجزء التخيلي.</li>\n<li><code>abs(x)</code>: المقدار (الماغنتيود) √(a²+b²).</li>\n<li><code>angle(x)</code>: زاوية العدد، بتحسبها كـ atan2(imag(x), real(x)) وبتكون بين -π و π.</li></ul>\n<p><strong>ملاحظة مهمة:</strong> جدول المحاضرة (Table 1.7) كاتب أوصاف real و imag و abs و angle متبدلة في بعض، واللي فوق هو التعريف الصحيح.</p>\n<p>مثال شامل: لو z = 3 + 4i يبقى real(z) = 3، imag(z) = 4، abs(z) = 5 (من جذر 9 + 16)، angle(z) ≈ 0.9273 راديان، و conj(z) = 3 - 4i.</p>\n<h3>7. المتغيرات المعرفة مسبقاً (Predefined Variables)</h3>\n<table class=\"cs-table\">\n<tr><th>Variable</th><th>المعنى</th></tr>\n<tr><td><code>ans</code></td><td>نتيجة آخر تعبير ما اتخزن في متغير</td></tr>\n<tr><td><code>pi</code></td><td>العدد π</td></tr>\n<tr><td><code>eps</code></td><td>دقة الفاصلة الطافية: أصغر فرق بين رقمين</td></tr>\n<tr><td><code>inf</code></td><td>المالانهاية، بتظهر مثلاً من القسمة على صفر (مع رسالة تحذير)</td></tr>\n<tr><td><code>i</code> و <code>j</code></td><td>√(−1) يعني 0 + 1.0000i</td></tr>\n<tr><td><code>NaN</code></td><td>مش رقم (Not a Number)، بتظهر من تعبير غير معرف زي 0/0</td></tr>\n<tr><td><code>clock</code></td><td>الوقت الحالي كمتجه صف من 6 عناصر: [سنة شهر يوم ساعة دقيقة ثانية]</td></tr>\n<tr><td><code>date</code></td><td>التاريخ الحالي كنص (character string)</td></tr>\n</table>\n<p>فرق مهم: 1/0 بيدي Inf مع رسالة تحذير، لكن 0/0 بيدي NaN لأنه غير معرف. وتنبيه: i و j متغيرات عادية، لو خزنت فيها قيمة (زي i = 5) بتفقد معناها كوحدة تخيلية لحد ما تعمل clear.</p>\n<h3>8. دوال التعامل مع المصفوفات (Handling Arrays)</h3>\n<ul><li><code>length(A)</code>: عدد عناصر المتجه. مثال: length([5 9 2 4]) → 4.</li>\n<li><code>size(A)</code>: بترجع متجه [m n] فيه عدد الصفوف والأعمدة. لمصفوفة 2×5 بترجع 2 5.</li>\n<li><code>reshape(A,m,n)</code>: بتعيد تشكيل مصفوفة r×s لأبعاد m×n، بشرط r×s = m×n (عدد العناصر ثابت). التعبئة بتتم <strong>عموداً عموداً</strong>.</li>\n<li><code>diag(v)</code>: لو v متجه، بتبني مصفوفة مربعة عناصر v في قطرها.</li>\n<li><code>diag(A)</code>: لو A مصفوفة، بتستخرج عناصر القطر كمتجه.</li></ul>\n<div class=\"code\">&gt;&gt; A = [3 1 4; 9 0 7];\n&gt;&gt; B = reshape(A, 3, 2)\nB =\n     3     0\n     9     4\n     1     7\n&gt;&gt; v = [3 2 1];\n&gt;&gt; diag(v)\nans =\n     3     0     0\n     0     2     0\n     0     0     1</div>\n<h3>9. دوال تحليل المصفوفات (Built-in Array Functions)</h3>\n<table class=\"cs-table\">\n<tr><th>Function</th><th>الوظيفة</th><th>مثال</th></tr>\n<tr><td><code>mean(A)</code></td><td>متوسط العناصر</td><td>mean([3 7 2 16]) → 7</td></tr>\n<tr><td><code>max(A)</code></td><td>أكبر عنصر</td><td>max([3 7 2 16 9 5 18 13 0 4]) → 18</td></tr>\n<tr><td><code>[d,n] = max(A)</code></td><td>القيمة وموقع أول ظهور ليها</td><td>d = 18, n = 7</td></tr>\n<tr><td><code>min(A)</code></td><td>أصغر عنصر</td><td>min([3 7 2 16]) → 2</td></tr>\n<tr><td><code>sum(A)</code></td><td>مجموع العناصر</td><td>sum([3 7 2 16]) → 28</td></tr>\n<tr><td><code>sort(A)</code></td><td>ترتيب تصاعدي</td><td>sort([3 7 2 16]) → [2 3 7 16]</td></tr>\n<tr><td><code>median(A)</code></td><td>الوسيط</td><td>median([3 7 2 16]) → 5</td></tr>\n<tr><td><code>std(A)</code></td><td>الانحراف المعياري</td><td>std([3 7 2 16]) → 6.3770</td></tr>\n<tr><td><code>det(A)</code></td><td>محدد المصفوفة المربعة</td><td>det([1 2; 3 4]) → -2</td></tr>\n<tr><td><code>dot(a,b)</code></td><td>الضرب القياسي (الناتج رقم)</td><td>dot([5 6 7],[4 3 2]) → 52</td></tr>\n<tr><td><code>cross(a,b)</code></td><td>الضرب الاتجاهي، المتجهين لازم 3 عناصر</td><td>cross([5 6 7],[4 3 2]) → [-9 18 -9]</td></tr>\n</table>\n<h3>10. تمرين: استخراج عناصر من مصفوفة (Matrix Extraction Exercise)</h3>\n<p>عندنا المصفوفة a (6×6) دي:</p>\n<div class=\"code\">a = [ 1  9 17 21 15  2;\n     13  5 27 30  6 14;\n     23 14 23  5 56 24;\n     25 29 47 67 32 26;\n     15  7 28 32  8 16;\n      3 11 20 22 12  4 ]</div>\n<p>المطلوب: اكتب تعبير ماتلاب مناسب لاستخراج كل جزء:</p>\n<table class=\"cs-table\">\n<tr><th>الجزء المطلوب</th><th>التعبير</th></tr>\n<tr><td>[13 5 27 30 6 14]</td><td><code>a(2,:)</code> (الصف الثاني كلو)</td></tr>\n<tr><td>[1 2; 3 4] (أركان المصفوفة)</td><td><code>a([1 6],[1 6])</code></td></tr>\n<tr><td>[17 30]</td><td><code>[a(1,3) a(2,4)]</code></td></tr>\n<tr><td>[6; 56; 32; 8]</td><td><code>a(2:5,5)</code></td></tr>\n<tr><td>[2 6 5 47 7 3] (القطر العكسي)</td><td><code>diag(fliplr(a))'</code></td></tr>\n<tr><td>[56 5; 32 67]</td><td><code>a(3:4,[5 4])</code></td></tr>\n<tr><td>[13 30 14]</td><td><code>a(2,[1 4 6])</code></td></tr>\n</table>\n<h3>11. كثيرات الحدود (Polynomials)</h3>\n<p>كثيرة الحدود f(x) = a₀xⁿ + a₁xⁿ⁻¹ + ... + aₙ بتمثلها في ماتلاب <strong>كمتجه معاملات بالترتيب التنازلي للأسس</strong>، وأي حد ناقص بتحط مكانه صفر. الدرجة (degree) هي أكبر أس مستخدم.</p>\n<div class=\"code\">% 5s^5 + 7s^4 + 2s^2 - 6s + 10\n&gt;&gt; x = [5 7 0 2 -6 10]\nx =\n     5     7     0     2    -6    10</div>\n<ul><li><code>polyval(p, v)</code>: بتحسب قيمة كثيرة الحدود عند نقطة. polyval([5 7 0 2 -6 10], 2) → 278 (لأن 5×32 + 7×16 + 0 + 2×4 − 6×2 + 10 = 278).</li>\n<li><code>roots(p)</code>: بتلاقي الجذور. كثيرة حدود من الدرجة الخامسة عندها 5 جذور (ممكن تكون مركبة). مثال: roots([5 7 0 2 -6 10]) ≈ -1.8652 و -0.4641 ± 1.0832i و 0.6967 ± 0.5355i، والجذور المركبة بتجي أزواج مترافقة.</li>\n<li><code>conv(x, y)</code>: ضرب كثيرتي حدود. مثال (2x+5)(x²+3x+7):</li></ul>\n<div class=\"code\">&gt;&gt; x = [2 5];\n&gt;&gt; y = [1 3 7];\n&gt;&gt; z = conv(x, y)\nz =  2    11    29    35</div>\n<ul><li><code>[g, t] = deconv(z, x)</code>: قسمة كثيرتي حدود. g ناتج القسمة و t الباقي. لو t كلو أصفار، القسمة تمامة:</li></ul>\n<div class=\"code\">&gt;&gt; [g, t] = deconv(z, x)\ng =  1     3     7\nt =  0     0     0     0</div>\n<h3>12. ملخص المحاضرة (Summary)</h3>\n<ul><li>format بيغير العرض فقط، مش القيمة المخزنة.</li><li>الدوال المثلثية بالراديان، وatan2(y,x) بيميز الأربعة أرباع.</li><li>دوال التقريب الأربعة بتختلف في الاتجاه، وبالذات مع السالب.</li><li>eps, inf, NaN, i, j, ans, pi, clock, date متغيرات جاهزة، ما تستخدمها كأسماء لمتغيراتك.</li><li>diag بيبني من متجه وبيستخرج من مصفوفة، وreshape لازم يحافظ على عدد العناصر.</li><li>كثيرة الحدود = متجه معاملات بأصفار للحدود الناقصة، و polyval/roots/conv/deconv بتكمل بعضها.</li></ul>\n",
  questions: 
[
    {
      "cat": "syntax",
      "q": "Which command sets the display to fixed-point with 4 decimal digits?",
      "options": [
        "format short",
        "format long",
        "format brief",
        "format 4"
      ],
      "answer": 0,
      "ar": "format short هي الصيغة الافتراضية: فاصلة ثابتة بـ 4 خانات عشرية، زي 50.1429."
    },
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
      "q": "Which function computes the square root of x?",
      "options": [
        "root(x)",
        "sqrt(x)",
        "sqr(x)",
        "x^(1/2) only"
      ],
      "answer": 1,
      "ar": "الجذر التربيعي في ماتلاب هو sqrt(x)، الدوال الجاهزة اسمها sqrt مش root."
    },
    {
      "cat": "syntax",
      "q": "Which function returns the remainder of x divided by y?",
      "options": [
        "mod(x/y)",
        "rem(x,y)",
        "rest(x,y)",
        "div(x,y)"
      ],
      "answer": 1,
      "ar": "rem(x,y) بترجع باقي قسمة x على y، زي rem(25,4) = 1، وبتتسمى كمان دالة الموديولس."
    },
    {
      "cat": "syntax",
      "q": "Which function computes e raised to the power x?",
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
      "q": "Which function returns the complex conjugate of x?",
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
      "q": "Which function extracts the imaginary portion of a complex number x?",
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
      "q": "Which function returns the dimensions of array A as a row vector [m n]?",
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
      "q": "Which function rearranges an r-by-s matrix into an m-by-n matrix?",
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
      "q": "Which command multiplies two polynomials given as coefficient vectors?",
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
      "q": "Which command evaluates a polynomial p at the point 2?",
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
      "q": "Which command finds the roots of a polynomial from its coefficient vector?",
      "options": [
        "roots(p)",
        "zeros(p)",
        "solve(p)",
        "poly(p)"
      ],
      "answer": 0,
      "ar": "roots(p) بترجع جذور كثيرة الحدود من متجه المعاملات."
    },
    {
      "cat": "output",
      "q": "With format short active, what does MATLAB display for 351/7?",
      "options": [
        "50.14285714285715",
        "50.1429",
        "5.0143e+01",
        "50.143"
      ],
      "answer": 1,
      "ar": "format short بتعرض فاصلة ثابتة بـ 4 خانات عشرية: 50.1429."
    },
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
    {
      "cat": "output",
      "q": "What is the result of length([5 9 2 4])?",
      "options": [
        "3",
        "4",
        "1",
        "[1 4]"
      ],
      "answer": 1,
      "ar": "المتجه فيه 4 عناصر، ف length بترجع 4."
    },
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
    {
      "cat": "output",
      "q": "What is the result of sum([3 7 2 16])?",
      "options": [
        "28",
        "7",
        "16",
        "5"
      ],
      "answer": 0,
      "ar": "3 + 7 + 2 + 16 = 28."
    },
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
      "q": "A student types sin(90) expecting 1, but gets 0.8940. Why?",
      "options": [
        "sin is broken in MATLAB",
        "sin expects the angle in radians, not degrees",
        "90 is out of the domain of sin",
        "format short is hiding the real answer"
      ],
      "answer": 1,
      "ar": "الدوال المثلثية في ماتلاب بتشتغل بالراديان. sin(90) بتحسب جيب 90 راديان. عايز الدرجات استخدم sind(90) أو sin(pi/2)."
    },
    {
      "cat": "debug",
      "q": "A student enters 5s^5 + 7s^4 + 2s^2 - 6s + 10 as p = [5 7 2 -6 10]. What is wrong?",
      "options": [
        "Nothing, the vector is correct",
        "The missing s^3 term must be entered as 0: [5 7 0 2 -6 10]",
        "Coefficients must be in ascending order",
        "Polynomials cannot have negative coefficients"
      ],
      "answer": 1,
      "ar": "أي حد ناقص لازم يتحط مكانه صفر. المتجه الصح [5 7 0 2 -6 10] بالترتيب التنازلي للأسس، وبدون الصفر ماتلاب ح يفهمه ككثيرة حدود من الدرجة الرابعة."
    },
    {
      "cat": "debug",
      "q": "reshape([3 1 4; 9 0 7], 4, 2) produces an error. Why?",
      "options": [
        "reshape only works on square matrices",
        "The new dimensions 4x2 = 8 elements do not match the 6 elements of the matrix",
        "The matrix must be transposed first",
        "4 and 2 must be strings"
      ],
      "answer": 1,
      "ar": "قاعدة reshape: r*s لازم تساوي m*n. المصفوفة 2×3 فيها 6 عناصر، و 4×2 = 8، فالأبعاد ما متوافقة. الصح مثلاً reshape(A,3,2)."
    },
    {
      "cat": "debug",
      "q": "cross([1 2],[3 4]) returns an error. What is the cause?",
      "options": [
        "cross needs column vectors only",
        "cross requires both vectors to have exactly 3 elements",
        "The vectors must be sorted first",
        "cross only works with complex numbers"
      ],
      "answer": 1,
      "ar": "الضرب الاتجاهي cross معرف للمتجهات ثلاثية الأبعاد بس، فالمتجهين لازم يكون فيهم 3 عناصر بالضبط."
    },
    {
      "cat": "debug",
      "q": "Why does asin(2) fail to give a real angle?",
      "options": [
        "asin only accepts integers",
        "The domain of asin is x between -1 and 1",
        "asin works in degrees only",
        "2 must be written as 2.0"
      ],
      "answer": 1,
      "ar": "الجيب العكسي معرف بس لـ x بين -1 و 1 (لأن الجيب نفسه مداه [-1, 1])، فأي قيمة خارج النطاق ده ما بترجع زاوية حقيقية."
    },
    {
      "cat": "debug",
      "q": "A student runs diag([1 8 3; 4 2 6; 7 8 3]) expecting a diagonal matrix, but gets the vector [1; 2; 3]. Why?",
      "options": [
        "diag is broken for 3x3 matrices",
        "Passing a matrix to diag extracts its diagonal; to build a diagonal matrix, pass a vector",
        "The matrix must be symmetric",
        "diag needs two arguments to build a matrix"
      ],
      "answer": 1,
      "ar": "diag عندها سلوكين: لو دخلت ليها متجه بتبني مصفوفة قطرية، ولو دخلت ليها مصفوفة بتستخرج القطر كمتجه. عشان يبني مصفوفة لازم يدخل diag([1 2 3])."
    },
    {
      "cat": "debug",
      "q": "rem(4,25) returns 4 instead of the expected remainder 1. What went wrong?",
      "options": [
        "rem does not work with large numbers",
        "The arguments are swapped: rem(x,y) computes the remainder of x/y, so rem(25,4) gives 1",
        "rem rounds instead of dividing",
        "4 and 25 must be complex"
      ],
      "answer": 1,
      "ar": "ترتيب الوسيطات مهم: rem(x,y) بتحسب باقي قسمة x على y. rem(4,25) = 4 لأن 4 أصغر من 25، والمطلوب كان rem(25,4) = 1."
    },
    {
      "cat": "debug",
      "q": "A student wants -10/4 = -2.5 truncated to -2, but floor(-10/4) gives -3. Which function should they use?",
      "options": [
        "ceil",
        "round",
        "fix",
        "sign"
      ],
      "answer": 2,
      "ar": "fix بتقرب تجاه الصفر (بتقص الكسر) فبتديك -2. floor بتروح تجاه السالب ما لا نهاية فبتديك -3."
    },
    {
      "cat": "debug",
      "q": "log10(100) is expected to be 2, but the student typed log(100) and got 4.6052. What is the fix?",
      "options": [
        "Use format long",
        "log computes the natural logarithm (base e); use log10(100) for base 10",
        "Divide the result by 2",
        "100 must be entered as 1e2 only"
      ],
      "answer": 1,
      "ar": "log هو اللوغاريتم الطبيعي (الأساس e) و log10 هو العشري. ln(100) = 4.6052 أما log10(100) = 2."
    },
    {
      "cat": "debug",
      "q": "Typing formatlong returns an error. Why?",
      "options": [
        "format needs a semicolon first",
        "format and long are two separate words and need a space: format long",
        "long is not a valid option",
        "Display format cannot be changed"
      ],
      "answer": 1,
      "ar": "الصيغة الصحيحة format long بمسافة بينهم. formatlong كلمة واحدة وماتلاب ما بيعرفها كأمر."
    },
    {
      "cat": "concept",
      "q": "What does the format command actually change?",
      "options": [
        "The stored value of variables",
        "Only how numbers are displayed in the Command Window",
        "The precision of all calculations",
        "The number of variables in the workspace"
      ],
      "answer": 1,
      "ar": "format بيغير شكل العرض فقط. القيمة المخزنة في الذاكرة والحسابات الداخلية ما بتتأثر أبداً."
    },
    {
      "cat": "concept",
      "q": "What does the predefined variable eps represent?",
      "options": [
        "The number pi",
        "Floating-point precision: the smallest difference between two numbers",
        "An error message",
        "The largest number MATLAB can store"
      ],
      "answer": 1,
      "ar": "eps هي دقة الفاصلة الطافية للكمبيوتر: أصغر فرق بين رقمين، وقيمتها حوالي 2.22e-16."
    },
    {
      "cat": "concept",
      "q": "In MATLAB, 1/0 gives inf (with a warning). What does 0/0 give?",
      "options": [
        "0",
        "1",
        "NaN",
        "inf"
      ],
      "answer": 2,
      "ar": "0/0 تعبير غير معرف رياضياً، فماتلاب بيرجع NaN (Not a Number). القسمة على صفر لرقم غير الصفر بتديك inf."
    },
    {
      "cat": "concept",
      "q": "What does clock return?",
      "options": [
        "The current date as a string",
        "A six-element row vector: [year month day hour minute seconds]",
        "The time in seconds since startup",
        "A random number"
      ],
      "answer": 1,
      "ar": "clock بترجع الوقت الحالي كمتجه صف من 6 عناصر [سنة شهر يوم ساعة دقيقة ثانية]. date هي اللي بترجع التاريخ كنص."
    },
    {
      "cat": "concept",
      "q": "What does the predefined variable ans hold?",
      "options": [
        "The value of pi",
        "The result of the last expression that was not assigned to a variable",
        "The answer to the last roots command",
        "The number of open figures"
      ],
      "answer": 1,
      "ar": "أي تعبير بتنفذه بدون ما تخزنه في متغير، نتيجته بتتحط تلقائياً في ans."
    },
    {
      "cat": "concept",
      "q": "What is the main advantage of atan2(y,x) over atan(y/x)?",
      "options": [
        "It is faster",
        "It uses the signs of x and y to return the angle in the correct quadrant (-pi to pi)",
        "It works in degrees",
        "It accepts complex numbers only"
      ],
      "answer": 1,
      "ar": "atan(y/x) بترجع زاوية بين -π/2 و π/2 بس، أما atan2(y,x) بتستخدم إشارات x و y فبتديك الزاوية في الربع الصحيح بين -π و π."
    },
    {
      "cat": "concept",
      "q": "A polynomial of degree n is stored as a vector. How many coefficients does the vector have?",
      "options": [
        "n",
        "n + 1",
        "n - 1",
        "2n"
      ],
      "answer": 1,
      "ar": "المتجه بيبدأ من معامل x^n لحد الحد الثابت (أس صفر)، ففيه n+1 معامل، وأي حد ناقص بيتحط مكانه صفر."
    },
    {
      "cat": "concept",
      "q": "roots([5 7 0 2 -6 10]) returns 5 values, some of them complex. Why 5?",
      "options": [
        "The vector has 5 nonzero coefficients",
        "A polynomial of degree 5 always has 5 roots, some possibly complex",
        "roots always returns 5 values",
        "The polynomial was entered incorrectly"
      ],
      "answer": 1,
      "ar": "الدرجة بتساوي أكبر أس، وهنا 5، وكثيرة حدود من الدرجة الخامسة عندها 5 جذور بالضبط، وبعضها ممكن يكون أزواج مركبة."
    },
    {
      "cat": "concept",
      "q": "reshape(A,3,2) turns [3 1 4; 9 0 7] into [3 0; 9 4; 1 7]. In what order does reshape take the elements?",
      "options": [
        "Row by row",
        "Column by column",
        "Random order",
        "Diagonal first"
      ],
      "answer": 1,
      "ar": "ماتلاب بياخد العناصر عموداً عموداً (3, 9, 1, 0, 4, 7) وبيوزعها على الأبعاد الجديدة بنفس الطريقة."
    },
    {
      "cat": "concept",
      "q": "For A = [3 7 2 16 9 5 18 13 0 4], [d,n] = max(A) gives d = 18, n = 7. What is n?",
      "options": [
        "The number of elements in A",
        "The position of the largest element (the first one if repeated)",
        "The value of the smallest element",
        "The number of elements larger than 10"
      ],
      "answer": 1,
      "ar": "مع مخرجين، max بترجع القيمة d وموقعها n. 18 موجودة في الموقع 7، ولو القيمة اتكررت بيرجع موقع أول ظهور."
    },
    {
      "cat": "tf",
      "q": "The format long command changes the value MATLAB stores in memory, not only the display.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "format بيغير شكل العرض بس. القيمة المخزنة double بدقتها الكاملة سواء short أو long."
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
    {
      "cat": "tf",
      "q": "log(exp(1)) evaluates to 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "log هي العكس بتاع exp: log(exp(1)) = 1، وكمان exp(log(1)) = 1."
    },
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
      "q": "The domain of asin(x) is x between -1 and 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "asin بتقبل بس x بين -1 و 1، وناتجها بين -π/2 و π/2. نفس المجال لـ acos."
    },
    {
      "cat": "tf",
      "q": "cosh(x) is defined as (e^x - e^-x)/2.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "دا تعريف sinh. cosh(x) = (e^x + e^-x)/2 — إشارة جمع مش طرح."
    },
    {
      "cat": "tf",
      "q": "tanh(x) equals sinh(x) divided by cosh(x).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "tanh = sinh/cosh، زي ما tan = sin/cos بالظبط."
    },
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
      "cat": "tf",
      "q": "In MATLAB, 0/0 produces NaN.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "0/0 تعبير غير معرف فبيدي NaN. أما 1/0 بيدي Inf مع رسالة تحذير."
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
      "q": "Which function returns the standard deviation of the elements of A?",
      "options": [
        "mean(A)",
        "var(A)",
        "std(A)",
        "median(A)"
      ],
      "answer": 2,
      "ar": "std(A) الانحراف المعياري. mean المتوسط و median الوسيط."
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
    {
      "cat": "syntax",
      "q": "For a matrix a, which expression extracts the entire second row?",
      "options": [
        "a(2,:)",
        "a(:,2)",
        "a(2)",
        "a[2]"
      ],
      "answer": 0,
      "ar": "a(2,:) يعني الصف التاني بكل أعمدتو. a(:,2) بيجيب العمود التاني، و a(2) عنصر واحد بالفهرسة الخطية."
    }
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

