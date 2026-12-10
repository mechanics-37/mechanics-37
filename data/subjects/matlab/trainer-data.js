/* MATLAB command trainer data — 77 command entries + 69 output questions, lectures 1-4.
   Consumed by js/renderers/trainer.js (custom tool at #/matlab/trainer). */
(function(){
"use strict";
window.M37_TRAINER_DATA = {
commands: [
 {
  "m": 1,
  "cmd": "*",
  "kind": "operator",
  "ex": "A * B",
  "ar": "معامل الضرب الجبري للمصفوفات (الأبعاد الداخلية لازم تتوافق)"
 },
 {
  "m": 1,
  "cmd": ".* ./ .^",
  "kind": "operator",
  "ex": "A .* B",
  "acc": [
   ".*",
   "./",
   ".^"
  ],
  "ar": "معاملات العمليات العنصرية: كل عنصر مع العنصر المقابلو، والأبعاد لازم تتطابق"
 },
 {
  "m": 1,
  "cmd": "zeros / ones",
  "ex": "zeros(2,3)",
  "ar": "توليد مصفوفة أصفار أو آحاد بالأبعاد المطلوبة"
 },
 {
  "m": 1,
  "cmd": "rand",
  "ex": "rand(2,3)",
  "ar": "توليد مصفوفة أرقام عشوائية بين 0 و 1"
 },
 {
  "m": 1,
  "cmd": "linspace",
  "ex": "linspace(0,1,5)",
  "ar": "متجه من نقاط متساوية المسافات بين قيمتين بعدد محدد"
 },
 {
  "m": 1,
  "cmd": ":",
  "kind": "operator",
  "ex": "2:-0.5:-1",
  "ar": "معامل النقطتين: توليد متسلسلة بداية:خطوة:نهاية"
 },
 {
  "m": 1,
  "cmd": ";",
  "kind": "symbol",
  "ex": "[1 2; 3 4]",
  "ar": "الفاصلة المنقوطة تفصل الصفوف داخل المصفوفة، وفي نهاية الأمر بتكتم الإخراج"
 },
 {
  "m": 1,
  "cmd": "'",
  "kind": "operator",
  "ex": "x'",
  "ar": "معامل المنقول: بيقلب الصفوف لأعمدة (للأعداد المركبة بيعمل المنقول المرافق)"
 },
 {
  "m": 1,
  "cmd": "A(k)",
  "kind": "syntax",
  "ex": "A(3)",
  "acc": [
   "A(k)",
   "a"
  ],
  "ar": "صيغة الفهرسة الخطية: الوصول للعناصر بترتيبها عموداً عموداً"
 },
 {
  "m": 1,
  "cmd": "diary",
  "ex": "diary file.txt",
  "ar": "حفظ سجل أوامر الجلسة كلها في ملف نصي"
 },
 {
  "m": 1,
  "cmd": "help",
  "ex": "help plot",
  "ar": "عرض توثيق دالة تعرف اسمها"
 },
 {
  "m": 1,
  "cmd": "lookfor",
  "ex": "lookfor inverse",
  "ar": "البحث عن دوال بكلمة مفتاحية لما ما تعرف الاسم"
 },
 {
  "m": 1,
  "cmd": "clc",
  "ex": "clc",
  "ar": "تنضيف نافذة الأوامر (ما بيمسح المتغيرات ولا الشغل)"
 },
 {
  "m": 1,
  "cmd": "Ctrl+C",
  "kind": "shortcut",
  "ex": "Ctrl + C",
  "acc": [
   "ctrl+c",
   "ctrlc"
  ],
  "ar": "اختصار إيقاف أمر شغال أو حلقة لا نهائية في نافذة الأوامر"
 },
 {
  "m": 2,
  "cmd": "format",
  "ex": "format short g",
  "ar": "بتغير صيغة عرض الأرقام في نافذة الأوامر (ما بتغير القيمة المخزنة)"
 },
 {
  "m": 2,
  "cmd": "fix",
  "ex": "fix(3.7) → 3",
  "ar": "تقريب تجاه الصفر (بيقص الجزء العشري)"
 },
 {
  "m": 2,
  "cmd": "floor",
  "ex": "floor(3.7) → 3",
  "ar": "تقريب لأقرب عدد صحيح أصغر أو يساوي"
 },
 {
  "m": 2,
  "cmd": "ceil / round",
  "ex": "ceil(2.1) → 3",
  "ar": "الأولى بتقرب لفوق دايماً، والتانية لأقرب عدد صحيح"
 },
 {
  "m": 2,
  "cmd": "rem",
  "ex": "rem(25,4) → 1",
  "ar": "باقي قسمة x على y"
 },
 {
  "m": 2,
  "cmd": "sign",
  "ex": "sign(-7) → -1",
  "ar": "إشارة الرقم: 1 أو -1 أو 0"
 },
 {
  "m": 2,
  "cmd": "log / log10 / exp",
  "ex": "log(10)",
  "ar": "الأولى لوغاريتم طبيعي، التانية لوغاريتم أساس 10، والتالتة الدالة الأسية e^x"
 },
 {
  "m": 2,
  "cmd": "sin cos",
  "ex": "sin(pi/2) → 1",
  "acc": [
   "sin",
   "cos",
   "sin cos"
  ],
  "ar": "الدوال المثلثية بتشتغل بالراديان افتراضياً"
 },
 {
  "m": 2,
  "cmd": "atan2",
  "ex": "atan2(4,3)",
  "ar": "الظل العكسي بيراعي الربع الصحيح، بالراديان"
 },
 {
  "m": 2,
  "cmd": "abs",
  "ex": "abs(3+4i) → 5",
  "ar": "القيمة المطلقة أو مقدار العدد المركب"
 },
 {
  "m": 2,
  "cmd": "angle",
  "ex": "angle(3+4i)",
  "ar": "زاوية العدد المركب بالراديان"
 },
 {
  "m": 2,
  "cmd": "conj",
  "ex": "conj(3+4i)",
  "ar": "المرافق المركب: بيقلب إشارة الجزء التخيلي"
 },
 {
  "m": 2,
  "cmd": "real / imag",
  "ex": "imag(3+4i) → 4",
  "ar": "استخراج الجزء الحقيقي أو التخيلي من عدد مركب"
 },
 {
  "m": 2,
  "cmd": "eps",
  "kind": "variable",
  "ex": "eps",
  "ar": "دقة الفاصلة الطافية: أصغر فرق بين 1 والعدد اللي بعدو (≈2.22e-16)"
 },
 {
  "m": 2,
  "cmd": "NaN / inf",
  "kind": "value",
  "ex": "0/0",
  "ar": "قيمتان جاهزتان: الأولى بتطلع من عملية غير معرفة زي قسمة صفر على صفر، والتانية مالانهاية زي القسمة على صفر"
 },
 {
  "m": 2,
  "cmd": "clock",
  "ex": "clock",
  "ar": "متجه فيه التاريخ والوقت الحالي [سنة شهر يوم ساعة دقيقة ثانية]"
 },
 {
  "m": 2,
  "cmd": "length",
  "ex": "length([5 9 2]) → 3",
  "ar": "أكبر بُعد في المصفوفة (عدد العناصر في متجه)"
 },
 {
  "m": 2,
  "cmd": "size",
  "ex": "size(A) → [2 3]",
  "ar": "أبعاد المصفوفة [صفوف أعمدة]"
 },
 {
  "m": 2,
  "cmd": "reshape",
  "ex": "reshape(A,3,2)",
  "ar": "إعادة تشكيل المصفوفة عموداً عموداً لأبعاد جديدة"
 },
 {
  "m": 2,
  "cmd": "mean / median / std",
  "ex": "mean([3 7 2])",
  "ar": "المتوسط، الوسيط، والانحراف المعياري للمتجه"
 },
 {
  "m": 2,
  "cmd": "max",
  "ex": "[v,i]=max(A)",
  "ar": "أكبر قيمة، ومع مخرجين بيرجع القيمة وموقعها"
 },
 {
  "m": 2,
  "cmd": "sort",
  "ex": "sort([3 1 2])",
  "ar": "ترتيب العناصر تصاعدياً"
 },
 {
  "m": 2,
  "cmd": "det",
  "ex": "det(A)",
  "ar": "محدد المصفوفة المربعة"
 },
 {
  "m": 2,
  "cmd": "dot / cross",
  "ex": "dot(a,b)",
  "ar": "الأول ضرب قياسي (ناتج رقم)، والتاني ضرب اتجاهي لمتجهين (ناتج متجه 3D)"
 },
 {
  "m": 2,
  "cmd": "poly",
  "ex": "poly([1 2])",
  "ar": "إيجاد معاملات كثيرة الحدود من جذورها (العملية العكسية لإيجاد الجذور)"
 },
 {
  "m": 2,
  "cmd": "polyval",
  "ex": "polyval(p,2)",
  "ar": "حساب قيمة كثير حدود عند نقطة معينة"
 },
 {
  "m": 2,
  "cmd": "roots",
  "ex": "roots([1 -3 2])",
  "ar": "إيجاد جذور كثير الحدود من معاملاتو"
 },
 {
  "m": 2,
  "cmd": "conv",
  "ex": "conv(p,q)",
  "ar": "ضرب كثيرتي حدود (التلافف بين المعاملات)"
 },
 {
  "m": 2,
  "cmd": "deconv",
  "ex": "deconv(p,q)",
  "ar": "قسمة كثيرتي حدود، وترجع ناتج القسمة والباقي"
 },
 {
  "m": 2,
  "cmd": "diag",
  "ex": "diag([1 2 3])",
  "ar": "بيطلع العناصر القطرية من مصفوفة، أو بيبني مصفوفة قطرية من متجه"
 },
 {
  "m": 2,
  "cmd": "sum / min",
  "ex": "sum([1 2 3]) → 6",
  "ar": "الأولى مجموع العناصر، والتانية أصغر عنصر"
 },
 {
  "m": 2,
  "cmd": "sqrt",
  "ex": "sqrt(25) → 5",
  "ar": "الجذر التربيعي"
 },
 {
  "m": 3,
  "cmd": "triu / tril",
  "ex": "triu(A)",
  "ar": "بتاخد الجزء العلوي أو السفلي من المصفوفة وتصفّر الباقي"
 },
 {
  "m": 3,
  "cmd": "fliplr / flipud",
  "ex": "flipud(A)",
  "ar": "قلب المصفوفة أفقي (يمين-شمال) أو رأسي (فوق-تحت)"
 },
 {
  "m": 3,
  "cmd": "inv",
  "ex": "inv(A)*B",
  "ar": "المعكوس المصفوفي: بيحل AX=B لكن أبطأ وأقل دقة من القسمة اليسارية"
 },
 {
  "m": 3,
  "cmd": "find",
  "ex": "find(A>5)",
  "ar": "بيرجع الفهارس الخطية للعناصر اللي بتحقق الشرط (العد عمود بعمود)"
 },
 {
  "m": 3,
  "cmd": "A \\ B",
  "kind": "operator",
  "ex": "x = A\\B",
  "acc": [
   "A\\B"
  ],
  "ar": "معامل القسمة اليسارية: الطريقة المعتمدة لحل أنظمة المعادلات الخطية (أسرع وأدق من المعكوس)"
 },
 {
  "m": 3,
  "cmd": "plot",
  "ex": "plot(x,y,'r--o')",
  "ar": "رسم منحنى ثنائي الأبعاد؛ النمط بيحدد اللون وشكل الخط ورمز النقاط"
 },
 {
  "m": 3,
  "cmd": "grid on",
  "ex": "grid on",
  "ar": "بتظهر خطوط الشبكة في نافذة الرسم"
 },
 {
  "m": 3,
  "cmd": "xlabel / ylabel / title",
  "ex": "xlabel('Time')",
  "ar": "عناوين المحاور وعنوان الرسم"
 },
 {
  "m": 3,
  "cmd": "axis",
  "ex": "axis([0 10 -1 1])",
  "ar": "تحديد حدود المحاور يدوياً، وفيها صيغة بتساوي المقاييس"
 },
 {
  "m": 3,
  "cmd": "hold on / off",
  "ex": "hold on",
  "acc": [
   "hold on",
   "hold off",
   "hold"
  ],
  "ar": "تثبيت الرسم الحالي عشان الأوامر الجاية ترسم فوقه، وإلغاء التثبيت"
 },
 {
  "m": 3,
  "cmd": "legend",
  "ex": "legend('y1','y2')",
  "ar": "مربع توضيحي بيسمي المنحنيات في الرسم"
 },
 {
  "m": 3,
  "cmd": "stairs / stem",
  "ex": "stem(n,x)",
  "ar": "الأولى رسم درجي، والتانية نقاط منفصلة بسيقان رأسية"
 },
 {
  "m": 3,
  "cmd": "pie",
  "ex": "pie([30 50 20])",
  "ar": "رسم دائري (فطيرة) للنسب"
 },
 {
  "m": 3,
  "cmd": "scatter / area",
  "ex": "scatter(x,y)",
  "ar": "الأولى نقاط مبعثرة، والتانية مساحة معبأة تحت المنحنى"
 },
 {
  "m": 3,
  "cmd": "semilogx / semilogy / loglog",
  "ex": "loglog(x,y)",
  "ar": "محاور لوغاريتمية: المحور الأفقي بس، أو الرأسي بس، أو الاثنين مع بعض"
 },
 {
  "m": 3,
  "cmd": "fplot",
  "ex": "fplot('sin(x)',[0 pi])",
  "ar": "رسم دالة مباشرة من نصها على مجال محدد بدون متجهات"
 },
 {
  "m": 3,
  "cmd": "quiver",
  "ex": "quiver(x,y,u,v)",
  "ar": "رسم المجالات المتجهة بأسهم اتجاهية"
 },
 {
  "m": 3,
  "cmd": "comet",
  "ex": "comet(x,y)",
  "ar": "رسم متحرك لمسار نقطة على المنحنى"
 },
 {
  "m": 3,
  "cmd": "compass / rose",
  "ex": "compass(3+4i)",
  "ar": "الأولى بترسم الأعداد المركبة كأسهم من الأصل، والتانية مدرج تكراري للزوايا"
 },
 {
  "m": 3,
  "cmd": "cla / close",
  "ex": "close all",
  "ar": "الأولى بتمسح محتوى الشكل الحالي، والتانية بتقفل نافذة الرسم"
 },
 {
  "m": 4,
  "cmd": "edit",
  "ex": "edit cone",
  "ar": "بيفتح المحرر لإنشاء أو تعديل ملف M"
 },
 {
  "m": 4,
  "cmd": "type",
  "ex": "type cone",
  "ar": "بيطبع محتوى ملف M في نافذة الأوامر للقراءة بس، بيحميك من التعديل بالغلط"
 },
 {
  "m": 4,
  "cmd": "function",
  "ex": "function y=f(x)",
  "ar": "تعريف دالة في ملف M مستقل بمدخلات ومخرجات"
 },
 {
  "m": 4,
  "cmd": "input",
  "ex": "x = input('ادخل القيمة: ')",
  "ar": "بيسأل المستخدم عن قيمة أثناء تشغيل البرنامج وبيخزنها في متغير"
 },
 {
  "m": 4,
  "cmd": "disp",
  "ex": "disp(x)",
  "ar": "عرض قيمة أو نص بدون اسم المتغير وبدون ans"
 },
 {
  "m": 4,
  "cmd": "%",
  "kind": "symbol",
  "ex": "% comment",
  "ar": "رمز التعليق: أي سطر بيبدأ بيه ماتلاب بيتجاهلو، بنستخدمه لتوثيق الكود"
 },
 {
  "m": 4,
  "cmd": "F5 / Run",
  "kind": "shortcut",
  "ex": "F5",
  "ar": "اختصار تشغيل ملف M من المحرر (أو كتابة اسم الملف في نافذة الأوامر)"
 },
 {
  "m": 4,
  "cmd": "tic / toc",
  "ex": "tic, toc",
  "ar": "مؤقت: الأولى بتبدأ، والتانية بترجع الزمن المنقضي"
 },
 {
  "m": 4,
  "cmd": "[a,b] = f(...)",
  "kind": "syntax",
  "ex": "[a,f] = calc(x)",
  "acc": [
   "[a,b]=f(...)",
   "[a,b]=f"
  ],
  "ar": "صيغة استقبال مخارج متعددة من دالة: متغيرات بعدد المخارج وبنفس الترتيب"
 },
 {
  "m": 4,
  "cmd": "global",
  "ex": "global h",
  "ar": "متغير عام بتشوفو الدوال ومساحة العمل مع بعض (استخدمو بحذر)"
 },
 {
  "m": 4,
  "cmd": "cosd / sind",
  "ex": "cosd(180) → -1",
  "ar": "الدوال المثلثية بالدرجات بدل الراديان"
 }
],
outputs: [
 {
  "m": 1,
  "q": "What is the output of `t = 1:10`?",
  "opts": [
   {
    "t": "A row vector of the integers from 1 to 10",
    "mono": false
   },
   {
    "t": "A 10 × 10 matrix",
    "mono": false
   },
   {
    "t": "The scalar 10",
    "mono": false
   },
   {
    "t": "A column vector from 10 down to 1",
    "mono": false
   }
  ],
  "a": 0,
  "ar": "معامل النقطتين بزيادة افتراضية 1: من 1 لحد 10 في متجه صفي."
 },
 {
  "m": 1,
  "q": "What vector does `k = 2:-0.5:-1` produce?",
  "opts": [
   {
    "t": "[2 1 0 -1]",
    "mono": true
   },
   {
    "t": "[2 1.5 1 0.5 0 -0.5 -1]",
    "mono": true
   },
   {
    "t": "[-1 -0.5 0 0.5 1 1.5 2]",
    "mono": true
   },
   {
    "t": "[2 1.5 1]",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "الصيغة بداية:خطوة:نهاية — بنبدأ من 2 وننقص 0.5 كل مرة لحد ما نوصل -1."
 },
 {
  "m": 1,
  "q": "What are the dimensions of B after `B = [1:4; 5:8]`?",
  "opts": [
   {
    "t": "4 × 2",
    "mono": false
   },
   {
    "t": "2 × 4",
    "mono": false
   },
   {
    "t": "1 × 8",
    "mono": false
   },
   {
    "t": "8 × 1",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "الصف الأول [1 2 3 4] والصف التاني [5 6 7 8]: صفين في 4 أعمدة."
 },
 {
  "m": 1,
  "q": "What is the output of `ones(1,3)`?",
  "opts": [
   {
    "t": "[0 0 0]",
    "mono": true
   },
   {
    "t": "[1; 1; 1]",
    "mono": true
   },
   {
    "t": "A 3 × 3 matrix of ones",
    "mono": false
   },
   {
    "t": "[1 1 1]",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "ones(1,3) صف واحد في 3 أعمدة كلها واحدات."
 },
 {
  "m": 1,
  "q": "For a matrix A, what does `A(2,:)` return?",
  "opts": [
   {
    "t": "All elements in column 2",
    "mono": false
   },
   {
    "t": "All elements in row 2",
    "mono": false
   },
   {
    "t": "Only the element A(2,2)",
    "mono": false
   },
   {
    "t": "The whole matrix except row 2",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "النقطتين في موضع العمود معناها كل الأعمدة، فبتجيب الصف التاني كامل."
 },
 {
  "m": 1,
  "q": "For a 3 × 3 matrix A, what does `A(1:2,2)` return?",
  "opts": [
   {
    "t": "Rows 1 and 2 of column 2",
    "mono": false
   },
   {
    "t": "Row 2 of columns 1 and 2",
    "mono": false
   },
   {
    "t": "The first two rows entirely",
    "mono": false
   },
   {
    "t": "The scalar A(1,2)",
    "mono": false
   }
  ],
  "a": 0,
  "ar": "النطاق 1:2 بيحدد الصف الأول والتاني، والـ 2 بتحدد العمود التاني، فبيطلع عمود فيه عنصرين."
 },
 {
  "m": 1,
  "q": "Given `x = [1 2 3]` and `y = [3 2 -1]`, what is `x .* y`?",
  "opts": [
   {
    "t": "[3 4 -3]",
    "mono": true
   },
   {
    "t": "[3 2 -3]",
    "mono": true
   },
   {
    "t": "[4 4 2]",
    "mono": true
   },
   {
    "t": "An error",
    "mono": false
   }
  ],
  "a": 0,
  "ar": "ضرب عنصري: 1×3=3 و 2×2=4 و 3×(-1)=-3."
 },
 {
  "m": 1,
  "q": "Given `x = [1 2 3]` and `y = [3 2 -1]`, what is `x ./ y`?",
  "opts": [
   {
    "t": "[0.3333 1 -3]",
    "mono": true
   },
   {
    "t": "[3 1 -0.3333]",
    "mono": true
   },
   {
    "t": "[0.3333 0.5 -3]",
    "mono": true
   },
   {
    "t": "[1 1 1]",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "قسمة عنصرية: 1/3 و 2/2=1 و 3/(-1)=-3."
 },
 {
  "m": 1,
  "q": "Given `x = [1 2 3]`, what is `x .^ 2`?",
  "opts": [
   {
    "t": "[2 4 6]",
    "mono": true
   },
   {
    "t": "14",
    "mono": true
   },
   {
    "t": "[1 4 9]",
    "mono": true
   },
   {
    "t": "[1 2 3]",
    "mono": true
   }
  ],
  "a": 2,
  "ar": "كل عنصر بيتربع لوحدو: 1 و 4 و 9."
 },
 {
  "m": 1,
  "q": "Given `x = [1 2]` and `y = [4 5]`, what is `[x y]`?",
  "opts": [
   {
    "t": "[1 2; 4 5]",
    "mono": true
   },
   {
    "t": "[1 2 4 5]",
    "mono": true
   },
   {
    "t": "[5 7]",
    "mono": true
   },
   {
    "t": "An error",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "تجميع أفقي: المتجهين بيتلصقوا جنب بعض في صف واحد أطول."
 },
 {
  "m": 1,
  "q": "Given `x = [1 2]` and `y = [4 5]`, what is `[x; y]`?",
  "opts": [
   {
    "t": "[1 2 4 5]",
    "mono": true
   },
   {
    "t": "A 2 × 2 matrix with rows [1 2] and [4 5]",
    "mono": false
   },
   {
    "t": "[1; 2; 4; 5]",
    "mono": true
   },
   {
    "t": "[4 6]",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "الفاصلة المنقوطة بتحط y صف تاني تحت x، فبتطلع مصفوفة 2 في 2."
 },
 {
  "m": 1,
  "q": "What is the value of `(5>3) | (2>4)` in MATLAB?",
  "opts": [
   {
    "t": "Error",
    "mono": true
   },
   {
    "t": "5",
    "mono": true
   },
   {
    "t": "1",
    "mono": true
   },
   {
    "t": "0",
    "mono": true
   }
  ],
  "a": 2,
  "ar": "العلامة | هي OR المنطقية، ويكفي إن واحد من الطرفين يكون صح: 5>3 صح، فالناتج 1."
 },
 {
  "m": 1,
  "q": "What is the value of `(5>3) & (2>4)`?",
  "opts": [
   {
    "t": "1",
    "mono": true
   },
   {
    "t": "0",
    "mono": true
   },
   {
    "t": "2",
    "mono": true
   },
   {
    "t": "An error",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "الأول صح (1) والتاني غلط (0)، و AND بيطلع 1 بس لو الاتنين صح."
 },
 {
  "m": 1,
  "q": "What is the value of `5 ~= 3`?",
  "opts": [
   {
    "t": "0",
    "mono": true
   },
   {
    "t": "1",
    "mono": true
   },
   {
    "t": "5",
    "mono": true
   },
   {
    "t": "An error",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "خمسة فعلاً ما بتساوي تلاتة، فالناتج 1."
 },
 {
  "m": 1,
  "q": "Given A = [3 5 3; 6 8 2; 2 7 3], what is `A(6)`?",
  "opts": [
   {
    "t": "2",
    "mono": true
   },
   {
    "t": "7",
    "mono": true
   },
   {
    "t": "8",
    "mono": true
   },
   {
    "t": "6",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "الفهرسة الخطية بتعد عمود عمود: العمود الأول 3,6,2 (مواقع 1-3)، العمود التاني 5,8,7 (مواقع 4-6)، فالموقع 6 هو 7."
 },
 {
  "m": 2,
  "q": "With format short active, what does MATLAB display for 351/7?",
  "opts": [
   {
    "t": "50.14285714285715",
    "mono": false
   },
   {
    "t": "50.1429",
    "mono": false
   },
   {
    "t": "5.0143e+01",
    "mono": false
   },
   {
    "t": "50.143",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "format short بتعرض فاصلة ثابتة بـ 4 خانات عشرية: 50.1429."
 },
 {
  "m": 2,
  "q": "What is the result of round(20/6)?",
  "opts": [
   {
    "t": "2",
    "mono": false
   },
   {
    "t": "3",
    "mono": false
   },
   {
    "t": "3.3333",
    "mono": false
   },
   {
    "t": "4",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "20/6 = 3.333، و round بتقرب لأقرب عدد صحيح فيكون الناتج 3."
 },
 {
  "m": 2,
  "q": "What is the result of fix(13/6)?",
  "opts": [
   {
    "t": "2",
    "mono": false
   },
   {
    "t": "3",
    "mono": false
   },
   {
    "t": "2.1667",
    "mono": false
   },
   {
    "t": "2.5",
    "mono": false
   }
  ],
  "a": 0,
  "ar": "13/6 = 2.1667، و fix بتقص الجزء العشري (تقريب تجاه الصفر) فيكون الناتج 2."
 },
 {
  "m": 2,
  "q": "What is the result of ceil(13/5)?",
  "opts": [
   {
    "t": "2",
    "mono": false
   },
   {
    "t": "2.6",
    "mono": false
   },
   {
    "t": "3",
    "mono": false
   },
   {
    "t": "4",
    "mono": false
   }
  ],
  "a": 2,
  "ar": "13/5 = 2.6، و ceil بتقرب لفوق دايماً (تجاه الموجب ما لا نهاية) فيكون الناتج 3."
 },
 {
  "m": 2,
  "q": "What is the result of floor(-10/4)?",
  "opts": [
   {
    "t": "-2",
    "mono": false
   },
   {
    "t": "-2.5",
    "mono": false
   },
   {
    "t": "-3",
    "mono": false
   },
   {
    "t": "-4",
    "mono": false
   }
  ],
  "a": 2,
  "ar": "-10/4 = -2.5، و floor بتقرب لتحت دايماً (تجاه السالب ما لا نهاية) فيكون الناتج -3، مش -2."
 },
 {
  "m": 2,
  "q": "What is the result of rem(25,4)?",
  "opts": [
   {
    "t": "6",
    "mono": false
   },
   {
    "t": "1",
    "mono": false
   },
   {
    "t": "0.25",
    "mono": false
   },
   {
    "t": "4",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "25 = 4×6 + 1، فباقي القسمة 1."
 },
 {
  "m": 2,
  "q": "What is the result of sign(7)?",
  "opts": [
   {
    "t": "0",
    "mono": false
   },
   {
    "t": "-1",
    "mono": false
   },
   {
    "t": "1",
    "mono": false
   },
   {
    "t": "7",
    "mono": false
   }
  ],
  "a": 2,
  "ar": "sign بترجع 1 لأي رقم موجب، -1 للسالب، و 0 للصفر. 7 موجبة فالناتج 1."
 },
 {
  "m": 2,
  "q": "What is the result of length([5 9 2 4])?",
  "opts": [
   {
    "t": "3",
    "mono": false
   },
   {
    "t": "4",
    "mono": false
   },
   {
    "t": "1",
    "mono": false
   },
   {
    "t": "[1 4]",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "المتجه فيه 4 عناصر، ف length بترجع 4."
 },
 {
  "m": 2,
  "q": "For A = [2 3 0 8 11; 6 17 5 7 1], what does size(A) return?",
  "opts": [
   {
    "t": "10",
    "mono": false
   },
   {
    "t": "[5 2]",
    "mono": false
   },
   {
    "t": "2     5",
    "mono": false
   },
   {
    "t": "11",
    "mono": false
   }
  ],
  "a": 2,
  "ar": "المصفوفة فيها صفين و 5 أعمدة، ف size بترجع المتجه 2 5."
 },
 {
  "m": 2,
  "q": "What is the result of mean([3 7 2 16])?",
  "opts": [
   {
    "t": "5",
    "mono": false
   },
   {
    "t": "7",
    "mono": false
   },
   {
    "t": "28",
    "mono": false
   },
   {
    "t": "6.3770",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "المجموع 28 على 4 عناصر، فالمتوسط 7."
 },
 {
  "m": 2,
  "q": "What is the result of sum([3 7 2 16])?",
  "opts": [
   {
    "t": "28",
    "mono": false
   },
   {
    "t": "7",
    "mono": false
   },
   {
    "t": "16",
    "mono": false
   },
   {
    "t": "5",
    "mono": false
   }
  ],
  "a": 0,
  "ar": "3 + 7 + 2 + 16 = 28."
 },
 {
  "m": 2,
  "q": "What is the result of median([3 7 2 16])?",
  "opts": [
   {
    "t": "7",
    "mono": false
   },
   {
    "t": "5",
    "mono": false
   },
   {
    "t": "4.5",
    "mono": false
   },
   {
    "t": "2",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "بعد الترتيب [2 3 7 16] العنصرين النص 3 و 7، ومتوسطهم 5."
 },
 {
  "m": 2,
  "q": "What is the result of det([1 2; 3 4])?",
  "opts": [
   {
    "t": "2",
    "mono": false
   },
   {
    "t": "-2",
    "mono": false
   },
   {
    "t": "10",
    "mono": false
   },
   {
    "t": "-5",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "محدد المصفوفة 2×2 هو 1×4 - 2×3 = 4 - 6 = -2."
 },
 {
  "m": 2,
  "q": "What is the result of polyval([5 7 0 2 -6 10], 2)?",
  "opts": [
   {
    "t": "35",
    "mono": false
   },
   {
    "t": "278",
    "mono": false
   },
   {
    "t": "10",
    "mono": false
   },
   {
    "t": "5552",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "نعوض s=2: 5(32) + 7(16) + 0 + 2(4) - 6(2) + 10 = 160 + 112 + 8 - 12 + 10 = 278."
 },
 {
  "m": 2,
  "q": "What is the result of conv([2 5],[1 3 7])?",
  "opts": [
   {
    "t": "[2 11 29 35]",
    "mono": false
   },
   {
    "t": "[3 8 12]",
    "mono": false
   },
   {
    "t": "[2 6 14 5 15 35]",
    "mono": false
   },
   {
    "t": "[1 3 7 2 5]",
    "mono": false
   }
  ],
  "a": 0,
  "ar": "(2x+5)(x^2+3x+7) = 2x^3 + 11x^2 + 29x + 35، فالمعاملات [2 11 29 35]."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `tril(a)`?",
  "opts": [
   {
    "t": "[1 2 3; 0 5 6; 0 0 9]",
    "mono": true
   },
   {
    "t": "[0 0 0; 4 0 0; 7 8 0]",
    "mono": true
   },
   {
    "t": "[1 0 0; 4 5 0; 7 8 9]",
    "mono": true
   },
   {
    "t": "[1 2 3; 4 5 0; 7 0 0]",
    "mono": true
   }
  ],
  "a": 2,
  "ar": "tril بتخلّي القطر وما تحتو وتصفّر ما فوقو."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `triu(a)`?",
  "opts": [
   {
    "t": "[0 2 3; 0 0 6; 0 0 0]",
    "mono": true
   },
   {
    "t": "[1 2 3; 4 5 6; 0 0 0]",
    "mono": true
   },
   {
    "t": "[1 0 0; 4 5 0; 7 8 9]",
    "mono": true
   },
   {
    "t": "[1 2 3; 0 5 6; 0 0 9]",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "triu بتخلّي القطر وما فوقو وتصفّر ما تحتو."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `flipud(a)`?",
  "opts": [
   {
    "t": "[7 8 9; 4 5 6; 1 2 3]",
    "mono": true
   },
   {
    "t": "[9 8 7; 6 5 4; 3 2 1]",
    "mono": true
   },
   {
    "t": "[3 2 1; 6 5 4; 9 8 7]",
    "mono": true
   },
   {
    "t": "[1 4 7; 2 5 8; 3 6 9]",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "الصفوف بتتقلب: الأخير [7 8 9] بقى الأول."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `fliplr(a)`?",
  "opts": [
   {
    "t": "[7 8 9; 4 5 6; 1 2 3]",
    "mono": true
   },
   {
    "t": "[3 2 1; 6 5 4; 9 8 7]",
    "mono": true
   },
   {
    "t": "[9 8 7; 6 5 4; 3 2 1]",
    "mono": true
   },
   {
    "t": "[1 4 7; 2 5 8; 3 6 9]",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "الأعمدة بتتقلب: العمود الأخير [3;6;9] بقى الأول."
 },
 {
  "m": 3,
  "q": "If `b = [2 3; 4 5]`, what is the output of `inv(b)`?",
  "opts": [
   {
    "t": "[2.5000 -1.5000; -2.0000 1.0000]",
    "mono": true
   },
   {
    "t": "[5 -3; -4 2]",
    "mono": true
   },
   {
    "t": "[0.5000 0.3333; 0.2500 0.2000]",
    "mono": true
   },
   {
    "t": "[-2.5000 1.5000; 2.0000 -1.0000]",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "المحدد −2 والمعكوس (1/−2)×[5 −3; −4 2] = [−2.5 1.5; 2 −1]. الصيغة اللي بتديك مقلوب كل عنصر لوحدو (0.5 و0.3333...) غلط، لأن inv مش 1/x على العناصر."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `find(a>5)`?",
  "opts": [
   {
    "t": "[7 8 9]",
    "mono": true
   },
   {
    "t": "[1; 2; 3; 4]",
    "mono": true
   },
   {
    "t": "[7; 8; 6; 9]",
    "mono": true
   },
   {
    "t": "[3; 6; 8; 9]",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "المواقع عمود بعد عمود. 7 في موقع 3، 8 في 6، 6 في 8، 9 في 9."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `find(a==5)`?",
  "opts": [
   {
    "t": "1",
    "mono": true
   },
   {
    "t": "[2 2]",
    "mono": true
   },
   {
    "t": "5",
    "mono": true
   },
   {
    "t": "2",
    "mono": true
   }
  ],
  "a": 2,
  "ar": "الترقيم عمود بعد عمود: 1، 4، 7، 2، 5. فالرقم 5 في الموقع الخامس."
 },
 {
  "m": 3,
  "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `find(a>8)`?",
  "opts": [
   {
    "t": "9",
    "mono": true
   },
   {
    "t": "[7; 8; 9]",
    "mono": true
   },
   {
    "t": "[8; 9]",
    "mono": true
   },
   {
    "t": "3",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "العنصر الوحيد الأكبر من 8 هو 9 وهو في الموقع 9."
 },
 {
  "m": 3,
  "q": "For the equations x2 - 3x3 = -5, 2x1 + 3x2 - x3 = 7 and 4x1 + 5x2 - 2x3 = 10, what is the solution `x`?",
  "opts": [
   {
    "t": "x = [-5; 7; 10]",
    "mono": true
   },
   {
    "t": "x = [-1; 4; 3]",
    "mono": true
   },
   {
    "t": "x = [-1; 3; 4]",
    "mono": true
   },
   {
    "t": "x = [1; 4; 3]",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "من المحاضرة: x1 = −1 و x2 = 4 و x3 = 3."
 },
 {
  "m": 3,
  "q": "In problem E1.3, after `x = A\\B`, what is the output of `check = A*x`?",
  "opts": [
   {
    "t": "[1; 1; 1]",
    "mono": true
   },
   {
    "t": "[-5; 7; 10]",
    "mono": true
   },
   {
    "t": "[-1; 4; 3]",
    "mono": true
   },
   {
    "t": "[0; 0; 0]",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "لو الحل صح، A*x لازم يرجّع B، يعني [−5; 7; 10]."
 },
 {
  "m": 3,
  "q": "Solve 3x + y = 5 and 2x + 3y = 7 using `A = [3 1; 2 3]; B = [5; 7]; x = A\\B`. What is `x` (format short)?",
  "opts": [
   {
    "t": "[1.1429; 1.5714]",
    "mono": true
   },
   {
    "t": "[1.5714; 1.1429]",
    "mono": true
   },
   {
    "t": "[2; 1]",
    "mono": true
   },
   {
    "t": "[1; 2]",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "من المعادلة الأولى y = 5 − 3x، نعوّض في التانية: 2x + 15 − 9x = 7 يعني x = 8/7 = 1.1429 و y = 11/7 = 1.5714."
 },
 {
  "m": 3,
  "q": "What does `plot(x, y, 'g:s')` draw?",
  "opts": [
   {
    "t": "A green dashed line with circle markers",
    "mono": false
   },
   {
    "t": "A dotted line with green stars",
    "mono": false
   },
   {
    "t": "A green solid line with square markers",
    "mono": false
   },
   {
    "t": "A green dotted line with square markers",
    "mono": false
   }
  ],
  "a": 3,
  "ar": "g أخضر، : منقّط، s مربع."
 },
 {
  "m": 3,
  "q": "What does `plot(x, y, 'r--o')` draw?",
  "opts": [
   {
    "t": "A blue dashed line with circle markers",
    "mono": false
   },
   {
    "t": "A red dash-dot line with star markers",
    "mono": false
   },
   {
    "t": "A red dotted line with circle markers",
    "mono": false
   },
   {
    "t": "A red dashed line with circle markers",
    "mono": false
   }
  ],
  "a": 3,
  "ar": "r أحمر، -- متقطع، o دايرة."
 },
 {
  "m": 3,
  "q": "What does `plot(x, y, 'k-.')` draw?",
  "opts": [
   {
    "t": "A black dashed line",
    "mono": false
   },
   {
    "t": "A blue dash-dot line",
    "mono": false
   },
   {
    "t": "A black dotted line",
    "mono": false
   },
   {
    "t": "A black dash-dot line",
    "mono": false
   }
  ],
  "a": 3,
  "ar": "k أسود و -. شرطة ونقطة."
 },
 {
  "m": 3,
  "q": "In the sin(t) program, `plot(t, y3, 'o')` draws the curve y3 as ________.",
  "opts": [
   {
    "t": "A dotted line with squares",
    "mono": false
   },
   {
    "t": "Circle markers only, with no connecting line",
    "mono": false
   },
   {
    "t": "A solid line with circles",
    "mono": false
   },
   {
    "t": "A dashed line",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "الـ style 'o' هو علامة فقط، فبتطلع دوائر من غير خط."
 },
 {
  "m": 4,
  "q": "What is the output of the following code? `x = 3; % x = 10` followed by `x`",
  "opts": [
   {
    "t": "x = 3",
    "mono": true
   },
   {
    "t": "Error",
    "mono": false
   },
   {
    "t": "x = 13",
    "mono": true
   },
   {
    "t": "x = 10",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "كل حاجة بعد % تعليق وما بتتنفّذ، فـ x بتفضل 3."
 },
 {
  "m": 4,
  "q": "If a file contains only the line `% v = 5` and it is run, what is displayed?",
  "opts": [
   {
    "t": "v = 5",
    "mono": true
   },
   {
    "t": "ans = 5",
    "mono": true
   },
   {
    "t": "Error",
    "mono": false
   },
   {
    "t": "Nothing",
    "mono": false
   }
  ],
  "a": 3,
  "ar": "السطر كلو تعليق، فماتلاب ما بنفذ حاجة وما بيطبع حاجة."
 },
 {
  "m": 4,
  "q": "If `r = 4` and `h = 12`, what is the output of `v = (pi.*r.^2.*h)./3`?",
  "opts": [
   {
    "t": "v = 67.0206",
    "mono": true
   },
   {
    "t": "v = 150.7964",
    "mono": true
   },
   {
    "t": "v = 603.1858",
    "mono": true
   },
   {
    "t": "v = 201.0619",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "π × 16 × 12 / 3 = 64π = 201.0619. الاختيار 603.1858 هو من غير القسمة على 3."
 },
 {
  "m": 4,
  "q": "If `r = 4` and `h = 24`, what is the output of `v = (pi.*r.^2.*h)./3`?",
  "opts": [
   {
    "t": "v = 1206.3716",
    "mono": true
   },
   {
    "t": "v = 402.1239",
    "mono": true
   },
   {
    "t": "v = 134.0413",
    "mono": true
   },
   {
    "t": "v = 201.0619",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "الارتفاع ضعف فالحجم ضعف: 128π = 402.1239."
 },
 {
  "m": 4,
  "q": "If `r = 3` and `h = 10`, what is the output of `v = (pi.*r.^2.*h)./3`?",
  "opts": [
   {
    "t": "v = 31.4159",
    "mono": true
   },
   {
    "t": "v = 94.2478",
    "mono": true
   },
   {
    "t": "v = 188.4956",
    "mono": true
   },
   {
    "t": "v = 282.7433",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "π × 9 × 10 / 3 = 30π = 94.2478."
 },
 {
  "m": 4,
  "q": "After running `cone.m` (with r = 4 and h = 12), which variables appear in the Workspace?",
  "opts": [
   {
    "t": "ans` only",
    "mono": false
   },
   {
    "t": "h`, `r` and `v",
    "mono": true
   },
   {
    "t": "v` only",
    "mono": false
   },
   {
    "t": "None",
    "mono": false
   }
  ],
  "a": 1,
  "ar": "السكربت بيخلّي متغيراتو في مساحة العمل: h و r و v."
 },
 {
  "m": 4,
  "q": "What is the output of `perimeter_square(4)`?",
  "opts": [
   {
    "t": "ans = 16",
    "mono": true
   },
   {
    "t": "ans = 4",
    "mono": true
   },
   {
    "t": "ans = 64",
    "mono": true
   },
   {
    "t": "ans = 8",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "4 × 4 = 16. القيمة بتتخزّن في ans."
 },
 {
  "m": 4,
  "q": "What is the output of `perimeter_square([1 2 3])`?",
  "opts": [
   {
    "t": "ans = [4 8 12]",
    "mono": true
   },
   {
    "t": "Error",
    "mono": false
   },
   {
    "t": "ans = 24",
    "mono": true
   },
   {
    "t": "ans = [4 4 4]",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "الضرب .* بيشتغل على كل عنصر لوحدو: 4 و 8 و 12. ما فيه Error."
 },
 {
  "m": 4,
  "q": "What is the output of `square_root(25)`?",
  "opts": [
   {
    "t": "ans = 50",
    "mono": true
   },
   {
    "t": "ans = 625",
    "mono": true
   },
   {
    "t": "ans = 12.5000",
    "mono": true
   },
   {
    "t": "ans = 5",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "x.^(1/2) هو الجذر التربيعي: 5."
 },
 {
  "m": 4,
  "q": "What is the output of `square_root([4 9 16])`?",
  "opts": [
   {
    "t": "ans = [2 4.5 8]",
    "mono": true
   },
   {
    "t": "ans = 29",
    "mono": true
   },
   {
    "t": "ans = [16 81 256]",
    "mono": true
   },
   {
    "t": "ans = [2 3 4]",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "الرفع للأس 1/2 عنصر بعنصر: 2 و 3 و 4."
 },
 {
  "m": 4,
  "q": "What is the output of `square_root(2)`?",
  "opts": [
   {
    "t": "ans = 4",
    "mono": true
   },
   {
    "t": "ans = 0.5000",
    "mono": true
   },
   {
    "t": "ans = 1",
    "mono": true
   },
   {
    "t": "ans = 1.4142",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "الجذر التربيعي لـ 2 = 1.4142."
 },
 {
  "m": 4,
  "q": "What is the output of `volume_sphere(3)`?",
  "opts": [
   {
    "t": "ans = 37.6991",
    "mono": true
   },
   {
    "t": "ans = 36",
    "mono": true
   },
   {
    "t": "ans = 84.8230",
    "mono": true
   },
   {
    "t": "ans = 113.0973",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "(4/3) × π × 27 = 36π = 113.0973."
 },
 {
  "m": 4,
  "q": "What is the output of `volume_sphere(1)`?",
  "opts": [
   {
    "t": "ans = 1.3333",
    "mono": true
   },
   {
    "t": "ans = 3.1416",
    "mono": true
   },
   {
    "t": "ans = 12.5664",
    "mono": true
   },
   {
    "t": "ans = 4.1888",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "(4/3) × π × 1 = 4.1888."
 },
 {
  "m": 4,
  "q": "What is the output of `displacement(0, 10, 2, 3)`?",
  "opts": [
   {
    "t": "ans = 48",
    "mono": true
   },
   {
    "t": "ans = 39",
    "mono": true
   },
   {
    "t": "ans = 30",
    "mono": true
   },
   {
    "t": "ans = 36",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "0 + 10×3 + 0.5×2×9 = 39."
 },
 {
  "m": 4,
  "q": "What is the output of `displacement(5, 0, 10, 2)`?",
  "opts": [
   {
    "t": "ans = 45",
    "mono": true
   },
   {
    "t": "ans = 20",
    "mono": true
   },
   {
    "t": "ans = 5",
    "mono": true
   },
   {
    "t": "ans = 25",
    "mono": true
   }
  ],
  "a": 3,
  "ar": "5 + 0 + 0.5×10×4 = 25."
 },
 {
  "m": 4,
  "q": "What are `a` and `F` after `[a, F] = acceleration_calculation(7, 4, 10, 0, 2)`?",
  "opts": [
   {
    "t": "a = 0.3000, F = 0.3000",
    "mono": true
   },
   {
    "t": "a = 0.3000, F = 0.6000",
    "mono": true
   },
   {
    "t": "a = 0.6000, F = 0.3000",
    "mono": true
   },
   {
    "t": "a = 3.0000, F = 6.0000",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "a = (7−4)/(10−0) = 0.3 و F = 2×0.3 = 0.6."
 },
 {
  "m": 4,
  "q": "What are `a` and `F` after `[a, F] = acceleration_calculation(10, 0, 5, 0, 3)`?",
  "opts": [
   {
    "t": "a = 2, F = 6",
    "mono": true
   },
   {
    "t": "a = 2, F = 10",
    "mono": true
   },
   {
    "t": "a = 0.5000, F = 1.5000",
    "mono": true
   },
   {
    "t": "a = 6, F = 2",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "a = 10/5 = 2 و F = 3×2 = 6."
 },
 {
  "m": 4,
  "q": "What is displayed by `acceleration_calculation(7, 4, 10, 0, 2)` when no output variable is assigned?",
  "opts": [
   {
    "t": "Error",
    "mono": false
   },
   {
    "t": "ans = 0.3000",
    "mono": true
   },
   {
    "t": "ans = [0.3000 0.6000]",
    "mono": true
   },
   {
    "t": "ans = 0.6000",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "من غير إسناد بتتخزّن أول مخرج بس في ans، وهو a = 0.3000."
 },
 {
  "m": 4,
  "q": "What is the output of `moe` when `moe` returns `5.976E24`?",
  "opts": [
   {
    "t": "ans = 5.9760e+24",
    "mono": true
   },
   {
    "t": "ans = 5976",
    "mono": true
   },
   {
    "t": "ans = 5.976",
    "mono": true
   },
   {
    "t": "ans = 5.9760e+23",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "5.976E24 = 5.976 × 10²⁴ وبتتعرض بصيغة 5.9760e+24."
 },
 {
  "m": 4,
  "q": "For `function y = f(x)` with `temp = x*2; y = temp + 1;`, what is the output of `f(3)`?",
  "opts": [
   {
    "t": "ans = 7",
    "mono": true
   },
   {
    "t": "ans = 6",
    "mono": true
   },
   {
    "t": "ans = 4",
    "mono": true
   },
   {
    "t": "ans = 3",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "3×2 = 6 ثم 6+1 = 7."
 },
 {
  "m": 4,
  "q": "After calling `perimeter_square(4)`, which variable appears in the Workspace?",
  "opts": [
   {
    "t": "perimeter",
    "mono": true
   },
   {
    "t": "side` and `perimeter",
    "mono": true
   },
   {
    "t": "ans",
    "mono": true
   },
   {
    "t": "side",
    "mono": true
   }
  ],
  "a": 2,
  "ar": "متغيرات الدالة محلية وبتتمسح. بيظهر المخرج في ans بس."
 },
 {
  "m": 4,
  "q": "If `c2f` is `function F = c2f(C); F = C .* 9/5 + 32;`, what is the output of `c2f(100)`?",
  "opts": [
   {
    "t": "ans = 180",
    "mono": true
   },
   {
    "t": "ans = 212",
    "mono": true
   },
   {
    "t": "ans = 132",
    "mono": true
   },
   {
    "t": "ans = 100",
    "mono": true
   }
  ],
  "a": 1,
  "ar": "100 × 9/5 = 180 ثم 180 + 32 = 212."
 },
 {
  "m": 4,
  "q": "If `work` is `function W = work(F, d, theta); W = F .* d .* cosd(theta);`, what is the output of `work(10, 5, 90)`?",
  "opts": [
   {
    "t": "ans = 50",
    "mono": true
   },
   {
    "t": "ans = 5",
    "mono": true
   },
   {
    "t": "ans = 0",
    "mono": true
   },
   {
    "t": "ans = 10",
    "mono": true
   }
  ],
  "a": 2,
  "ar": "cosd(90) = 0، فالشغل صفر (القوة عمودية على الحركة)."
 },
 {
  "m": 4,
  "q": "With the same `work` function, what is the output of `work(10, 5, 0)`?",
  "opts": [
   {
    "t": "ans = 50",
    "mono": true
   },
   {
    "t": "ans = 0",
    "mono": true
   },
   {
    "t": "ans = 15",
    "mono": true
   },
   {
    "t": "ans = 5",
    "mono": true
   }
  ],
  "a": 0,
  "ar": "cosd(0) = 1 فالشغل 10×5×1 = 50."
 }
]
};
})();
