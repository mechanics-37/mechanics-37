/* Module 1 content - rewritten Nov 30, 2026: Sudanese-style lesson verified against lecture1.ppt; 70-question bank (15 True/False, 20 syntax, 15 code-output, 10 debug, 10 concept); 25 flashcards */
var HUB_MODULE_1 = {
  "lessonHtml": "<h3>الشرح التفصيلي للمحاضرة ١</h3>\n<h3>١. شنو هو ماتلاب؟</h3>\n<p>ماتلاب (MATLAB) اختصار لـ <strong>Matrix Laboratory</strong> يعني مختبر المصفوفات: لغة برمجة عالية المستوى وبيئة حسابية تفاعلية للحسابات الهندسية والرياضية. يعني إيه عالية المستوى؟ يعني فوق لغات زي C و Pascal، وفيها مكتبات أدوات جاهزة اسمها <strong>Toolboxes</strong> بتوفر ليك شغل كتير. وأهم فكرة تحفظها من أول يوم: كل حاجة في ماتلاب مصفوفة، حتى الرقم الواحد بيتخزن كمصفوفة 1×1.</p>\n<div class=\"code\">Assembly  ---&gt;  High Level (C, Pascal)  ---&gt;  MATLAB (أعلى + Toolboxes)</div>\n<h3>٢. الشبابيك الأربعة بتاعة ماتلاب</h3>\n<table class=\"cs-table\"><thead><tr><th>الشباك</th><th>بيعمل شنو</th></tr></thead><tbody><tr><td><strong>Command Window</strong></td><td>بتكتب فيه الأوامر عند علامة المحث <code>&gt;&gt;</code> وبتشوف النتائج.</td></tr><tr><td><strong>Current Directory</strong></td><td>بيعرض ملفات مجلد الشغل الحالي وملفات الـ M-files.</td></tr><tr><td><strong>Workspace</strong></td><td>بيعرض كل المتغيرات الموجودة في الذاكرة وقيمها. <strong>تنبيه:</strong> دبل-كليك على أي متغير بيفتحه في <strong>Array Editor</strong> عشان تشوف عناصرو وتعدلها.</td></tr><tr><td><strong>Command History</strong></td><td>سجل كل الأوامر اللي اتنفذت قبل كدا.</td></tr></tbody></table>\n<p><strong>تنبيه:</strong> الأمر <code>diary</code> بيحفظ كل اللي بيظهر في Command Window في ملف نصي، مفيد لو عايز ترجع لجلسة قديمة.</p>\n<h3>٣. المتغيرات</h3>\n<ul><li><strong>ما في إعلان نوع:</strong> ما بتحتاج تكتب <code>int a; double b;</code> زي لغة C. بتكتب <code>x = 5;</code> وماتلاب بيفهم لوحدو.</li><li><strong>النوع الافتراضي:</strong> أي رقم بيتخزن <strong>double precision</strong> (دقة مزدوجة).</li><li><strong>العدد الواحد (Scalar):</strong> زي <code>x = 5;</code> بيتعامل كمصفوفة 1×1.</li><li><strong>قواعد الأسماء:</strong> اسم المتغير لازم يبدأ بحرف (<code>6x</code> مرفوض)، وينفع يحتوي أرقام وشرطة سفلية، وماتلاب بيفرق بين الحروف الكبيرة والصغيرة (<code>Total</code> غير <code>total</code>).</li></ul>\n<h3>٤. أوامر أساسية بتريّحك</h3>\n<ul><li><code>clc</code>: بينظف شباك الأوامر من المكتوب. <strong>تنبيه:</strong> ما بيمسح المتغيرات، دي بتفضل في الـ Workspace.</li><li><code>disp(x)</code>: بيعرض قيمة المتغير بدون ما يطبع اسمو قبليها.</li><li><code>%</code>: علامة التعليق، أي حاجة بعديها في السطر ماتلاب بيتجاهلها.</li><li><code>Ctrl+C</code>: بيوقف تنفيذ أي أمر شغال في الحال.</li></ul>\n<h3>٥. إنشاء المتجهات والمصفوفات</h3>\n<h4>أ. المتجه الصفي والعمودي</h4>\n<ul><li><strong>المتجه الصفي:</strong> عناصر بين أقواس مربعة مفصولة بمسافات أو فواصل: <code>x = [1 2 5 1]</code></li><li><strong>المتجه العمودي:</strong> بفصل العناصر بفاصلة منقوطة <code>y = [1; 2; 3]</code> أو بتقليب الصفي بعلامة المنقول <code>y = x'</code> فبتقلب الصفوف أعمدة.</li></ul>\n<h4>ب. المصفوفة ثنائية الأبعاد</h4>\n<p>العناصر في الصف الواحد بتتفصل بمسافات، والصفوف بتتفصل بفاصلة منقوطة:</p>\n<div class=\"code\">y = [1 2 3; 5 1 4; 3 2 -1]</div>\n<p><strong>تنبيه مهم:</strong> كل صف لازم يكون فيه نفس عدد العناصر. <code>x = [1 2 3; 4 5]</code> بيطلع خطأ أبعاد، لأن الصف الأول فيه 3 عناصر والتاني عنصرين.</p>\n<h4>ج. معامل النقطتين <code>:</code></h4>\n<ul><li><code>t = 1:10</code> ← متجه من 1 لحد 10 بزيادة افتراضية 1.</li><li><code>k = 2:-0.5:-1</code> ← الصيغة بداية : خطوة : نهاية، فيطلع <code>[2 1.5 1 0.5 0 -0.5 -1]</code>.</li><li><code>B = [1:4; 5:8]</code> ← مصفوفة 2×4: الصف الأول <code>[1 2 3 4]</code> والتاني <code>[5 6 7 8]</code>.</li></ul>\n<h4>د. دوال التوليد الجاهزة</h4>\n<ul><li><code>zeros(M,N)</code>: مصفوفة صفار. مثال: <code>zeros(1,3)</code> ← <code>[0 0 0]</code></li><li><code>ones(M,N)</code>: مصفوفة واحدات. مثال: <code>ones(1,3)</code> ← <code>[1 1 1]</code></li><li><code>rand(M,N)</code>: أرقام عشوائية بتوزيع منتظم على الفتحة (0,1).</li><li><code>linspace(x1,x2,N)</code>: N نقطة متساوية المسافة بين x1 و x2. مثال: <code>linspace(0, 4*pi, 100)</code>.</li></ul>\n<h3>٦. الفهرسة وتحديد العناصر</h3>\n<ul><li>الفهرسة بتبدأ من <strong>1</strong> مش من صفر زي لغة C.</li><li>لو الفهرس رقمي لازم يكون <strong>عدد صحيح موجب</strong>. ممكن كمان تستعمل فهرس منطقي: <code>A(A &gt; 5)</code> بيختار العناصر اللي الشرط فيها صحيح.</li></ul>\n<p>لو عندك المصفوفة <code>A = [3 5 3; 6 8 2; 2 7 3]</code>:</p>\n<ul><li><code>A(3,2)</code> ← العنصر في الصف 3 والعمود 2 = <code>7</code></li><li><code>A(2,:)</code> ← الصف التاني كامل = <code>[6 8 2]</code></li><li><code>A(:,2)</code> ← العمود التاني كامل</li><li><code>A(1:2,2)</code> ← عناصر الصف الأول والتاني في العمود التاني = <code>[5; 8]</code></li><li><code>A(6)</code> ← الفهرسة الخطية: العد بيكون عمود عمود (العمود الأول كامل وبعدين التاني)، فالعنصر السادس = <code>7</code></li></ul>\n<h4>أخطاء الفهرسة الشائعة</h4>\n<ul><li><code>A(0)</code> أو <code>A(-2)</code> ← <code>??? Subscript indices must either be real positive integers or logicals.</code></li><li><code>A(4,2)</code> في مصفوفة 3×3 ← <code>??? Index exceeds matrix dimensions.</code></li></ul>\n<h3>٧. تجميع المصفوفات</h3>\n<p>لو <code>x = [1 2]</code> و <code>y = [4 5]</code> و <code>z = [0 0]</code>:</p>\n<ul><li><code>A = [x y]</code> ← تجميع أفقي جنب بعض: <code>[1 2 4 5]</code> (لازم نفس عدد الصفوف).</li><li><code>B = [x ; y]</code> ← تجميع رأسي فوق بعض: مصفوفة 2×2 (لازم نفس عدد الأعمدة).</li></ul>\n<p><strong>الخطأ المتوقع:</strong> <code>C = [x y ; z]</code> ← الصف الأول طولو 4 عناصر و z فيها عنصرين بس، فيطلع:</p>\n<div class=\"code\">??? Error using ==&gt; vertcat\nCAT arguments dimensions are not consistent.</div>\n<h3>٨. العمليات على المصفوفات: الجبرية ضد العنصرية</h3>\n<h4>أ. العمليات الجبرية (Matrix Operations)</h4>\n<table class=\"cs-table\"><thead><tr><th>المعامل</th><th>الوظيفة</th><th>الشرط</th></tr></thead><tbody><tr><td><code>+</code></td><td>الجمع</td><td>أبعاد متوافقة</td></tr><tr><td><code>-</code></td><td>الطرح</td><td>أبعاد متوافقة</td></tr><tr><td><code>*</code></td><td>الضرب الجبري</td><td>عدد أعمدة الأولى = عدد صفوف الثانية، إلا لو واحد من الطرفين قيمة قياسية</td></tr><tr><td><code>/</code></td><td>القسمة الجبرية</td><td>قسمة مصفوفات خطية</td></tr><tr><td><code>^</code></td><td>الأس الجبري</td><td><strong>المصفوفة لازم تكون مربعة (N×N)</strong></td></tr><tr><td><code>'</code></td><td>المنقول المرافق (Conjugate Transpose)</td><td>قلب الصفوف أعمدة</td></tr></tbody></table>\n<p><strong>تنبيه:</strong> لو واحد من الطرفين قيمة قياسية، بتضرب كل عنصر في الطرف التاني: <code>2*[1 2] = [2 4]</code>. أما ضرب مصفوفتين غير قياسيتين فغالباً ما تبديلي: <code>A*B</code> غير <code>B*A</code> في الغالب، لأن كل عنصر في الناتج بيتجمع من صف في عمود بالترتيب.</p>\n<h4>ب. العمليات العنصرية (بالنقطة)</h4>\n<p>لو عايز العملية تتم بين كل عنصر والعنصر المقابل ليه، حط نقطة قبل المعامل: <code>.*</code> للضرب و <code>./</code> للقسمة و <code>.^</code> للأس. في الجمع والطرح والعمليات العنصرية، الأبعاد لازم تكون متوافقة: في كل بُعد، المقاسان يا متساويين يا واحد منهم 1. ماتلاب بيوسّع البُعد اللي مقاسو 1 تلقائياً. مثلاً <code>[1; 2] + [10 20]</code> بتدي <code>[11 21; 12 22]</code>. و <code>A.*B</code> هنا يساوي <code>B.*A</code> عادي.</p>\n<h4>ج. أخطاء نسيان النقطة (أشهر أخطاء المحاضرة)</h4>\n<ul><li><code>K = x^2</code> على متجه ← <code>??? Error using ==&gt; mpower Matrix must be square.</code> الصح: <code>x.^2</code></li><li><code>B = x * y</code> لمتجهين بنفس الحجم ← <code>??? Error using ==&gt; mtimes Inner matrix dimensions must agree.</code> الصح: <code>x.*y</code></li></ul>\n<h4>د. مثال محلول من المحاضرة</h4>\n<p>لو <code>A = [1 2 3; 5 1 4; 3 2 -1]</code>، بنجيب الصف الأول والتالت:</p>\n<ul><li><code>x = A(1,:)</code> ← <code>[1 2 3]</code></li><li><code>y = A(3,:)</code> ← <code>[3 2 -1]</code></li></ul>\n<p>وبعدين العمليات العنصرية:</p>\n<ul><li><code>b = x .* y</code> ← <code>[1*3, 2*2, 3*(-1)]</code> = <code>[3 4 -3]</code></li><li><code>c = x ./ y</code> ← <code>[1/3, 2/2, 3/(-1)]</code> = <code>[0.33 1 -3]</code></li><li><code>d = x .^ 2</code> ← <code>[1 4 9]</code></li></ul>\n<p><strong>ملاحظة:</strong> في نسخة السلايدات y مطبوعة <code>[3 4 -1]</code> والناتج <code>[3 8 -3]</code>، لكن ده بيتعارض مع مصفوفة A المكتوبة في نفس السلايد. حسب A كما هي مكتوبة، الصح <code>[3 2 -1]</code> والناتج <code>[3 4 -3]</code>.</p>\n<h3>٩. تطبيق: linspace مع الدوال</h3>\n<div class=\"code\">x = linspace(0, 4*pi, 100);\ny = sin(x);\ny1 = exp(-x/3);\ny2 = y .* y1;   % لازم نقطة: y*y1 بيطلع خطأ mtimes</div>\n<p>الفكرة: بنولد 100 نقطة بين 0 و 4π، وبعدين بنطبق الدوال على المتجه كله مرة واحدة، والضرب بين متجهين بنفس الطول لازم يكون عنصري.</p>\n<h3>١٠. العوامل العلائقية والمنطقية</h3>\n<ul><li>العلائقية: <code>==</code> يساوي، <code>~=</code> ما يساوي، <code>&lt;</code> أصغر، <code>&gt;</code> أكبر، <code>&lt;=</code> و <code>&gt;=</code>. النتيجة دايمًا <code>1</code> (صح) أو <code>0</code> (غلط).</li><li>المنطقية: <code>&amp;</code> يعني AND و <code>|</code> يعني OR، وبتشتغل عنصر بعنصر.</li></ul>\n<p><strong>تنبيه:</strong> المقارنة بتتكتب بعلامتين <code>==</code>. العلامة الواحدة <code>=</code> للتخزين والإسناد بس، وكتابة <code>if x = 5</code> غلط.</p>\n<h3>١١. المساعدة: help و lookfor</h3>\n<ul><li><code>help functionname</code>: بيجيب توثيق دالة تعرف اسمها، زي <code>help linspace</code>.</li><li><code>lookfor keyword</code>: بيدور بكلمة مفتاحية لما تكون ما عارف اسم الدالة بالضبط.</li></ul>",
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
    "q": "What is the output of the following code?\n`A = [1 2 3]; A(0)`",
    "options": [
      "Error",
      "`0`",
      "`1`",
      "`[]`"
    ],
    "answer": 0,
    "ar": "الفهرس لازم يكون عدد صحيح موجب، والصفر والسالب مرفوضين."
  },
  {
    "cat": "concept",
    "q": "MATLAB is considered a ________-level language.",
    "options": [
      "High",
      "Low",
      "Machine",
      "Assembly"
    ],
    "answer": 0,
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
    "q": "The command ________ clears the Command Window.",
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
    "q": "What is the output of the following code?\n`A = magic(3); A(4,2)`",
    "options": [
      "`3`",
      "Error",
      "`0`",
      "`1`"
    ],
    "answer": 1,
    "ar": "المصفوفة فيها 3 صفوف بس، فطلب الصف الرابع بيتجاوز أبعادها."
  },
  {
    "cat": "concept",
    "q": "If neither A nor B is a scalar, which dimensions must match for `A*B`?",
    "options": [
      "Rows of A and columns of B",
      "Columns of A and rows of B",
      "Rows of A and rows of B",
      "Columns of A and columns of B"
    ],
    "answer": 1,
    "ar": "ضرب مصفوفتين غير قياسيتين يحتاج طول صف A يساوي طول عمود B. لو واحد فيهم قيمة قياسية، الضرب بيضرب كل عنصر فيها: 2*[1 2] = [2 4]."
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
    "q": "The command ________ displays the value of the variable `x`.",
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
    "q": "What is the output of the following code?\n`x = [1 2]; y = [4 5]; z = [0 0]; C = [x y; z]`",
    "options": [
      "A 3 × 2 matrix",
      "Error",
      "`C = [1 2 4 5; 0 0]`",
      "A 2 × 4 matrix"
    ],
    "answer": 1,
    "ar": "الصف الأول بقى طولو 4 عناصر و z فيها عنصرين بس، والصفوف لازم تتساوى في الطول."
  },
  {
    "cat": "concept",
    "q": "The operators `.*`, `./` and `.^` perform ________ operations.",
    "options": [
      "element-by-element",
      "symbolic",
      "logical",
      "matrix"
    ],
    "answer": 0,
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
    "q": "To add a comment in MATLAB code, use ________.",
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
    "q": "What is the output of the following code?\n`x = [1 2 3]; K = x^2`",
    "options": [
      "`K = 6`",
      "`K = 14`",
      "`K = [1 4 9]`",
      "Error"
    ],
    "answer": 3,
    "ar": "الأس الجبري ^ بيشتغل على المصفوفات المربعة بس. لو قصدك تربيع كل عنصر: x.^2."
  },
  {
    "cat": "concept",
    "q": "The Command History window ________.",
    "options": [
      "stores the M-files",
      "clears the Command Window",
      "logs the commands that were executed before",
      "shows the variables currently in memory"
    ],
    "answer": 2,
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
    "q": "What is the output of the following code?\n`x = [1 2 3]; y = [4 5 6]; B = x*y`",
    "options": [
      "`B = [4 10 18]`",
      "Error",
      "`B = 32`",
      "`B = 15`"
    ],
    "answer": 1,
    "ar": "ضرب متجه 1×n في متجه 1×n ما ممكن جبريًا: أعمدة الأولى ما بتساوي صفوف التانية. الصح للعنصري: x.*y."
  },
  {
    "cat": "concept",
    "q": "In general, `A*B` is ________ `B*A` for matrices A and B.",
    "options": [
      "always equal to",
      "the transpose of",
      "not equal to",
      "the inverse of"
    ],
    "answer": 2,
    "ar": "ضرب المصفوفات بيعتمد على ترتيب الصف في العمود، فالترتيب بيفرق في النتيجة."
  },
  {
    "cat": "tf",
    "q": "A semicolon at the end of a MATLAB statement suppresses the display of the result.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. الفاصلة المنقوطة في آخر الأمر بتنفذو من غير ما تعرض الناتج على الشاشة."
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
    "q": "What is the output of the following code?\n`x = [1 2 3; 4 5]`",
    "options": [
      "`x = [1 2 3 4 5]`",
      "Error",
      "A 2 × 3 matrix",
      "A 2 × 2 matrix"
    ],
    "answer": 1,
    "ar": "الصف الأول فيه 3 عناصر والتاني عنصرين، وماتلاب بيشترط مصفوفة مستطيلة منتظمة."
  },
  {
    "cat": "concept",
    "q": "For a 3 × 3 matrix A, the linear index `A(6)` counts the elements ________.",
    "options": [
      "at random",
      "row by row",
      "diagonally",
      "column by column"
    ],
    "answer": 3,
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
    "cat": "output",
    "q": "بعد التعريف في الكود، شنو ناتج `u*v`؟",
    "options": [
      "`[8 15]`",
      "`23`",
      "`[8 10; 12 15]`",
      "`[8 12; 10 15]`"
    ],
    "answer": 2,
    "ar": "حجم u هو 2×1 وحجم v هو 1×2. الناتج 2×2: الصف الأول يساوي 2 ضرب v والتاني 3 ضرب v.",
    "code": "u = [2; 3];\nv = [4 5];"
  },
  {
    "cat": "concept",
    "q": "You need a function related to matrix inverses but do not know its name. Which command starts the search?",
    "options": [
      "`help inv`",
      "`lookfor inverse`",
      "`find(inverse)`",
      "`diary inverse`"
    ],
    "answer": 1,
    "ar": "lookfor بيبحث بالكلمة المفتاحية. help inv مناسب بعد ما تعرف اسم الدالة."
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
    "q": "A column vector is created using ________.",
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
    "q": "What is the output of the following code?\n`x = 3; if x = 5, disp('yes'), end`",
    "options": [
      "Nothing is displayed",
      "`no`",
      "`yes`",
      "Error"
    ],
    "answer": 3,
    "ar": "العلامة الواحدة = للتخزين والإسناد، والمقارنة بتتكتب بعلامتين ==."
  },
  {
    "cat": "concept",
    "q": "Relational operators such as `>` and `==` return ________.",
    "options": [
      "the larger number",
      "the numbers -1 and 1",
      "a text string",
      "logical 1 (true) or 0 (false)"
    ],
    "answer": 3,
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
    "q": "What is the output of the following command?\n`hel plot`",
    "options": [
      "Nothing is displayed",
      "Error",
      "Opens the help of `plot`",
      "`plot`"
    ],
    "answer": 1,
    "ar": "الأمر الصحيح help، والغلط الإملائي في اسم الأمر بيطلع Unrecognized function or variable."
  },
  {
    "cat": "concept",
    "q": "After running `clc`, the variables in the Workspace ________.",
    "options": [
      "are all deleted",
      "are saved to disk",
      "are converted to integers",
      "remain unchanged"
    ],
    "answer": 3,
    "ar": "clc بتنظف الشاشة بس، والمتغيرات بتفضل في الذاكرة زي ما هي."
  },
  {
    "cat": "tf",
    "q": "`help plot` draws an example graph in a new figure.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "help plot بعرض توثيق الأمر في نافذة الأوامر، ما بنفذ الرسم."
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
    "q": "What is the output of the following code?\n`v = [10 20 30]; v(1.5)`",
    "options": [
      "`15`",
      "`20`",
      "`10`",
      "Error"
    ],
    "answer": 3,
    "ar": "الفهرس لازم يكون عدد صحيح موجب، والكسور مرفوضة زي الصفر والسالب."
  },
  {
    "cat": "concept",
    "q": "`disp(x)` displays the value of `x` ________.",
    "options": [
      "and then deletes `x`",
      "without printing the name `x =`",
      "as text only",
      "with the name `x =`"
    ],
    "answer": 1,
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
    "q": "The spacing between adjacent values in `linspace(0,1,5)` is 0.25.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "خمس نقاط بين 0 و1 معناها أربع مسافات، فكل مسافة تساوي 1/4."
  },
  {
    "cat": "syntax",
    "q": "Which expression generates the row vector `[3 2 1 0]`?",
    "options": [
      "`linspace(0,3,4)`",
      "`linspace(3,0,4)`",
      "`linspace(3,0,3)`",
      "`3:1:0`"
    ],
    "answer": 1,
    "ar": "حدّد البداية 3 والنهاية 0 وعدد النقاط 4. الخطوة هنا سالبة، فالنقاط مرتبة تنازلياً."
  },
  {
    "cat": "output",
    "q": "What is the value of `(5>3) | (2>4)` in MATLAB?",
    "options": [
      "`Error`",
      "`5`",
      "`1`",
      "`0`"
    ],
    "answer": 2,
    "ar": "العلامة | هي OR المنطقية، ويكفي إن واحد من الطرفين يكون صح: 5>3 صح، فالناتج 1."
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
    "q": "The command `clear` removes all the variables from the Workspace.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. clear بتمسح المتغيرات من الذاكرة، أما clc بتنظف الشاشة بس."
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
    "q": "The operator ________ performs element-by-element exponentiation.",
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
    "q": "The logical AND operator in MATLAB is ________.",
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
    "q": "The operator ________ means 'not equal to' in MATLAB.",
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
    "q": "Which assignment updates only the second element of a row vector `v = [4 6 8]` to 10?",
    "options": [
      "`v = 10`",
      "`v(1) = 10`",
      "`v(2) = 10`",
      "`v(3) = 10`"
    ],
    "answer": 2,
    "ar": "إسناد قيمة إلى v(2) بغيّر موقع واحد فقط، فالمتجه بيبقى [4 10 8]."
  },
  {
    "cat": "concept",
    "q": "فريق محتاج ينفّذ عمليات مصفوفات باستخدام أوامر جاهزة بدل ما يكتبها من الصفر. شنو الوصف البناسب MATLAB؟",
    "options": [
      "محرر نصوص بس من غير حسابات",
      "لغة تجميع بتحتاج تعليمات المعالج",
      "برنامج عرض بيقرأ النتائج من ملفات",
      "لغة عالية المستوى فيها دوال وحزم متخصصة"
    ],
    "answer": 3,
    "ar": "في MATLAB أوامر عالية المستوى وحزم متخصصة بتوفّر عليك كتابة الحسابات من الصفر."
  },
  {
    "cat": "concept",
    "q": "نفّذت أوامر قبل شوية، وعايز ترجع لأمر بعينو وتعدّلو. وين تمشي أول؟",
    "options": [
      "Workspace",
      "Command History",
      "Current Folder",
      "Array Editor"
    ],
    "answer": 1,
    "ar": "Command History بعرض الأوامر السابقة. Workspace بعرض المتغيرات، ما سجل الأوامر."
  },
  {
    "cat": "concept",
    "q": "لقيت المتغير A في Workspace. كيف تفتح عرض جدولي عشان تراجع خاناتو؟",
    "options": [
      "اكتب اسم المجلد في Command History",
      "نفّذ `clc` في نافذة الأوامر",
      "اقفل نافذة Current Folder",
      "اضغط مرتين على A في Workspace"
    ],
    "answer": 3,
    "ar": "الضغط مرتين على المتغير بيفتح محرر المتغيرات، فبتشوف بياناتو كجدول."
  },
  {
    "cat": "debug",
    "q": "عايز تتأكد إن ملف شغلك موجود في المجلد الحالي، لكنك بتفتش عنه في Workspace. وين المكان المناسب؟",
    "options": [
      "Command History",
      "Variable Editor",
      "Current Folder",
      "Command Window output"
    ],
    "answer": 2,
    "ar": "Workspace فيها القيم المخزنة كمتغيرات، لكن Current Folder بتعرض الملفات والمجلدات."
  },
  {
    "cat": "output",
    "q": "بعد تنفيذ `x = 5; x1 = 2;`، شنو وضع المتغيرين؟",
    "options": [
      "اتخزنوا كقيمتين منفصلتين من نوع double",
      "اتخزنوا كعنصرين في نفس المتجه",
      "ما اتخزنوا لأن السطرين فيهم `;`",
      "اتخزنوا كقيمتين نصيتين"
    ],
    "answer": 0,
    "ar": "الأسماء مختلفة، وكل إسناد عمل متغير قياسي مستقل. الفاصلة المنقوطة بتكتم العرض بس."
  },
  {
    "cat": "syntax",
    "q": "عايز مصفوفة فيها الصف الأول `[1 2 3]` والصف التاني `[5 1 4]`. تختار شنو؟",
    "options": [
      "`[1 2 3; 5 1 4]`",
      "`[1 2 3 5 1 4]`",
      "`[1;2;3;5;1;4]`",
      "`[1 5;2 1;3 4]`"
    ],
    "answer": 0,
    "ar": "الفاصلة المنقوطة جوه الأقواس تفصل الصفوف؛ الفراغ يفصل العناصر جوه نفس الصف."
  },
  {
    "cat": "output",
    "q": "لو `u = [4; -1; 0]` قيم حقيقية، شنو ناتج `u'`؟",
    "options": [
      "`[4; -1; 0]`",
      "`[0 -1 4]`",
      "`[4 -1 0]`",
      "`[-4 1 0]`"
    ],
    "answer": 2,
    "ar": "المنقول بيحوّل العمود إلى صف بنفس الترتيب. القيم الحقيقية ما بتتغير إشارتها."
  },
  {
    "cat": "output",
    "q": "شنو بيطلع من `2:-0.5:0.7`؟",
    "options": [
      "`[2 1.5 1 0.7]`",
      "`[2 1.5 1]`",
      "`[2 1.5 1 0.5]`",
      "`[2 1.3]`"
    ],
    "answer": 1,
    "ar": "الخطوة ثابتة ناقص نص. بعد 1 القيمة الجاية 0.5، ودي بتتجاوز حد 0.7، فبتتوقف عند 1."
  },
  {
    "cat": "output",
    "q": "شنو ناتج `[1:3; 4:6]`؟",
    "options": [
      "`[1 2 3 4 5 6]`",
      "`[1 4; 2 5; 3 6]`",
      "`[1 2 3; 4 5 6]`",
      "`[1 3; 4 6]`"
    ],
    "answer": 2,
    "ar": "النقطتين بتولد كل متجه كامل. الفاصلة المنقوطة بتخلي المتجه التاني صف تحت الأول."
  },
  {
    "cat": "syntax",
    "q": "محتاج عمود طويل فيه أربعة آحاد، ما صف. تكتب شنو؟",
    "options": [
      "`ones(1,4)`",
      "`ones(4,1)`",
      "`ones(4,4)`",
      "`zeros(4,1)`"
    ],
    "answer": 1,
    "ar": "4 عدد الصفوف و1 عدد الأعمدة؛ ones بتملأ العمود بالآحاد."
  },
  {
    "cat": "concept",
    "q": "شنو المضمون في كل تشغيل للأمر `rand(2,3)`؟",
    "options": [
      "مصفوفة 2×3 وقيمها بين صفر وواحد",
      "مصفوفة 3×2 وقيمها أعداد صحيحة",
      "نفس المصفوفة بالضبط مهما كانت حالة المولّد",
      "مجموع كل صف لازم يكون 1"
    ],
    "answer": 0,
    "ar": "rand بتولد أرقام عشوائية موزعة بانتظام بين 0 و1. الأبعاد ثابتة لكن القيم ما مضمونة تتكرر."
  },
  {
    "cat": "output",
    "q": "لو `A = [3 5 3;6 8 2;2 7 3]`، شنو ناتج `A(:,end)`؟",
    "options": [
      "`[2 7 3]`",
      "`[2;8;7]`",
      "`[3 5 3]`",
      "`[3;2;3]`"
    ],
    "answer": 3,
    "ar": "النقطتين في مكان الصف بتاخد كل الصفوف؛ end في مكان العمود معناها العمود الأخير."
  },
  {
    "cat": "output",
    "q": "لو `A = [3 5 3;6 8 2;2 7 3]`، شنو ناتج `A(A>6)` بالترتيب؟",
    "options": [
      "`[8;7]`",
      "`[7;8]`",
      "`[6;8;7]`",
      "`[5;8;7]`"
    ],
    "answer": 0,
    "ar": "الشرط أكبر من 6 ما بشمل 6. الفهرسة المنطقية بتمشي عمود عمود وتاخد 8 ثم 7."
  },
  {
    "cat": "debug",
    "q": "المطلوب تجيب عناصر الصف التاني من العمود التالت للأول. كتبت `A(2,1:3)` فطلع الترتيب معكوس. شنو التصحيح؟",
    "options": [
      "`A(3:-1:1,2)`",
      "`A(2,3:-1:1)`",
      "`A(2,3:1)`",
      "`A(2,1:-1:3)`"
    ],
    "answer": 1,
    "ar": "ثبّت فهرس الصف عند 2، ومرّ على الأعمدة 3 ثم 2 ثم 1 بخطوة ناقص واحد."
  },
  {
    "cat": "debug",
    "q": "لو `x=[1 2]; y=[4 5]; z=[9 8];`، عايز تحط z تحت `[x y]` وتكمّل الصف التاني بأصفار. أي كتابة شغالة؟",
    "options": [
      "`[x y; z 0 0]`",
      "`[x y; z 0]`",
      "`[x y; z]`",
      "`[x y; z 0 0 0]`"
    ],
    "answer": 0,
    "ar": "الصف الفوق فيه 4 عناصر. إضافة صفرين بعد z بتخلي طول الصف التحت 4 برضو."
  },
  {
    "cat": "debug",
    "q": "عندك `u=[1;2]` و `v=[3;4;5]`. أي طريقة بتجمعهم في عمود واحد من 5 عناصر؟",
    "options": [
      "`[u;v]`",
      "`[u v]`",
      "`[u.';v.']`",
      "`u+v`"
    ],
    "answer": 0,
    "ar": "التجميع الرأسي يحتاج نفس عدد الأعمدة، وهنا الاتنين عمود واحد. الأفقي بيحتاج نفس عدد الصفوف."
  },
  {
    "cat": "output",
    "q": "شنو ناتج `3 * [1 -2; 0 5]`؟",
    "options": [
      "`[4 1;3 8]`",
      "`[3 -6;0 15]`",
      "`[1 -6;0 5]`",
      "خطأ في الأبعاد"
    ],
    "answer": 1,
    "ar": "3 قيمة قياسية، فبتضرب كل عنصر من المصفوفة وما محتاجين شرط أبعاد الضرب بين مصفوفتين غير قياسيتين."
  },
  {
    "cat": "output",
    "q": "لو `A=[2 1;0 3]` و `B=[1;4]`، شنو ناتج `A*B`؟",
    "options": [
      "`[2;12]`",
      "`[4;7]`",
      "`[6 12]`",
      "`[6;12]`"
    ],
    "answer": 3,
    "ar": "صف A الأول في B بيدي 2×1+1×4=6، والتاني بيدي 0×1+3×4=12. الناتج عمود."
  },
  {
    "cat": "output",
    "q": "لو `A=[2 1;0 3]` و `B=[1 4;2 1]`، شنو ناتج `A-B`؟",
    "options": [
      "`[1 -3;-2 2]`",
      "`[3 5;2 4]`",
      "`[-1 3;2 -2]`",
      "`[1 -2;-3 2]`"
    ],
    "answer": 0,
    "ar": "الطرح عنصر مقابل عنصر. مثلاً في الصف الأول العمود التاني عندنا 1 ناقص 4 = −3."
  },
  {
    "cat": "output",
    "q": "شنو ناتج `[12 10 8] ./ [3 5 2]`؟",
    "options": [
      "`[36 50 16]`",
      "`[9 5 6]`",
      "`[0.25 0.5 0.25]`",
      "`[4 2 4]`"
    ],
    "answer": 3,
    "ar": "القسمة بالنقطة: 12÷3، بعدين 10÷5، بعدين 8÷2."
  },
  {
    "cat": "output",
    "q": "شنو ناتج `[1; 3] + [4 6]` مع التوسيع التلقائي؟",
    "options": [
      "`[5;9]`",
      "`[5 7;7 9]`",
      "`[5 9]`",
      "الأبعاد ما متوافقة"
    ],
    "answer": 1,
    "ar": "عمود 2×1 مع صف 1×2 بيتمددوا لجدول 2×2: أضف الصف [4 6] لكل عنصر في العمود."
  },
  {
    "cat": "debug",
    "q": "`u=[1 2 3]; v=[4 5 6];`، والمطلوب متجه جداءات بطول 3. أي إصلاح يدي النتيجة المطلوبة؟",
    "options": [
      "`u * v'`",
      "`u' * v`",
      "`u .* v`",
      "`u .^ v`"
    ],
    "answer": 2,
    "ar": "u.*v بيحسب [4 10 18]. ‏u*v' بيدي عدد واحد، وu'*v مصفوفة 3×3."
  },
  {
    "cat": "output",
    "q": "لو `A = [1 2 3;5 1 4;3 2 -1]`، شنو ناتج `A(1,:) .* A(3,:)`؟",
    "options": [
      "`[3 8 -3]`",
      "`[4 4 2]`",
      "`[3 2 -1]`",
      "`[3 4 -3]`"
    ],
    "answer": 3,
    "ar": "اقرأ الصف التالت من A نفسها: [3 2 -1]. اضربو عنصر بعنصر في [1 2 3]."
  },
  {
    "cat": "concept",
    "q": "شغّلت الكود ده. شنو أول قيمة في `decay` مقارنة بآخر قيمة؟",
    "options": [
      "الأولى أصغر من الأخيرة",
      "القيمتين متساويتين",
      "الأولى أكبر من الأخيرة",
      "القيمة الأخيرة سالبة"
    ],
    "answer": 2,
    "ar": "البداية عند x=0 فتكون القيمة 1. عند x=4π يكون الأس سالب والقيمة أصغر من 1 لكنها موجبة.",
    "code": "x=linspace(0,4*pi,100);\ndecay = exp(-x/3);"
  },
  {
    "cat": "output",
    "q": "أول عينة زمن عند `x = 0`. بعد تشغيل الكود، شنو قيمة أول عنصر في `y`؟",
    "options": [
      "`1`",
      "`-1`",
      "`0`",
      "`exp(-1/3)`"
    ],
    "answer": 2,
    "ar": "عند x=0، الجيب صفر وexp(0)=1، فحاصل الضرب صفر.",
    "code": "s = sin(x);\ndecay = exp(-x/3);\ny = s .* decay;"
  },
  {
    "cat": "output",
    "q": "شنو ناتج `[1 3 3 5] == 3`؟",
    "options": [
      "`[1 0 0 1]`",
      "`[0 0 1 1]`",
      "`[3 3 3 3]`",
      "`[0 1 1 0]`"
    ],
    "answer": 3,
    "ar": "== بيقارن كل عنصر مع 3. الموضعين التاني والتالت بس متساويين مع 3."
  },
  {
    "cat": "syntax",
    "q": "محتاج تختار العينات المساوية لـ0 أو الأكبر من 10. أي شرط يشتغل عنصر بعنصر على x؟",
    "options": [
      "`(x==0) & (x>10)`",
      "`(x~=0) | (x>10)`",
      "`(x==0) | (x>10)`",
      "`(x<0) & (x>10)`"
    ],
    "answer": 2,
    "ar": "علامة OR تكفي لو واحد من الشرطين تحقق. AND هنا ما بتنفع لأن القيمة ما ممكن تكون صفر وأكبر من 10 في نفس الوقت."
  },
  {
    "cat": "output",
    "q": "لو `x=[-2 0 1 4]`، شنو ناتج `(x>=0) & (x<4)`؟",
    "options": [
      "`[0 0 1 1]`",
      "`[0 1 1 0]`",
      "`[1 1 1 1]`",
      "`[1 0 0 1]`"
    ],
    "answer": 1,
    "ar": "لازم الشرطين يتحققوا: الصفر مقبول بـ >= لكن الأربعة مستبعدة بـ <."
  },
  {
    "cat": "debug",
    "q": "كتبت `x=3` وأنت قاصد تفحص هل x يساوي 3. شنو التصحيح؟",
    "options": [
      "`x~=3`",
      "`x==3`",
      "`x<=3`",
      "`x>=3`"
    ],
    "answer": 1,
    "ar": "= بتسند قيمة. == بتختبر المساواة بالضبط وترجع true أو false."
  },
  {
    "cat": "syntax",
    "q": "بتعرف اسم الدالة `linspace`، وعايز تشوف ترتيب مدخلاتها من نافذة الأوامر. تكتب شنو؟",
    "options": [
      "`lookfor spacing`",
      "`diary linspace`",
      "`help linspace`",
      "`linspace` بدون أي مدخلات"
    ],
    "answer": 2,
    "ar": "بما إنك عارف الاسم، help linspace بيفتح توثيق الدالة نفسها ويوضح ترتيب المدخلات."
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

