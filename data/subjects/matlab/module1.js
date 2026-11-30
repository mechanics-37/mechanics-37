/* Module 1 content - rewritten Nov 30, 2026: Sudanese-style lesson verified against lecture1.ppt; 70-question bank (15 True/False, 20 syntax, 15 code-output, 10 debug, 10 concept); 25 flashcards */
var HUB_MODULE_1 = {
  "lessonHtml": "<h3>الشرح التفصيلي للمحاضرة ١</h3>\n<h3>١. شنو هو ماتلاب؟</h3>\n<p>ماتلاب (MATLAB) اختصار لـ <strong>Matrix Laboratory</strong> يعني مختبر المصفوفات: لغة برمجة عالية المستوى وبيئة حسابية تفاعلية للحسابات الهندسية والرياضية. يعني إيه عالية المستوى؟ يعني فوق لغات زي C و Pascal، وفيها مكتبات أدوات جاهزة اسمها <strong>Toolboxes</strong> بتوفر ليك شغل كتير. وأهم فكرة تحفظها من أول يوم: كل حاجة في ماتلاب مصفوفة، حتى الرقم الواحد بيتخزن كمصفوفة 1×1.</p>\n<div class=\"code\">Assembly  ---&gt;  High Level (C, Pascal)  ---&gt;  MATLAB (أعلى + Toolboxes)</div>\n<h3>٢. الشبابيك الأربعة بتاعة ماتلاب</h3>\n<table class=\"cs-table\"><thead><tr><th>الشباك</th><th>بيعمل شنو</th></tr></thead><tbody><tr><td><strong>Command Window</strong></td><td>بتكتب فيه الأوامر عند علامة المحث <code>&gt;&gt;</code> وبتشوف النتائج.</td></tr><tr><td><strong>Current Directory</strong></td><td>بيعرض ملفات مجلد الشغل الحالي وملفات الـ M-files.</td></tr><tr><td><strong>Workspace</strong></td><td>بيعرض كل المتغيرات الموجودة في الذاكرة وقيمها. <strong>تنبيه:</strong> دبل-كليك على أي متغير بيفتحه في <strong>Array Editor</strong> عشان تشوف عناصرو وتعدلها.</td></tr><tr><td><strong>Command History</strong></td><td>سجل كل الأوامر اللي اتنفذت قبل كدا.</td></tr></tbody></table>\n<p><strong>تنبيه:</strong> الأمر <code>diary</code> بيحفظ كل اللي بيظهر في Command Window في ملف نصي، مفيد لو عايز ترجع لجلسة قديمة.</p>\n<h3>٣. المتغيرات</h3>\n<ul><li><strong>ما في إعلان نوع:</strong> ما بتحتاج تكتب <code>int a; double b;</code> زي لغة C. بتكتب <code>x = 5;</code> وماتلاب بيفهم لوحدو.</li><li><strong>النوع الافتراضي:</strong> أي رقم بيتخزن <strong>double precision</strong> (دقة مزدوجة).</li><li><strong>العدد الواحد (Scalar):</strong> زي <code>x = 5;</code> بيتعامل كمصفوفة 1×1.</li><li><strong>قواعد الأسماء:</strong> اسم المتغير لازم يبدأ بحرف (<code>6x</code> مرفوض)، وينفع يحتوي أرقام وشرطة سفلية، وماتلاب بيفرق بين الحروف الكبيرة والصغيرة (<code>Total</code> غير <code>total</code>).</li></ul>\n<h3>٤. أوامر أساسية بتريّحك</h3>\n<ul><li><code>clc</code>: بينظف شباك الأوامر من المكتوب. <strong>تنبيه:</strong> ما بيمسح المتغيرات، دي بتفضل في الـ Workspace.</li><li><code>disp(x)</code>: بيعرض قيمة المتغير بدون ما يطبع اسمو قبليها.</li><li><code>%</code>: علامة التعليق، أي حاجة بعديها في السطر ماتلاب بيتجاهلها.</li><li><code>Ctrl+C</code>: بيوقف تنفيذ أي أمر شغال في الحال.</li></ul>\n<h3>٥. إنشاء المتجهات والمصفوفات</h3>\n<h4>أ. المتجه الصفي والعمودي</h4>\n<ul><li><strong>المتجه الصفي:</strong> عناصر بين أقواس مربعة مفصولة بمسافات أو فواصل: <code>x = [1 2 5 1]</code></li><li><strong>المتجه العمودي:</strong> بفصل العناصر بفاصلة منقوطة <code>y = [1; 2; 3]</code> أو بتقليب الصفي بعلامة المنقول <code>y = x'</code> فبتقلب الصفوف أعمدة.</li></ul>\n<h4>ب. المصفوفة ثنائية الأبعاد</h4>\n<p>العناصر في الصف الواحد بتتفصل بمسافات، والصفوف بتتفصل بفاصلة منقوطة:</p>\n<div class=\"code\">y = [1 2 3; 5 1 4; 3 2 -1]</div>\n<p><strong>تنبيه مهم:</strong> كل صف لازم يكون فيه نفس عدد العناصر. <code>x = [1 2 3; 4 5]</code> بيطلع خطأ أبعاد، لأن الصف الأول فيه 3 عناصر والتاني عنصرين.</p>\n<h4>ج. معامل النقطتين <code>:</code></h4>\n<ul><li><code>t = 1:10</code> ← متجه من 1 لحد 10 بزيادة افتراضية 1.</li><li><code>k = 2:-0.5:-1</code> ← الصيغة بداية : خطوة : نهاية، فيطلع <code>[2 1.5 1 0.5 0 -0.5 -1]</code>.</li><li><code>B = [1:4; 5:8]</code> ← مصفوفة 2×4: الصف الأول <code>[1 2 3 4]</code> والتاني <code>[5 6 7 8]</code>.</li></ul>\n<h4>د. دوال التوليد الجاهزة</h4>\n<ul><li><code>zeros(M,N)</code>: مصفوفة صفار. مثال: <code>zeros(1,3)</code> ← <code>[0 0 0]</code></li><li><code>ones(M,N)</code>: مصفوفة واحدات. مثال: <code>ones(1,3)</code> ← <code>[1 1 1]</code></li><li><code>rand(M,N)</code>: أرقام عشوائية بتوزيع منتظم على الفتحة (0,1).</li><li><code>linspace(x1,x2,N)</code>: N نقطة متساوية المسافة بين x1 و x2. مثال: <code>linspace(0, 4*pi, 100)</code>.</li></ul>\n<h3>٦. الفهرسة وتحديد العناصر</h3>\n<ul><li>الفهرسة بتبدأ من <strong>1</strong> مش من صفر زي لغة C.</li><li>الفهرس لازم يكون <strong>عدد صحيح موجب</strong>.</li></ul>\n<p>لو عندك المصفوفة <code>A = [3 5 3; 6 8 2; 2 7 3]</code>:</p>\n<ul><li><code>A(3,2)</code> ← العنصر في الصف 3 والعمود 2 = <code>7</code></li><li><code>A(2,:)</code> ← الصف التاني كامل = <code>[6 8 2]</code></li><li><code>A(:,2)</code> ← العمود التاني كامل</li><li><code>A(1:2,2)</code> ← عناصر الصف الأول والتاني في العمود التاني = <code>[5; 8]</code></li><li><code>A(6)</code> ← الفهرسة الخطية: العد بيكون عمود عمود (العمود الأول كامل وبعدين التاني)، فالعنصر السادس = <code>7</code></li></ul>\n<h4>أخطاء الفهرسة الشائعة</h4>\n<ul><li><code>A(0)</code> أو <code>A(-2)</code> ← <code>??? Subscript indices must either be real positive integers or logicals.</code></li><li><code>A(4,2)</code> في مصفوفة 3×3 ← <code>??? Index exceeds matrix dimensions.</code></li></ul>\n<h3>٧. تجميع المصفوفات</h3>\n<p>لو <code>x = [1 2]</code> و <code>y = [4 5]</code> و <code>z = [0 0]</code>:</p>\n<ul><li><code>A = [x y]</code> ← تجميع أفقي جنب بعض: <code>[1 2 4 5]</code> (لازم نفس عدد الصفوف).</li><li><code>B = [x ; y]</code> ← تجميع رأسي فوق بعض: مصفوفة 2×2 (لازم نفس عدد الأعمدة).</li></ul>\n<p><strong>الخطأ المتوقع:</strong> <code>C = [x y ; z]</code> ← الصف الأول طولو 4 عناصر و z فيها عنصرين بس، فيطلع:</p>\n<div class=\"code\">??? Error using ==&gt; vertcat\nCAT arguments dimensions are not consistent.</div>\n<h3>٨. العمليات على المصفوفات: الجبرية ضد العنصرية</h3>\n<h4>أ. العمليات الجبرية (Matrix Operations)</h4>\n<table class=\"cs-table\"><thead><tr><th>المعامل</th><th>الوظيفة</th><th>الشرط</th></tr></thead><tbody><tr><td><code>+</code></td><td>الجمع</td><td>نفس الأبعاد تمامًا</td></tr><tr><td><code>-</code></td><td>الطرح</td><td>نفس الأبعاد تمامًا</td></tr><tr><td><code>*</code></td><td>الضرب الجبري</td><td>عدد أعمدة الأولى = عدد صفوف الثانية</td></tr><tr><td><code>/</code></td><td>القسمة الجبرية</td><td>قسمة مصفوفات خطية</td></tr><tr><td><code>^</code></td><td>الأس الجبري</td><td><strong>المصفوفة لازم تكون مربعة (N×N)</strong></td></tr><tr><td><code>'</code></td><td>المنقول المرافق (Conjugate Transpose)</td><td>قلب الصفوف أعمدة</td></tr></tbody></table>\n<p><strong>تنبيه:</strong> الضرب الجبري ما تبديلي: <code>A*B</code> غير <code>B*A</code> في الغالب، لأن كل عنصر في الناتج بيتجمع من صف في عمود بالترتيب.</p>\n<h4>ب. العمليات العنصرية (بالنقطة)</h4>\n<p>لو عايز العملية تتم بين كل عنصر والعنصر المقابل ليه، حط نقطة قبل المعامل: <code>.*</code> للضرب و <code>./</code> للقسمة و <code>.^</code> للأس. الشرط الوحيد: المصفوفتين بنفس الأبعاد تمامًا. و <code>A.*B</code> هنا يساوي <code>B.*A</code> عادي.</p>\n<h4>ج. أخطاء نسيان النقطة (أشهر أخطاء المحاضرة)</h4>\n<ul><li><code>K = x^2</code> على متجه ← <code>??? Error using ==&gt; mpower Matrix must be square.</code> الصح: <code>x.^2</code></li><li><code>B = x * y</code> لمتجهين بنفس الحجم ← <code>??? Error using ==&gt; mtimes Inner matrix dimensions must agree.</code> الصح: <code>x.*y</code></li></ul>\n<h4>د. مثال محلول من المحاضرة</h4>\n<p>لو <code>A = [1 2 3; 5 1 4; 3 2 -1]</code>، بنجيب الصف الأول والتالت:</p>\n<ul><li><code>x = A(1,:)</code> ← <code>[1 2 3]</code></li><li><code>y = A(3,:)</code> ← <code>[3 2 -1]</code></li></ul>\n<p>وبعدين العمليات العنصرية:</p>\n<ul><li><code>b = x .* y</code> ← <code>[1*3, 2*2, 3*(-1)]</code> = <code>[3 4 -3]</code></li><li><code>c = x ./ y</code> ← <code>[1/3, 2/2, 3/(-1)]</code> = <code>[0.33 1 -3]</code></li><li><code>d = x .^ 2</code> ← <code>[1 4 9]</code></li></ul>\n<p><strong>ملاحظة:</strong> في نسخة السلايدات y مطبوعة <code>[3 4 -1]</code> والناتج <code>[3 8 -3]</code>، لكن ده بيتعارض مع مصفوفة A المكتوبة في نفس السلايد. حسب A كما هي مكتوبة، الصح <code>[3 2 -1]</code> والناتج <code>[3 4 -3]</code>.</p>\n<h3>٩. تطبيق: linspace مع الدوال</h3>\n<div class=\"code\">x = linspace(0, 4*pi, 100);\ny = sin(x);\ny1 = exp(-x/3);\ny2 = y .* y1;   % لازم نقطة: y*y1 بيطلع خطأ mtimes</div>\n<p>الفكرة: بنولد 100 نقطة بين 0 و 4π، وبعدين بنطبق الدوال على المتجه كله مرة واحدة، والضرب بين متجهين بنفس الطول لازم يكون عنصري.</p>\n<h3>١٠. العوامل العلائقية والمنطقية</h3>\n<ul><li>العلائقية: <code>==</code> يساوي، <code>~=</code> ما يساوي، <code>&lt;</code> أصغر، <code>&gt;</code> أكبر، <code>&lt;=</code> و <code>&gt;=</code>. النتيجة دايمًا <code>1</code> (صح) أو <code>0</code> (غلط).</li><li>المنطقية: <code>&amp;</code> يعني AND و <code>|</code> يعني OR، وبتشتغل عنصر بعنصر.</li></ul>\n<p><strong>تنبيه:</strong> المقارنة بتتكتب بعلامتين <code>==</code>. العلامة الواحدة <code>=</code> للتخزين والإسناد بس، وكتابة <code>if x = 5</code> غلط.</p>\n<h3>١١. المساعدة: help و lookfor</h3>\n<ul><li><code>help functionname</code>: بيجيب توثيق دالة تعرف اسمها، زي <code>help linspace</code>.</li><li><code>lookfor keyword</code>: بيدور بكلمة مفتاحية لما تكون ما عارف اسم الدالة بالضبط.</li></ul>",
  "questions": [
    {
      "cat": "tf",
      "q": "In MATLAB, array and matrix indexing begins at 0.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "الفهرسة في ماتلاب بتبدأ من 1، مش من صفر زي لغة C."
    },
    {
      "cat": "syntax",
      "q": "MATLAB stands for:",
      "options": [
        "Matrix Laboratory",
        "Math Library",
        "Matric Library",
        "Matrix Library"
      ],
      "answer": 0,
      "ar": "MATLAB اختصار Matrix Laboratory يعني مختبر المصفوفات."
    },
    {
      "cat": "output",
      "q": "What is the output of `t = 1:10`?",
      "options": [
        "A row vector of the integers from 1 to 10",
        "A 10 × 10 matrix",
        "The scalar 10",
        "A column vector from 10 down to 1"
      ],
      "answer": 0,
      "ar": "معامل النقطتين بزيادة افتراضية 1: من 1 لحد 10 في متجه صفي."
    },
    {
      "cat": "debug",
      "q": "Running `A(0)` or `A(-2)` produces which message?",
      "options": [
        "`Index exceeds matrix dimensions.`",
        "`Subscript indices must either be real positive integers or logicals.`",
        "`Matrix must be square.`",
        "`Inner matrix dimensions must agree.`"
      ],
      "answer": 1,
      "ar": "الفهرس لازم يكون عدد صحيح موجب، والصفر والسالب مرفوضين."
    },
    {
      "cat": "concept",
      "q": "Why is MATLAB considered a high-level language?",
      "options": [
        "It runs only on powerful computers",
        "It sits above languages like C and Pascal and provides ready-made toolboxes",
        "It is written in Assembly",
        "It needs no installation"
      ],
      "answer": 1,
      "ar": "ماتلاب فوق لغات زي C و Pascal في المستوى، وفيه مكتبات جاهزة بتوفر شغل كتير."
    },
    {
      "cat": "tf",
      "q": "A simple scalar like `x = 5` is stored in MATLAB as a 1 × 1 matrix.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "أي رقم في ماتلاب بيتعامل كمصفوفة، والعدد الواحد مصفوفة 1 في 1."
    },
    {
      "cat": "syntax",
      "q": "Which command clears the Command Window?",
      "options": [
        "`clear`",
        "`clc`",
        "`close all`",
        "`clear all`"
      ],
      "answer": 1,
      "ar": "clc بتنظف الشاشة بس. clear بتمسح المتغيرات من الـ Workspace، دي حاجة تانية خالص."
    },
    {
      "cat": "output",
      "q": "What vector does `k = 2:-0.5:-1` produce?",
      "options": [
        "`[2 1 0 -1]`",
        "`[2 1.5 1 0.5 0 -0.5 -1]`",
        "`[-1 -0.5 0 0.5 1 1.5 2]`",
        "`[2 1.5 1]`"
      ],
      "answer": 1,
      "ar": "الصيغة بداية:خطوة:نهاية — بنبدأ من 2 وننقص 0.5 كل مرة لحد ما نوصل -1."
    },
    {
      "cat": "debug",
      "q": "For a 3 × 3 matrix A, running `A(4,2)` gives:",
      "options": [
        "`Subscript indices must either be real positive integers or logicals.`",
        "`Index exceeds matrix dimensions.`",
        "`Matrix must be square.`",
        "`Undefined function or variable.`"
      ],
      "answer": 1,
      "ar": "المصفوفة فيها 3 صفوف بس، فطلب الصف الرابع بيتجاوز أبعادها."
    },
    {
      "cat": "concept",
      "q": "Why does matrix multiplication `A*B` require the number of columns of A to equal the number of rows of B?",
      "options": [
        "It is only a naming convention",
        "Every result element pairs a full row of A with a full column of B, so the lengths must match",
        "It makes printing easier",
        "It is required only for square matrices"
      ],
      "answer": 1,
      "ar": "كل عنصر في الناتج بيتجمع من صف كامل في عمود كامل، فلازم طولهم يتطابق."
    },
    {
      "cat": "tf",
      "q": "`rand(M,N)` generates uniformly distributed random numbers on the open interval (0,1).",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "rand بتولد أرقام عشوائية بتوزيع منتظم بين 0 و 1."
    },
    {
      "cat": "syntax",
      "q": "Which command displays the value of the variable `x`?",
      "options": [
        "`displayx`",
        "`echo x`",
        "`disp(x)`",
        "`print(x)`"
      ],
      "answer": 2,
      "ar": "disp(x) بتعرض قيمة المتغير بدون ما تكتب اسمو قبليها."
    },
    {
      "cat": "output",
      "q": "What are the dimensions of B after `B = [1:4; 5:8]`?",
      "options": [
        "4 × 2",
        "2 × 4",
        "1 × 8",
        "8 × 1"
      ],
      "answer": 1,
      "ar": "الصف الأول [1 2 3 4] والصف التاني [5 6 7 8]: صفين في 4 أعمدة."
    },
    {
      "cat": "debug",
      "q": "With `x = [1 2]`, `y = [4 5]`, `z = [0 0]`, running `C = [x y ; z]` causes:",
      "options": [
        "`Error using vertcat: CAT arguments dimensions are not consistent.`",
        "`Index exceeds matrix dimensions.`",
        "`Matrix must be square.`",
        "No error; C is 2 × 4"
      ],
      "answer": 0,
      "ar": "الصف الأول بقى طولو 4 عناصر و z فيها عنصرين بس، والصفوف لازم تتساوى في الطول."
    },
    {
      "cat": "concept",
      "q": "When should you use the dot operators `.*` `./` `.^`?",
      "options": [
        "Always, in every calculation",
        "When you want the operation applied to each pair of corresponding elements of equal-size arrays",
        "Only with complex numbers",
        "Only inside functions"
      ],
      "answer": 1,
      "ar": "النقطة معناها عنصر بعنصر: كل عنصر مع المقابل بتاعو، والأبعاد لازم تتطابق."
    },
    {
      "cat": "tf",
      "q": "The `diary` command saves everything that appears in the Command Window to a text file.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "diary بيسجل الجلسة كلها في ملف نصي، وبتقدر ترجع ليها بعدين."
    },
    {
      "cat": "syntax",
      "q": "To add a comment in MATLAB code, use:",
      "options": [
        "`//`",
        "`#`",
        "`%`",
        "`/* */`"
      ],
      "answer": 2,
      "ar": "التعليق في ماتلاب بيبدأ بعلامة % وأي حاجة بعديها في السطر ما بتتنفذ."
    },
    {
      "cat": "output",
      "q": "What is the output of `ones(1,3)`?",
      "options": [
        "`[0 0 0]`",
        "`[1; 1; 1]`",
        "A 3 × 3 matrix of ones",
        "`[1 1 1]`"
      ],
      "answer": 3,
      "ar": "ones(1,3) صف واحد في 3 أعمدة كلها واحدات."
    },
    {
      "cat": "debug",
      "q": "`K = x^2` where x is a row vector fails with:",
      "options": [
        "`Error using mpower: Matrix must be square.`",
        "`Index exceeds matrix dimensions.`",
        "`Inner matrix dimensions must agree.`",
        "`Undefined variable x.`"
      ],
      "answer": 0,
      "ar": "الأس الجبري ^ بيشتغل على المصفوفات المربعة بس. لو قصدك تربيع كل عنصر: x.^2."
    },
    {
      "cat": "concept",
      "q": "What is the difference between the Workspace and the Command History?",
      "options": [
        "They show the same thing",
        "Workspace shows current variables; Command History logs executed commands",
        "Workspace logs commands; Command History shows variables",
        "Command History stores files"
      ],
      "answer": 1,
      "ar": "الـ Workspace للمتغيرات الحالية، والـ Command History سجل الأوامر القديمة."
    },
    {
      "cat": "tf",
      "q": "For any two matrices A and B, `A*B` always gives the same result as `B*A`.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "ضرب المصفوفات ما تبديلي: A*B غير B*A في الغالب، لأن كل عنصر ناتج من صف في عمود بالترتيب."
    },
    {
      "cat": "syntax",
      "q": "To stop the execution of a running MATLAB command, press:",
      "options": [
        "Ctrl+S",
        "Ctrl+C",
        "Ctrl+B",
        "Ctrl+Enter"
      ],
      "answer": 1,
      "ar": "Ctrl+C بيوقف أي أمر شغال في الحال."
    },
    {
      "cat": "output",
      "q": "For a matrix A, what does `A(2,:)` return?",
      "options": [
        "All elements in column 2",
        "All elements in row 2",
        "Only the element A(2,2)",
        "The whole matrix except row 2"
      ],
      "answer": 1,
      "ar": "النقطتين في موضع العمود معناها كل الأعمدة، فبتجيب الصف التاني كامل."
    },
    {
      "cat": "debug",
      "q": "`B = x * y` for two row vectors of the same length fails with:",
      "options": [
        "`Error using mpower: Matrix must be square.`",
        "`Error using mtimes: Inner matrix dimensions must agree.`",
        "`Index exceeds matrix dimensions.`",
        "`CAT arguments dimensions are not consistent.`"
      ],
      "answer": 1,
      "ar": "ضرب متجه 1×n في متجه 1×n ما ممكن جبريًا: أعمدة الأولى ما بتساوي صفوف التانية. الصح للعنصري: x.*y."
    },
    {
      "cat": "concept",
      "q": "Why is `A*B` generally different from `B*A`?",
      "options": [
        "MATLAB randomizes results",
        "Each result element combines a row with a column in order, so swapping changes the pairing",
        "B*A is always zero",
        "They are actually always equal"
      ],
      "answer": 1,
      "ar": "ضرب المصفوفات بيعتمد على ترتيب الصف في العمود، فالترتيب بيفرق في النتيجة."
    },
    {
      "cat": "tf",
      "q": "The expression `t = 1:10` creates a vector of the integers from 1 to 10.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "معامل النقطتين بيبدأ من 1 ويزيد واحد واحد لحد ما يوصل 10."
    },
    {
      "cat": "syntax",
      "q": "Which of the following is an invalid MATLAB variable name?",
      "options": [
        "`total2`",
        "`result_1`",
        "`2ndValue`",
        "`sumA`"
      ],
      "answer": 2,
      "ar": "اسم المتغير ما ينفع يبدأ برقم، لازم يبدأ بحرف."
    },
    {
      "cat": "output",
      "q": "For a 3 × 3 matrix A, what does `A(1:2,2)` return?",
      "options": [
        "Rows 1 and 2 of column 2",
        "Row 2 of columns 1 and 2",
        "The first two rows entirely",
        "The scalar A(1,2)"
      ],
      "answer": 0,
      "ar": "النطاق 1:2 بيحدد الصف الأول والتاني، والـ 2 بتحدد العمود التاني، فبيطلع عمود فيه عنصرين."
    },
    {
      "cat": "debug",
      "q": "`x = [1 2 3; 4 5]` fails because:",
      "options": [
        "every row of a matrix must have the same number of elements",
        "MATLAB does not accept the number 5",
        "the semicolon must come first",
        "matrices need at least three rows"
      ],
      "answer": 0,
      "ar": "الصف الأول فيه 3 عناصر والتاني عنصرين، وماتلاب بيشترط مصفوفة مستطيلة منتظمة."
    },
    {
      "cat": "concept",
      "q": "What does linear indexing like `A(6)` mean?",
      "options": [
        "The sixth row of A",
        "Elements are counted with a single index, column by column",
        "The sixth column of A",
        "An error; two indices are always required"
      ],
      "answer": 1,
      "ar": "الفهرسة الخطية بتعد العناصر رقم واحد: العمود الأول كامل، بعدين التاني، وهكذا."
    },
    {
      "cat": "tf",
      "q": "You must declare a variable's type before assigning a value to it in MATLAB.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "ماتلاب ما بيحتاج إعلان نوع: بتكتب الاسم والقيمة والمتغير بيتم إنشاؤه تلقائيًا."
    },
    {
      "cat": "syntax",
      "q": "Which syntax correctly creates the row vector [1 2 5 1]?",
      "options": [
        "`x = [1; 2; 5; 1]`",
        "`x = (1, 2, 5, 1)`",
        "`x = [1 2 5 1]`",
        "`x = {1 2 5 1}`"
      ],
      "answer": 2,
      "ar": "المتجه الصفي عناصرو جوّا أقواس مربعة مفصولة بمسافات أو فواصل."
    },
    {
      "cat": "output",
      "q": "Given `x = [1 2 3]` and `y = [3 2 -1]`, what is `x .* y`?",
      "options": [
        "`[3 4 -3]`",
        "`[3 2 -3]`",
        "`[4 4 2]`",
        "An error"
      ],
      "answer": 0,
      "ar": "ضرب عنصري: 1×3=3 و 2×2=4 و 3×(-1)=-3."
    },
    {
      "cat": "debug",
      "q": "Two 1 × 100 vectors y and y1 are correctly multiplied by:",
      "options": [
        "`y * y1`",
        "`y .* y1`",
        "`y ^ y1`",
        "`y / y1`"
      ],
      "answer": 1,
      "ar": "عشان تضرب كل نقطة في مقابلتها لازم الضرب العنصري .*؛ النجمة الوحدها بتطلع خطأ mtimes."
    },
    {
      "cat": "concept",
      "q": "When is `lookfor` more useful than `help`?",
      "options": [
        "When you want the full documentation of a known function",
        "When you know a keyword but not the exact function name",
        "When MATLAB is offline",
        "When the function has no documentation"
      ],
      "answer": 1,
      "ar": "help لازم تعرف اسم الدالة، لكن lookfor بتدور بأي كلمة مفتاحية."
    },
    {
      "cat": "tf",
      "q": "`x.^2` computes the square of every element of the vector x.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "النقطة قبل الأس بتخلي العملية عنصر بعنصر، فكل عنصر بيتربع لوحدو."
    },
    {
      "cat": "syntax",
      "q": "Which syntax creates a column vector?",
      "options": [
        "`y = [1, 2, 3]`",
        "`y = [1; 2; 3]`",
        "`y = (1; 2; 3)`",
        "`y = 1, 2, 3`"
      ],
      "answer": 1,
      "ar": "الفاصلة المنقوطة جوّا الأقواس بتنزل صف جديد، فبتديك متجه عمودي."
    },
    {
      "cat": "output",
      "q": "Given `x = [1 2 3]` and `y = [3 2 -1]`, what is `x ./ y`?",
      "options": [
        "`[0.3333 1 -3]`",
        "`[3 1 -0.3333]`",
        "`[0.3333 0.5 -3]`",
        "`[1 1 1]`"
      ],
      "answer": 0,
      "ar": "قسمة عنصرية: 1/3 و 2/2=1 و 3/(-1)=-3."
    },
    {
      "cat": "debug",
      "q": "Writing `if x = 5` for a comparison is wrong because:",
      "options": [
        "`=` assigns a value; equality is tested with `==`",
        "`if` does not accept numbers",
        "the spaces are illegal",
        "`x` must be written in capital letters"
      ],
      "answer": 0,
      "ar": "العلامة الواحدة = للتخزين والإسناد، والمقارنة بتتكتب بعلامتين ==."
    },
    {
      "cat": "concept",
      "q": "What do relational operators like `>` and `==` return in MATLAB?",
      "options": [
        "The numbers -1 and 1",
        "Logical 1 (true) or 0 (false)",
        "The larger operand",
        "A text string"
      ],
      "answer": 1,
      "ar": "أي مقارنة بترجع 1 لو صح و0 لو غلط."
    },
    {
      "cat": "tf",
      "q": "The comparison `5 > 3` returns the value 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "العوامل العلائقية بترجع 1 لما الشرط صح، و0 لما غلط."
    },
    {
      "cat": "syntax",
      "q": "Which operator converts a row vector into a column vector?",
      "options": [
        "`.`",
        "`'`",
        "`~`",
        "`^`"
      ],
      "answer": 1,
      "ar": "علامة ' بتعمل المنقول: بتقلب الصفوف أعمدة والأعمدة صفوف."
    },
    {
      "cat": "output",
      "q": "Given `x = [1 2 3]`, what is `x .^ 2`?",
      "options": [
        "`[2 4 6]`",
        "`14`",
        "`[1 4 9]`",
        "`[1 2 3]`"
      ],
      "answer": 2,
      "ar": "كل عنصر بيتربع لوحدو: 1 و 4 و 9."
    },
    {
      "cat": "debug",
      "q": "You typed `hel plot` and got an error. The most likely cause is:",
      "options": [
        "MATLAB has no plot function",
        "`hel` is a typo; the correct command is `help`",
        "help works online only",
        "plot must be in capital letters"
      ],
      "answer": 1,
      "ar": "الأمر الصحيح help، والغلط الإملائي في اسم الأمر بيطلع Unrecognized function or variable."
    },
    {
      "cat": "concept",
      "q": "After running `clc`, what happens to your variables?",
      "options": [
        "They are all deleted",
        "Nothing; they stay untouched in the Workspace",
        "They are saved to disk",
        "They are converted to integers"
      ],
      "answer": 1,
      "ar": "clc بتنظف الشاشة بس، والمتغيرات بتفضل في الذاكرة زي ما هي."
    },
    {
      "cat": "tf",
      "q": "The `help` command is used to search for functions by keyword when you do not know the exact name.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "البحث بالكلمة المفتاحية عمل lookfor، أما help لازم تعطيها اسم دالة تعرفو."
    },
    {
      "cat": "syntax",
      "q": "When writing a 2D matrix, its rows are separated by:",
      "options": [
        "a comma `,`",
        "a colon `:`",
        "a semicolon `;`",
        "a slash `/`"
      ],
      "answer": 2,
      "ar": "الصفوف بتتفصل بالفاصلة المنقوطة ; والعناصر جوّا الصف بمسافات أو فواصل."
    },
    {
      "cat": "output",
      "q": "Given `x = [1 2]` and `y = [4 5]`, what is `[x y]`?",
      "options": [
        "`[1 2; 4 5]`",
        "`[1 2 4 5]`",
        "`[5 7]`",
        "An error"
      ],
      "answer": 1,
      "ar": "تجميع أفقي: المتجهين بيتلصقوا جنب بعض في صف واحد أطول."
    },
    {
      "cat": "debug",
      "q": "What is wrong with the expression `v(1.5)`?",
      "options": [
        "Nothing; fractions are fine as indices",
        "Indices must be positive integers, not fractions",
        "v must be a matrix, not a vector",
        "The dot must be replaced by a comma"
      ],
      "answer": 1,
      "ar": "الفهرس لازم يكون عدد صحيح موجب، والكسور مرفوضة زي الصفر والسالب."
    },
    {
      "cat": "concept",
      "q": "What does `disp(x)` do differently from typing `x` alone?",
      "options": [
        "It shows the value without printing the variable name",
        "It deletes the variable after showing it",
        "It shows the variable's type only",
        "There is no difference"
      ],
      "answer": 0,
      "ar": "disp(x) بتعرض القيمة نضيفة من غير سطر 'x =' قبليها."
    },
    {
      "cat": "tf",
      "q": "`[x y]` stacks the row vectors x and y on top of each other.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "[x y] تجميع أفقي يعني جنب بعض. التكديس فوق بعض بيتم بـ [x; y]."
    },
    {
      "cat": "syntax",
      "q": "`zeros(2,3)` creates:",
      "options": [
        "a 3 × 2 matrix of ones",
        "a 2 × 3 matrix of zeros",
        "a 2 × 3 matrix of random numbers",
        "two vectors of length 3"
      ],
      "answer": 1,
      "ar": "zeros(M,N) بتعمل مصفوفة صفار أبعادها M صفوف في N أعمدة."
    },
    {
      "cat": "output",
      "q": "Given `x = [1 2]` and `y = [4 5]`, what is `[x; y]`?",
      "options": [
        "`[1 2 4 5]`",
        "A 2 × 2 matrix with rows [1 2] and [4 5]",
        "`[1; 2; 4; 5]`",
        "`[4 6]`"
      ],
      "answer": 1,
      "ar": "الفاصلة المنقوطة بتحط y صف تاني تحت x، فبتطلع مصفوفة 2 في 2."
    },
    {
      "cat": "tf",
      "q": "`linspace(0, 1, 5)` produces exactly 5 equally spaced values between 0 and 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "linspace بتحدد البداية والنهاية وعدد النقاط، والمسافات بتطلع متساوية."
    },
    {
      "cat": "syntax",
      "q": "Which function generates exactly N equally spaced points between two values?",
      "options": [
        "the colon operator `:`",
        "`linspace`",
        "`range`",
        "`space`"
      ],
      "answer": 1,
      "ar": "linspace(bidaya, nihaya, N) بتولد N نقطة متساوية المسافة بين القيمتين."
    },
    {
      "cat": "output",
      "q": "What is the value of `5 > 3` in MATLAB?",
      "options": [
        "`0`",
        "`1`",
        "`5`",
        "An error"
      ],
      "answer": 1,
      "ar": "المقارنة صحيحة فالناتج 1."
    },
    {
      "cat": "tf",
      "q": "`A(:,2)` selects all elements of the second row of A.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "A(:,2) بتجيب العمود التاني كامل. الصف التاني بيتجاب بـ A(2,:)."
    },
    {
      "cat": "syntax",
      "q": "Which window shows the variables currently stored in memory?",
      "options": [
        "Command Window",
        "Command History",
        "Workspace",
        "Current Folder"
      ],
      "answer": 2,
      "ar": "الـ Workspace بيعرض كل المتغيرات النشطة وقيمها وأبعادها."
    },
    {
      "cat": "output",
      "q": "What is the value of `(5>3) & (2>4)`?",
      "options": [
        "`1`",
        "`0`",
        "`2`",
        "An error"
      ],
      "answer": 1,
      "ar": "الأول صح (1) والتاني غلط (0)، و AND بيطلع 1 بس لو الاتنين صح."
    },
    {
      "cat": "tf",
      "q": "The `clc` command clears the Command Window.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "ar": "clc بتنظف شباك الأوامر من المكتوب، بس المتغيرات بتفضل موجودة في الذاكرة."
    },
    {
      "cat": "syntax",
      "q": "Which window keeps a log of previously executed commands?",
      "options": [
        "Command History",
        "Current Directory",
        "Workspace",
        "Array Editor"
      ],
      "answer": 0,
      "ar": "الـ Command History بيسجل كل الأوامر اللي اتنفذت قبل كدا."
    },
    {
      "cat": "output",
      "q": "What is the value of `5 ~= 3`?",
      "options": [
        "`0`",
        "`1`",
        "`5`",
        "An error"
      ],
      "answer": 1,
      "ar": "خمسة فعلاً ما بتساوي تلاتة، فالناتج 1."
    },
    {
      "cat": "tf",
      "q": "`6x` is a valid variable name in MATLAB.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "ar": "اسم المتغير لازم يبدأ بحرف، ما ينفع يبدأ برقم."
    },
    {
      "cat": "syntax",
      "q": "Double-clicking a variable in the Workspace window opens it in:",
      "options": [
        "the Command Window",
        "the Array Editor",
        "the Help Browser",
        "the Current Folder"
      ],
      "answer": 1,
      "ar": "الدبل-كليك على المتغير بيفتحو في Array Editor عشان تشوف وتعدل عناصرو."
    },
    {
      "cat": "output",
      "q": "Given A = [3 5 3; 6 8 2; 2 7 3], what is `A(6)`?",
      "options": [
        "`2`",
        "`7`",
        "`8`",
        "`6`"
      ],
      "answer": 1,
      "ar": "الفهرسة الخطية بتعد عمود عمود: العمود الأول 3,6,2 (مواقع 1-3)، العمود التاني 5,8,7 (مواقع 4-6)، فالموقع 6 هو 7."
    },
    {
      "cat": "syntax",
      "q": "Unless specified otherwise, every numeric variable in MATLAB is created as:",
      "options": [
        "an integer",
        "a single-precision scalar",
        "a double-precision matrix",
        "a character array"
      ],
      "answer": 2,
      "ar": "النوع الافتراضي double precision، ودايمًا بيتخزن كمصفوفة."
    },
    {
      "cat": "syntax",
      "q": "Which operator performs element-by-element exponentiation?",
      "options": [
        "`^`",
        "`.^`",
        "`**`",
        "`exp`"
      ],
      "answer": 1,
      "ar": "النقطة قبل الأس .^ بترفع كل عنصر للقوة لوحدو، بدون قوانين المصفوفات."
    },
    {
      "cat": "syntax",
      "q": "Which symbol is the logical AND operator in MATLAB?",
      "options": [
        "`&&`",
        "`&`",
        "`AND`",
        "`*`"
      ],
      "answer": 1,
      "ar": "الرمز & هو AND وبيشتغل عنصر بعنصر."
    },
    {
      "cat": "syntax",
      "q": "Which operator means 'not equal to' in MATLAB?",
      "options": [
        "`!=`",
        "`<>`",
        "`~=`",
        "`=/=`"
      ],
      "answer": 2,
      "ar": "ما يساوي في ماتلاب بتتكتب ~=، مش != زي لغات تانية."
    },
    {
      "cat": "syntax",
      "q": "Which command searches the documentation for a keyword when the exact function name is unknown?",
      "options": [
        "`help`",
        "`find`",
        "`lookfor`",
        "`search`"
      ],
      "answer": 2,
      "ar": "lookfor كلمة بتدور على كل الدوال المتعلقة بالكلمة دي."
    }
  ],
  "flashcards": [
    {
      "front": "MATLAB Language Level",
      "back": "لغة عالية المستوى فوق C و Pascal، وفيها حزم أدوات جاهزة (Toolboxes)."
    },
    {
      "front": "Command Window",
      "back": "شباك تنفيذ الأوامر وظهور النتائج عند المحث >>."
    },
    {
      "front": "Workspace Window",
      "back": "بيعرض المتغيرات الموجودة في الذاكرة وقيمها وأبعادها، والدبل-كليك بيفتح Array Editor."
    },
    {
      "front": "Command History & diary",
      "back": "سجل الأوامر السابقة، وdiary بيحفظ الجلسة كلها في ملف نصي."
    },
    {
      "front": "clc",
      "back": "بينظف شباك الأوامر من المكتوب، والمتغيرات بتفضل في الذاكرة زي ما هي."
    },
    {
      "front": "disp(x)",
      "back": "بيعرض قيمة المتغير بدون ما يطبع اسمو قبليها."
    },
    {
      "front": "%",
      "back": "علامة التعليق: أي حاجة بعديها في السطر ماتلاب بيتجاهلها."
    },
    {
      "front": "Ctrl+C",
      "back": "بيوقف تنفيذ أي أمر شغال في الحال."
    },
    {
      "front": "Variable Naming",
      "back": "لازم يبدأ بحرف (6x مرفوض)، وينفع أرقام وشرطة سفلية، وماتلاب بيفرق بين الحروف الكبيرة والصغيرة."
    },
    {
      "front": "Default Data Type",
      "back": "أي رقم بيتخزن double precision كمصفوفة، والعدد الواحد مصفوفة 1×1."
    },
    {
      "front": "Matrix Indexing Start",
      "back": "الفهرسة بتبدأ من 1 مش من صفر، والفهرس لازم يكون عدد صحيح موجب."
    },
    {
      "front": "Row vs Column Separator",
      "back": "المسافة أو الفاصلة للعناصر في نفس الصف، والفاصلة المنقوطة ; بتفصل الصفوف."
    },
    {
      "front": "Transpose '",
      "back": "علامة ' بتقلب الصفوف أعمدة (المنقول)."
    },
    {
      "front": "Colon :",
      "back": "توليد متسلسلات: 1:10 بخطوة 1، و 2:-0.5:-1 بخطوة سالبة."
    },
    {
      "front": "zeros / ones",
      "back": "مصفوفة صفار أو واحدات بأبعاد M×N."
    },
    {
      "front": "rand(M,N)",
      "back": "أرقام عشوائية بتوزيع منتظم على الفتحة (0,1)."
    },
    {
      "front": "linspace(x1,x2,N)",
      "back": "N نقطة متساوية المسافة بين قيمتين."
    },
    {
      "front": "Linear Indexing A(k)",
      "back": "عد العناصر برقم واحد: عمود عمود."
    },
    {
      "front": "A(0) or A(-2)",
      "back": "Subscript indices must either be real positive integers or logicals."
    },
    {
      "front": "A(4,2) on 3x3",
      "back": "Index exceeds matrix dimensions."
    },
    {
      "front": "vertcat Error",
      "back": "[x y ; z] بأطوال مختلفة: CAT arguments dimensions are not consistent."
    },
    {
      "front": "mpower Error",
      "back": "x^2 على متجه: Matrix must be square. الصح: x.^2."
    },
    {
      "front": "mtimes Error",
      "back": "x*y لمتجهين بنفس الحجم: Inner matrix dimensions must agree. الصح: x.*y."
    },
    {
      "front": "Relational Operators",
      "back": "== يساوي، ~= ما يساوي، < > <= >= — النتيجة 1 صح أو 0 غلط."
    },
    {
      "front": "help vs lookfor",
      "back": "help لدالة تعرف اسمها، lookfor للبحث بكلمة مفتاحية."
    }
  ]
};
