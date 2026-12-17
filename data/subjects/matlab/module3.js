/* Module 3 content - authored from Mohamed's Lecture 3 slides (matrix functions, linear systems, 2-D graphics). Step-by-step lesson, question bank covering every slide item and all 26 Table 1.29 functions (Dec 1, 2026) */
var HUB_MODULE_3 = {
  lessonHtml: "<h3>1. مقدمة وأهداف المحاضرة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Overview &amp; Learning Objectives)</bdi></h3>\n<p>المحاضرة دي فيها تلاتة محاور: <strong>التعامل مع المصفوفات</strong> (استخراج الأجزاء المثلثية، قلب المصفوفة، المعكوس، والبحث عن عناصر)، <strong>حل أنظمة المعادلات الخطية</strong> AX = B بطريقتين، و<strong>الرسم ثنائي الأبعاد</strong> بأمر plot.</p>\n<p>بنهاية المحاضرة ح تكون قادر على:</p>\n<ul><li>استخراج الجزء السفلي والعلوي من مصفوفة بـ tril و triu.</li>\n<li>قلب المصفوفة رأسياً بـ flipud وأفقياً بـ fliplr.</li>\n<li>حساب معكوس مصفوفة بـ inv والبحث عن عناصر بشرط بـ find.</li>\n<li>حل نظام معادلات خطية بطريقة المعكوس وبطريقة القسمة A\\B والتأكد من الحل.</li>\n<li>رسم منحنى أو أكتر بـ plot، واختيار اللون والخط والعلامة، وكتابة عناوين المحاور وحدودها.</li>\n<li>التعرف على دوال الرسم المتخصصة في الجدول 1.29.</li></ul>\n<h3>2. الأجزاء المثلثية: tril و triu</h3>\n<p>عندنا المصفوفة a دي، وح نستخدمها في كل المحاور الأولى من المحاضرة:</p>\n<div class=\"code\">&gt;&gt; a = [1 2 3; 4 5 6; 7 8 9]\na =\n     1     2     3\n     4     5     6\n     7     8     9</div>\n<p><strong><code>tril(a)</code></strong> (lower triangle) بتخلّي القطر الرئيسي وكل العناصر <em>تحته</em> زي ما هي، وأي عنصر فوق القطر بيبقى صفر:</p>\n<div class=\"code\">&gt;&gt; tril(a)\nans =\n     1     0     0\n     4     5     0\n     7     8     9</div>\n<p><strong><code>triu(a)</code></strong> (upper triangle) العكس: بتخلّي القطر وكل العناصر <em>فوقه</em>، وأي عنصر تحت القطر بيبقى صفر:</p>\n<div class=\"code\">&gt;&gt; triu(a)\nans =\n     1     2     3\n     0     5     6\n     0     0     9</div>\n<p>حاجة مهمة: القطر نفسو بيفضل في الاتنين. وحجم المصفوفة ما بيتغير، بس بتتصفّر عناصر. مثال إضافي بمصفوفة 2×2:</p>\n<div class=\"code\">&gt;&gt; m = [2 7; 5 1];\n&gt;&gt; tril(m)\nans =\n     2     0\n     5     1\n&gt;&gt; triu(m)\nans =\n     2     7\n     0     1</div>\n<p><strong>خلاصة:</strong> tril بتحتفظ بالقطر وما تحتو، triu بتحتفظ بالقطر وما فوقو، والباقي أصفار.</p>\n<h3>3. قلب المصفوفة: flipud و fliplr</h3>\n<p>الاسمين فيهم اختصار: <code>ud</code> يعني up-down و<code>lr</code> يعني left-right.</p>\n<p><strong><code>flipud(a)</code></strong> بتقلب الصفوف من فوق لتحت، يعني الصف الأخير يبقى الأول:</p>\n<div class=\"code\">&gt;&gt; flipud(a)\nans =\n     7     8     9\n     4     5     6\n     1     2     3</div>\n<p><strong><code>fliplr(a)</code></strong> بتقلب الأعمدة من اليمين للشمال، يعني العمود الأخير يبقى الأول:</p>\n<div class=\"code\">&gt;&gt; fliplr(a)\nans =\n     3     2     1\n     6     5     4\n     9     8     7</div>\n<p>مثال إضافي بمصفوفة صغيرة، عشان تتأكد إنك فاهم:</p>\n<div class=\"code\">&gt;&gt; n = [1 2; 3 4];\n&gt;&gt; flipud(n)\nans =\n     3     4\n     1     2\n&gt;&gt; fliplr(n)\nans =\n     2     1\n     4     3</div>\n<p><strong>خلاصة:</strong> ud يقلب الصفوف (رأسي)، lr يقلب الأعمدة (أفقي). العناصر نفسها ما بتتغير، بس مكانها.</p>\n<h3>4. معكوس المصفوفة: inv</h3>\n<p>الأمر <code>inv(b)</code> بيرجّع معكوس المصفوفة المربعة b. في المحاضرة:</p>\n<div class=\"code\">&gt;&gt; b = [2 3; 4 5]\nb =\n     2     3\n     4     5\n&gt;&gt; inv(b)\nans =\n   -2.5000    1.5000\n    2.0000   -1.0000</div>\n<p>خلينا نتأكد من الناتج بالإيد. محدد b = (2×5) − (3×4) = 10 − 12 = −2. والمعكوس = (1 / −2) × [5 −3; −4 2] = [−2.5 1.5; 2 −1]، ودي نفس الأرقام اللي طلعت في ماتلاب.</p>\n<p>مثال إضافي على مصفوفة قطرية، وفيها المعكوس بيطلع بقلب كل عنصر على القطر:</p>\n<div class=\"code\">&gt;&gt; inv([2 0; 0 4])\nans =\n    0.5000         0\n         0    0.2500</div>\n<p>وانتبه: المصفوفة لازم تكون <strong>مربعة وغير شاذة (non-singular)</strong> عشان يكون ليها معكوس. لو شاذة (محددها صفر) ماتلاب بيطلع تحذير ويرجّع Inf.</p>\n<h3>5. البحث عن عناصر: find</h3>\n<p><strong><code>find(a &gt; 5)</code></strong> ما بترجّع القيم نفسها، بترجّع <strong>مواقع</strong> العناصر اللي بتحقق الشرط. وفي المحاضرة:</p>\n<div class=\"code\">&gt;&gt; find(a&gt;5)\nans =\n     3\n     6\n     8\n     9</div>\n<p>ليه الأرقام دي؟ لأنو ماتلاب بيرقّم عناصر المصفوفة <strong>عمود بعد عمود</strong> (column-major): بينزل العمود الأول من فوق لتحت، بعدين العمود التاني، وهكذا. للمصفوفة a الترقيم كده:</p>\n<div class=\"code\">موقع:   1  2  3  4  5  6  7  8  9\nالقيمة: 1  4  7  2  5  8  3  6  9</div>\n<p>العناصر الأكبر من 5 هي: 7 (موقع 3)، 8 (موقع 6)، 6 (موقع 8)، 9 (موقع 9). عشان كده طلع 3، 6، 8، 9.</p>\n<p>مثال إضافي بمتجه صف:</p>\n<div class=\"code\">&gt;&gt; v = [3 8 1 9 4];\n&gt;&gt; find(v&gt;3)\nans =\n     2     4     5</div>\n<p>العناصر 8 و 9 و 4 في المواقع 2 و 4 و 5.</p>\n<p><strong>خلاصة:</strong> find بترجّع مواقع مش قيم، والترقيم عمود بعد عمود.</p>\n<h3>6. أنظمة المعادلات الخطية <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Section 1.14)</bdi></h3>\n<p>النظام بيكون <strong>غير شاذ (non-singular)</strong> لما مصفوفة المعاملات A ما تكون شاذة. نظام المعادلات الخطية المتزامنة غير الشاذ بالشكل <strong>AX = B</strong> بنحلو بطريقتين:</p>\n<ul><li><strong>(a)</strong> طريقة القسمة (Matrix Division): <code>X = A\\B</code></li>\n<li><strong>(b)</strong> طريقة المعكوس (Matrix Inversion): <code>X = inv(A)*B</code></li></ul>\n<p>الفكرة الرياضية لطريقة المعكوس: نضرب الطرفين في A<sup>-1</sup> من الشمال. AX = B تبقى A<sup>-1</sup>AX = A<sup>-1</sup>B، و A<sup>-1</sup>A = I (مصفوفة الوحدة)، فيبقى IX = A<sup>-1</sup>B يعني <strong>X = A<sup>-1</sup>B</strong>. والقسمة A\\B هي برضو حل نفس المعادلة.</p>\n<h3>7. مسألة E1.3: الحل خطوة بخطوة</h3>\n<p>المطلوب نجيب x1 و x2 و x3 للنظام ده:</p>\n<div class=\"code\">      x2 - 3x3 = -5\n2x1 + 3x2 -  x3 =  7\n4x1 + 5x2 - 2x3 = 10</div>\n<p>الخطوة الأولى: نكتب مصفوفة المعاملات A ومتجه الطرف الأيمن B. لاحظ أنو المعادلة الأولى ما فيها x1، فمعاملو صفر:</p>\n<div class=\"code\">&gt;&gt; A = [0 1 -3; 2 3 -1; 4 5 -2];\n&gt;&gt; B = [-5; 7; 10];</div>\n<p>الخطوة التانية: الحل بالمعكوس:</p>\n<div class=\"code\">&gt;&gt; x = inv(A)*B\nx =\n   -1.0000\n    4.0000\n    3.0000</div>\n<p>الخطوة التالتة: نتأكد إنو الحل صح بإننا نضرب A في x ونشوف هل يرجع B:</p>\n<div class=\"code\">&gt;&gt; check = A*x\ncheck =\n    -5\n     7\n    10</div>\n<p>وبالطريقة التانية (القسمة)، من المحاضرة:</p>\n<div class=\"code\">&gt;&gt; x = A\\B\nx =\n    -1\n     4\n     3</div>\n<p>الحلين نفس الحل: x1 = −1 و x2 = 4 و x3 = 3. لو عوّضنا بالإيد في المعادلة التانية: 2(−1) + 3(4) − 3 = −2 + 12 − 3 = 7 ✓.</p>\n<p>مثال إضافي صغير: x + y = 3 و x − y = 1.</p>\n<div class=\"code\">&gt;&gt; A = [1 1; 1 -1];\n&gt;&gt; B = [3; 1];\n&gt;&gt; x = A\\B\nx =\n     2\n     1</div>\n<p>يعني x = 2 و y = 1. اتأكد: 2+1 = 3 و 2−1 = 1.</p>\n<p><strong>خلاصة:</strong> نكتب A و B، ونحل بـ inv(A)*B أو بـ A\\B، ونتأكد بـ A*x. B لازم يكون عمود.</p>\n<h3>8. الرسم الأساسي: plot <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Section 1.17.1)</bdi></h3>\n<p>ماتلاب فيه أوامر كتيرة للرسم: رسم ثنائي الأبعاد، رسم فوق بعض، رسومات متخصصة، رسم ثلاثي الأبعاد، وسطوح. المحاضرة بتركز على الرسم ثنائي الأبعاد.</p>\n<p>الأمر الأساسي هو:</p>\n<div class=\"code\">plot(x values, y values, 'style option')</div>\n<ul><li><strong>x values</strong> و <strong>y values</strong> متجهات فيها إحداثيات x و y للنقاط.</li>\n<li><strong>style option</strong> وسيط اختياري بيحدد اللون ونوع الخط وشكل العلامة. ولازم يتكتب بين علامتي تنصيص ' '.</li></ul>\n<p>مثال إضافي بسيط:</p>\n<div class=\"code\">&gt;&gt; x = 0:0.5:2;\n&gt;&gt; y = x.^2;\n&gt;&gt; plot(x, y, 'r--o')</div>\n<p>x = [0 0.5 1 1.5 2] و y = [0 0.25 1 2.25 4]. الرسمة خط أحمر متقطع وعلى كل نقطة دايرة. والمتجهين لازم يكون طولهم نفس الطول.</p>\n<h3>9. خيارات الألوان والخطوط والعلامات <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Table 1.28)</bdi></h3>\n<p>الـ style option بيتكوّن من تلاتة أجزاء، تقدر تكتب جزء واحد أو أكتر وبأي ترتيب: لون، نوع خط، علامة.</p>\n<p><strong>الألوان:</strong></p>\n<ul><li><code>y</code> أصفر، <code>m</code> أرجواني (magenta)، <code>c</code> سماوي (cyan)، <code>r</code> أحمر</li>\n<li><code>g</code> أخضر، <code>b</code> أزرق، <code>w</code> أبيض، <code>k</code> أسود</li></ul>\n<p><strong>أنواع الخط:</strong></p>\n<ul><li><code>-</code> مصمت (solid)</li>\n<li><code>--</code> متقطع (dashed)</li>\n<li><code>:</code> منقّط (dotted)</li>\n<li><code>-.</code> شرطة ونقطة (dash-dot)</li></ul>\n<p><strong>العلامات:</strong></p>\n<ul><li><code>+</code> علامة زائد، <code>o</code> دايرة، <code>*</code> نجمة، <code>x</code> علامة ضرب</li>\n<li><code>.</code> نقطة، <code>^</code> مثلث لفوق، <code>s</code> مربع، <code>d</code> معيّن (diamond)، وغيرها</li></ul>\n<p>نقرأ كم style: <code>'g:s'</code> يعني أخضر منقّط وعلامات مربعة. <code>'k-.'</code> أسود شرطة ونقطة. <code>'b'</code> أزرق بس. انتبه: <code>k</code> هو الأسود مش <code>b</code>، لأنو b محجوزة للأزرق.</p>\n<h3>10. مسألة الرسم: تقريب sin(t)</h3>\n<p>في المحاضرة، بنرسم دالة الجيب sin(t) مع تقريبين ليها في رسمة واحدة:</p>\n<div class=\"code\">t = linspace(0, 2*pi, 100);\ny1 = sin(t);\ny2 = t;\ny3 = t - (t.^3)/6 + (t.^5)/120 - (t.^7)/5040;\nplot(t, y1, t, y2, '-', t, y3, 'o')\naxis([0 5 -1 5])\nxlabel('t')\nylabel('sin(t) approximation')\ntitle('sin(t) function')</div>\n<figure class=\"m3-taylor-figure\"><svg viewBox=\"0 0 320 190\" direction=\"ltr\" role=\"img\" aria-labelledby=\"m3-plot-title\"><title id=\"m3-plot-title\">تقريب sin(t) بخط مستقيم ومتعدد حدود تايلور</title><defs><clipPath id=\"m3-taylor-clip\"><rect x=\"39\" y=\"18\" width=\"255\" height=\"144\"/></clipPath></defs><g stroke=\"#ddd6c4\" stroke-width=\"1\"><path d=\"M39 18v144\"/><path d=\"M90 18v144\"/><path d=\"M141 18v144\"/><path d=\"M192 18v144\"/><path d=\"M243 18v144\"/><path d=\"M294 18v144\"/><path d=\"M39 162h255\"/><path d=\"M39 138h255\"/><path d=\"M39 114h255\"/><path d=\"M39 90h255\"/><path d=\"M39 66h255\"/><path d=\"M39 42h255\"/><path d=\"M39 18h255\"/></g><path d=\"M39 18v144h255\" fill=\"none\" stroke=\"#494334\"/><g fill=\"#302a20\" font-size=\"14\" font-family=\"system-ui,sans-serif\"><text x=\"39\" y=\"180\" text-anchor=\"middle\">0</text><text x=\"90\" y=\"180\" text-anchor=\"middle\">1</text><text x=\"141\" y=\"180\" text-anchor=\"middle\">2</text><text x=\"192\" y=\"180\" text-anchor=\"middle\">3</text><text x=\"243\" y=\"180\" text-anchor=\"middle\">4</text><text x=\"294\" y=\"180\" text-anchor=\"middle\">5</text><text x=\"30\" y=\"166\" text-anchor=\"end\">-1</text><text x=\"30\" y=\"142\" text-anchor=\"end\">0</text><text x=\"30\" y=\"118\" text-anchor=\"end\">1</text><text x=\"30\" y=\"94\" text-anchor=\"end\">2</text><text x=\"30\" y=\"70\" text-anchor=\"end\">3</text><text x=\"30\" y=\"46\" text-anchor=\"end\">4</text><text x=\"30\" y=\"22\" text-anchor=\"end\">5</text><text x=\"307\" y=\"180\">t</text></g><g fill=\"none\" clip-path=\"url(#m3-taylor-clip)\"><polyline points=\"39.0,138.0 42.2,136.5 45.5,135.0 48.7,133.5 51.9,132.0 55.2,130.5 58.4,129.1 61.7,127.7 64.9,126.3 68.1,125.0 71.4,123.8 74.6,122.6 77.8,121.4 81.1,120.4 84.3,119.4 87.6,118.5 90.8,117.6 94.0,116.8 97.3,116.2 100.5,115.6 103.7,115.1 107.0,114.7 110.2,114.4 113.4,114.1 116.7,114.0 119.9,114.0 123.2,114.1 126.4,114.2 129.6,114.5 132.9,114.9 136.1,115.3 139.3,115.9 142.6,116.5 145.8,117.2 149.1,118.0 152.3,118.9 155.5,119.9 158.8,120.9 162.0,122.0 165.2,123.2 168.5,124.4 171.7,125.7 174.9,127.0 178.2,128.4 181.4,129.8 184.7,131.2 187.9,132.7 191.1,134.2 194.4,135.7 197.6,137.2 200.8,138.8 204.1,140.3 207.3,141.8 210.5,143.3 213.8,144.8 217.0,146.2 220.3,147.6 223.5,149.0 226.7,150.3 230.0,151.6 233.2,152.8 236.4,154.0 239.7,155.1 242.9,156.1 246.2,157.1 249.4,158.0 252.6,158.8 255.9,159.5 259.1,160.1 262.3,160.7 265.6,161.1 268.8,161.5 272.0,161.8 275.3,161.9 278.5,162.0 281.8,162.0 285.0,161.9 288.2,161.6 291.5,161.3 294.7,160.9 297.9,160.4 301.2,159.8 304.4,159.2 307.7,158.4 310.9,157.5 314.1,156.6 317.4,155.6 320.6,154.6 323.8,153.4 327.1,152.2 330.3,151.0 333.5,149.7 336.8,148.3 340.0,146.9 343.3,145.5 346.5,144.0 349.7,142.5 353.0,141.0 356.2,139.5 359.4,138.0\" stroke=\"#21599a\" stroke-width=\"2.8\"/><polyline points=\"39.0,138.0 42.2,136.5 45.5,135.0 48.7,133.4 51.9,131.9 55.2,130.4 58.4,128.9 61.7,127.3 64.9,125.8 68.1,124.3 71.4,122.8 74.6,121.2 77.8,119.7 81.1,118.2 84.3,116.7 87.6,115.2 90.8,113.6 94.0,112.1 97.3,110.6 100.5,109.1 103.7,107.5 107.0,106.0 110.2,104.5 113.4,103.0 116.7,101.4 119.9,99.9 123.2,98.4 126.4,96.9 129.6,95.4 132.9,93.8 136.1,92.3 139.3,90.8 142.6,89.3 145.8,87.7 149.1,86.2 152.3,84.7 155.5,83.2 158.8,81.6 162.0,80.1 165.2,78.6 168.5,77.1 171.7,75.5 174.9,74.0 178.2,72.5 181.4,71.0 184.7,69.5 187.9,67.9 191.1,66.4 194.4,64.9 197.6,63.4 200.8,61.8 204.1,60.3 207.3,58.8 210.5,57.3 213.8,55.7 217.0,54.2 220.3,52.7 223.5,51.2 226.7,49.7 230.0,48.1 233.2,46.6 236.4,45.1 239.7,43.6 242.9,42.0 246.2,40.5 249.4,39.0 252.6,37.5 255.9,35.9 259.1,34.4 262.3,32.9 265.6,31.4 268.8,29.9 272.0,28.3 275.3,26.8 278.5,25.3 281.8,23.8 285.0,22.2 288.2,20.7 291.5,19.2 294.7,17.7 297.9,16.1 301.2,14.6 304.4,13.1 307.7,11.6 310.9,10.1 314.1,8.5 317.4,7.0 320.6,5.5 323.8,4.0 327.1,2.4 330.3,0.9 333.5,-0.6 336.8,-2.1 340.0,-3.7 343.3,-5.2 346.5,-6.7 349.7,-8.2 353.0,-9.8 356.2,-11.3 359.4,-12.8\" stroke=\"#a7511c\" stroke-width=\"2.8\"/><circle cx=\"39.0\" cy=\"138.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"42.2\" cy=\"136.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"45.5\" cy=\"135.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"48.7\" cy=\"133.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"51.9\" cy=\"132.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"55.2\" cy=\"130.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"58.4\" cy=\"129.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"61.7\" cy=\"127.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"64.9\" cy=\"126.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"68.1\" cy=\"125.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"71.4\" cy=\"123.8\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"74.6\" cy=\"122.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"77.8\" cy=\"121.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"81.1\" cy=\"120.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"84.3\" cy=\"119.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"87.6\" cy=\"118.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"90.8\" cy=\"117.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"94.0\" cy=\"116.8\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"97.3\" cy=\"116.2\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"100.5\" cy=\"115.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"103.7\" cy=\"115.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"107.0\" cy=\"114.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"110.2\" cy=\"114.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"113.4\" cy=\"114.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"116.7\" cy=\"114.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"119.9\" cy=\"114.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"123.2\" cy=\"114.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"126.4\" cy=\"114.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"129.6\" cy=\"114.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"132.9\" cy=\"114.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"136.1\" cy=\"115.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"139.3\" cy=\"115.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"142.6\" cy=\"116.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"145.8\" cy=\"117.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"149.1\" cy=\"118.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"152.3\" cy=\"119.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"155.5\" cy=\"120.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"158.8\" cy=\"121.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"162.0\" cy=\"122.2\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"165.2\" cy=\"123.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"168.5\" cy=\"124.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"171.7\" cy=\"126.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"174.9\" cy=\"127.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"178.2\" cy=\"128.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"181.4\" cy=\"130.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"184.7\" cy=\"132.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"187.9\" cy=\"133.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"191.1\" cy=\"135.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"194.4\" cy=\"137.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"197.6\" cy=\"138.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"200.8\" cy=\"140.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"204.1\" cy=\"142.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"207.3\" cy=\"144.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"210.5\" cy=\"146.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"213.8\" cy=\"148.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"217.0\" cy=\"150.8\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"220.3\" cy=\"153.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"223.5\" cy=\"155.2\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"226.7\" cy=\"157.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"230.0\" cy=\"160.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"233.2\" cy=\"162.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/></g></svg><figcaption dir=\"rtl\">الأزرق: الدالة الأصلية <code>sin(t)</code>. البرتقالي: التقريب الخطي <code>t</code>. الدوائر البنفسجية: تقريب تايلور بأربعة حدود. حدود العرض زي الكود.</figcaption></figure>\n<p>نمشي عليها سطر بسطر:</p>\n<ul><li><code>linspace(0, 2*pi, 100)</code> بتعمل 100 نقطة متساوية البعد من 0 لـ 2π.</li>\n<li><code>y1 = sin(t)</code> الدالة الحقيقية. <code>y2 = t</code> هو التقريب الخطي.</li>\n<li><code>y3</code> تقريب بأربعة حدود: t − t³/6 + t⁵/120 − t⁷/5040 (والمقامات 3! و 5! و 7!). لاحظ استخدام <code>.^</code> لأنو t متجه، والرفع للأس لازم يكون عنصر بعنصر.</li>\n<li><code>plot</code> بتاخد تلاتة أزواج في أمر واحد: (t, y1) من غير style فيطلع الخط الافتراضي، (t, y2) بخط مصمت '-'، و (t, y3) بعلامات دوائر 'o' من غير خط.</li>\n<li><code>axis([0 5 -1 5])</code> بتحدد الحدود: x من 0 لـ 5 و y من −1 لـ 5، بالترتيب [xmin xmax ymin ymax]. ولأنو t بتوصل لـ 6.28، الرسمة بتتقصّ عند 5.</li>\n<li><code>xlabel</code> و <code>ylabel</code> و <code>title</code> بيكتبوا اسم محور x واسم محور y وعنوان الرسمة. النص بين علامتي تنصيص.</li></ul>\n<p>في الرسمة الناتجة، التقريب الأربعة حدود بيلزق على sin(t) في أول الرسمة وبعدين بيبتدي يبعد، بينما التقريب الخطي بيبعد من بدري.</p>\n<h3>11. دوال الرسم المتخصصة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Table 1.29)</bdi></h3>\n<p>الجدول 1.29 بيسرد دوال لرسم بيانات x-y. ما محتاج تحفظ كل واحدة بالتفصيل، لكن اعرف الاسم والوظيفة:</p>\n<ul><li><code>area</code> رسم مساحة مملوءة. <code>bar</code> أعمدة رأسية. <code>barh</code> أعمدة أفقية.</li>\n<li><code>comet</code> رسم متحرك (animated). <code>compass</code> أسهم للأعداد المركبة. <code>feather</code> رسم ريشة.</li>\n<li><code>contour</code> خطوط كنتور. <code>contourf</code> كنتور مملوء.</li>\n<li><code>errorbar</code> رسم مع أشرطة الخطأ. <code>fill</code> مضلعات مملوءة بلون محدد. <code>fplot</code> رسم دالة بمتغير واحد.</li>\n<li><code>hist</code> هستوجرام. <code>rose</code> هستوجرام زاوي. <code>pareto</code> رسم باريتو. <code>pie</code> دائرة نسب.</li>\n<li><code>loglog</code> مقياس لوغاريتمي على x و y معاً. <code>semilogx</code> لوغاريتمي على x بس. <code>semilogy</code> لوغاريتمي على y بس.</li>\n<li><code>pcolor</code> رسم ألوان زائف للمصفوفة. <code>plotmatrix</code> مصفوفة نقاط انتشار. <code>scatter</code> نقاط منفصلة.</li>\n<li><code>plotyy</code> أمر قديم لرسم محورين y. في الكود الجديد استخدم <code>yyaxis left</code> قبل المنحنى الأول و<code>yyaxis right</code> قبل التاني. <code>polar</code> إحداثيات قطبية. <code>quiver</code> مجالات المتجهات.</li>\n<li><code>stairs</code> رسم درجات. <code>stem</code> رسم ساق ودايرة للبيانات المتقطعة.</li></ul>\n<p>طريقة تحفظ: اربط الاسم بالمعنى. stem = ساق، pie = فطيرة، polar = قطبي، stairs = سلالم، loglog = لوغاريتم مرتين.</p>\n<h3>12. ملخص المحاضرة <bdi dir=\"ltr\" lang=\"en\" class=\"lesson-heading-gloss\">(Summary)</bdi></h3>\n<ul><li><strong>tril</strong> يحتفظ بالقطر وما تحتو، <strong>triu</strong> بالقطر وما فوقو.</li>\n<li><strong>flipud</strong> يقلب الصفوف، <strong>fliplr</strong> يقلب الأعمدة.</li>\n<li><strong>inv</strong> معكوس لمصفوفة مربعة غير شاذة. <strong>find</strong> بترجّع مواقع (عمود بعد عمود).</li>\n<li>AX = B بنحلو بـ <code>inv(A)*B</code> أو <code>A\\B</code>، ونتأكد بـ <code>A*x</code>.</li>\n<li><code>plot(x, y, 'style')</code> والـ style لون + خط + علامة. وبعدو axis و xlabel و ylabel و title.</li>\n<li>الجدول 1.29 فيه دوال الرسم المتخصصة: bar, pie, stem, stairs, loglog, polar وغيرها.</li></ul><h3>مثال: مصفوفة شاذة ونظام غير متّسق</h3><p>المعادلة التانية طرفها الأيسر ضعف الأولى. لو الأولى بتساوي 3، التانية لازم تساوي 6. القيمة 7 بتخلي النظام بدون حل دقيق. قارن رتبة المعاملات مع رتبة المصفوفة الموسّعة:</p><div class=\"code\" dir=\"ltr\" lang=\"en\">A = [1 2; 2 4];\nb = [3; 7];\nrank(A)        % 1\nrank([A b])    % 2</div><p>لو كانت القيمة 6 بدل 7، الرتب تتساوى عند 1 ويكون في حلول كتيرة، ما حل واحد. تحذير القسمة اليسارية للمصفوفة الشاذة ما معناهو إنو الناتج حل دقيق.</p>",
  questions: [
  {
    "cat": "syntax",
    "q": "The function ________ returns the upper triangular part of a matrix.",
    "options": [
      "`tril()`",
      "`inv()`",
      "`flipud()`",
      "`triu()`"
    ],
    "answer": 3,
    "ar": "triu هي upper triangle: بتحتفظ بالقطر وما فوقو وتصفّر ما تحتو."
  },
  {
    "cat": "syntax",
    "q": "The function ________ returns the lower triangular part of a matrix.",
    "options": [
      "`find()`",
      "`tril()`",
      "`triu()`",
      "`fliplr()`"
    ],
    "answer": 1,
    "ar": "tril هي lower triangle: بتحتفظ بالقطر وما تحتو وتصفّر ما فوقو."
  },
  {
    "cat": "syntax",
    "q": "Which function reverses the order of the rows of a matrix (flips it upside down)?",
    "options": [
      "`flipud()`",
      "`fliplr()`",
      "`triu()`",
      "`inv()`"
    ],
    "answer": 0,
    "ar": "ud يعني up-down، فالصفوف بتتقلب من فوق لتحت."
  },
  {
    "cat": "syntax",
    "q": "Which function reverses the order of the columns of a matrix (flips it left to right)?",
    "options": [
      "`fliplr()`",
      "`flipud()`",
      "`tril()`",
      "`find()`"
    ],
    "answer": 0,
    "ar": "lr يعني left-right، فالأعمدة بتتقلب من اليمين للشمال."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `tril(a)`?",
    "options": [
      "`[1 2 3; 0 5 6; 0 0 9]`",
      "`[0 0 0; 4 0 0; 7 8 0]`",
      "`[1 0 0; 4 5 0; 7 8 9]`",
      "`[1 2 3; 4 5 0; 7 0 0]`"
    ],
    "answer": 2,
    "ar": "tril بتخلّي القطر وما تحتو وتصفّر ما فوقو."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `triu(a)`?",
    "options": [
      "`[0 2 3; 0 0 6; 0 0 0]`",
      "`[1 2 3; 4 5 6; 0 0 0]`",
      "`[1 0 0; 4 5 0; 7 8 9]`",
      "`[1 2 3; 0 5 6; 0 0 9]`"
    ],
    "answer": 3,
    "ar": "triu بتخلّي القطر وما فوقو وتصفّر ما تحتو."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `flipud(a)`?",
    "options": [
      "`[7 8 9; 4 5 6; 1 2 3]`",
      "`[9 8 7; 6 5 4; 3 2 1]`",
      "`[3 2 1; 6 5 4; 9 8 7]`",
      "`[1 4 7; 2 5 8; 3 6 9]`"
    ],
    "answer": 0,
    "ar": "الصفوف بتتقلب: الأخير [7 8 9] بقى الأول."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `fliplr(a)`?",
    "options": [
      "`[7 8 9; 4 5 6; 1 2 3]`",
      "`[3 2 1; 6 5 4; 9 8 7]`",
      "`[9 8 7; 6 5 4; 3 2 1]`",
      "`[1 4 7; 2 5 8; 3 6 9]`"
    ],
    "answer": 1,
    "ar": "الأعمدة بتتقلب: العمود الأخير [3;6;9] بقى الأول."
  },
  {"cat": "tf", "q": "For real `b = [2 7 4; 6 1 9]`, the commands `flipud(b)` and `fliplr(b)` produce the same matrix.", "options": ["True", "False"], "answer": 1, "ar": "flipud بتبدّل الصفوف، وfliplr بتبدّل ترتيب الأعمدة. القيم في أول خانة بعد القلب بتختلف."},
  {"cat": "tf", "q": "For a 2-by-2 matrix `B`, if `B*C` and `C*B` both equal `eye(2)`, then `C` is an inverse of `B`.", "options": ["True", "False"], "answer": 0, "ar": "دي خاصية المعكوس: حاصل الضرب في الاتجاهين بيدي مصفوفة الوحدة."},
  {
    "cat": "tf",
    "q": "The function `flipud()` interchanges the columns of a matrix from left to right.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. flipud بتقلب الصفوف (up-down). اللي بتقلب الأعمدة هي fliplr."
  },
  {
    "cat": "syntax",
    "q": "To find the inverse of a square matrix `b`, use ________.",
    "options": [
      "`inv(b)`",
      "`triu(b)`",
      "`flipud(b)`",
      "`b'`"
    ],
    "answer": 0,
    "ar": "inv(b) بترجّع معكوس المصفوفة المربعة غير الشاذة."
  },
  {
    "cat": "output",
    "q": "If `b = [2 3; 4 5]`, what is the output of `inv(b)`?",
    "options": [
      "`[2.5000 -1.5000; -2.0000 1.0000]`",
      "`[5 -3; -4 2]`",
      "`[0.5000 0.3333; 0.2500 0.2000]`",
      "`[-2.5000 1.5000; 2.0000 -1.0000]`"
    ],
    "answer": 3,
    "ar": "المحدد −2 والمعكوس (1/−2)×[5 −3; −4 2] = [−2.5 1.5; 2 −1]. الصيغة اللي بتديك مقلوب كل عنصر لوحدو (0.5 و0.3333...) غلط، لأن inv مش 1/x على العناصر."
  },
  {
    "cat": "syntax",
    "q": "Which function is used to find the indices of the elements of a matrix that satisfy a condition?",
    "options": [
      "`search()`",
      "`index()`",
      "`find()`",
      "`locate()`"
    ],
    "answer": 2,
    "ar": "find بترجّع مواقع (indices) العناصر اللي بتحقق الشرط."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `find(a>5)`?",
    "options": [
      "`[7 8 9]`",
      "`[1; 2; 3; 4]`",
      "`[7; 8; 6; 9]`",
      "`[3; 6; 8; 9]`"
    ],
    "answer": 3,
    "ar": "المواقع عمود بعد عمود. 7 في موقع 3، 8 في 6، 6 في 8، 9 في 9."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `find(a==5)`?",
    "options": [
      "`1`",
      "`[2 2]`",
      "`5`",
      "`2`"
    ],
    "answer": 2,
    "ar": "الترقيم عمود بعد عمود: 1، 4، 7، 2، 5. فالرقم 5 في الموقع الخامس."
  },
  {
    "cat": "output",
    "q": "If `a = [1 2 3; 4 5 6; 7 8 9]`, what is the output of `find(a>8)`?",
    "options": [
      "`9`",
      "`[7; 8; 9]`",
      "`[8; 9]`",
      "`3`"
    ],
    "answer": 0,
    "ar": "العنصر الوحيد الأكبر من 8 هو 9 وهو في الموقع 9."
  },
  {
    "cat": "tf",
    "q": "`find(a>5)` returns the values of the elements that are greater than 5.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. find بترجّع مواقع العناصر، مش قيمها."
  },
  {
    "cat": "tf",
    "q": "MATLAB numbers the elements of a matrix column by column, so `find` returns column-major indices.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. الترقيم بينزل العمود الأول وبعدين التاني وهكذا."
  },
  {
    "cat": "tf",
    "q": "The function `inv()` can be applied to any matrix, even a non-square one.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. inv للمصفوفة المربعة بس."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `inv([1 2 3; 4 5 6])`",
    "options": [
      "Error",
      "`[-2 1; 1.5 -0.5]`",
      "`[0 0 0; 0 0 0]`",
      "`[1 4; 2 5; 3 6]`"
    ],
    "answer": 0,
    "ar": "المصفوفة 2×3 مش مربعة، فـ inv بتطلع Error."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `A = [1 2; 3 4]; B = [1 2 3]; A\\B`",
    "options": [
      "`[0.5 1 1.5]`",
      "`[-2 1 0]`",
      "`[1 2 3]`",
      "Error"
    ],
    "answer": 3,
    "ar": "A عندها صفين و B عندها صف واحد، فالأبعاد ما بتتوافق وبتطلع Error."
  },
  {
    "cat": "concept",
    "q": "A system of simultaneous linear equations AX = B can be solved using two methods: matrix division and ________.",
    "options": [
      "Matrix transposition",
      "Matrix inversion",
      "Matrix flipping",
      "Matrix addition"
    ],
    "answer": 1,
    "ar": "المحاضرة بتقول طريقتين: القسمة (A\\B) والمعكوس (inv(A)*B)."
  },
  {"cat": "concept", "q": "The rows of `A` are dependent. Which conclusion is correct for the displayed `A*x = b`?", "options": ["It has one exact solution", "It has infinitely many exact solutions", "It has no exact solution", "It has no exact solution only when both entries of b are zero"], "answer": 2, "ar": "الصف الثاني من A ضعف الأول. لو في حل لازم العنصر الثاني من b يكون 6 بدل 7، فما في حل دقيق. rank(A)=1 لكن rank([A b])=2.", "code": "A = [1 2; 2 4];\nb = [3; 7];"},
  {
    "cat": "syntax",
    "q": "Which command solves AX = B by the matrix inversion method?",
    "options": [
      "`X = inv(B)*A`",
      "`X = inv(A)*B`",
      "`X = A*inv(B)`",
      "`X = inv(A)+B`"
    ],
    "answer": 1,
    "ar": "نضرب الطرفين في معكوس A من الشمال، فيبقى X = inv(A)*B."
  },
  {
    "cat": "syntax",
    "q": "Which command solves AX = B by the matrix division method?",
    "options": [
      "`X = B\\A`",
      "`X = A*B`",
      "`X = A/B`",
      "`X = A\\B`"
    ],
    "answer": 3,
    "ar": "A\\B هي القسمة اليسارية وبتحل AX = B. اتجاه الشرطة المايلة مهم."
  },
  {
    "cat": "concept",
    "q": "To solve AX = B by inversion we multiply both sides by A^-1. Since A^-1 · A = ________, we get X = A^-1 · B.",
    "options": [
      "The matrix A",
      "The matrix B",
      "The zero matrix",
      "The identity matrix I"
    ],
    "answer": 3,
    "ar": "A^-1 A = I و IX = X، فيبقى X = A^-1 B."
  },
  {
    "cat": "syntax",
    "q": "For problem E1.3, the matrix B is entered as ________.",
    "options": [
      "`B = (-5; 7; 10);`",
      "`B = [-5; 7; 10];`",
      "`B = [-5 7 10];`",
      "`B = [-5, 7, 10];`"
    ],
    "answer": 1,
    "ar": "الفاصلة المنقوطة بين القيم بتعمل صفوف جديدة، فالنتيجة عمود 3×1."
  },
  {
    "cat": "syntax",
    "q": "For problem E1.3 (x2 - 3x3 = -5, 2x1 + 3x2 - x3 = 7, 4x1 + 5x2 - 2x3 = 10), the coefficient matrix is entered as ________.",
    "options": [
      "`A = [1 -3; 3 -1; 5 -2];`",
      "`A = [0 2 4; 1 3 5; -3 -1 -2];`",
      "`A = [2 3 -1; 4 5 -2; 0 1 -3];`",
      "`A = [0 1 -3; 2 3 -1; 4 5 -2];`"
    ],
    "answer": 3,
    "ar": "كل معادلة صف، والمعادلة الأولى ما فيها x1 فمعاملو صفر. المصفوفة المنقولة (transpose) غلط لأن كل معادلة لازم تكون صف مش عمود."
  },
  {
    "cat": "output",
    "q": "For the equations x2 - 3x3 = -5, 2x1 + 3x2 - x3 = 7 and 4x1 + 5x2 - 2x3 = 10, what is the solution `x`?",
    "options": [
      "`x = [-5; 7; 10]`",
      "`x = [-1; 4; 3]`",
      "`x = [-1; 3; 4]`",
      "`x = [1; 4; 3]`"
    ],
    "answer": 1,
    "ar": "من المحاضرة: x1 = −1 و x2 = 4 و x3 = 3."
  },
  {
    "cat": "output",
    "q": "In problem E1.3, after `x = A\\B`, what is the output of `check = A*x`?",
    "options": [
      "`[1; 1; 1]`",
      "`[-5; 7; 10]`",
      "`[-1; 4; 3]`",
      "`[0; 0; 0]`"
    ],
    "answer": 1,
    "ar": "لو الحل صح، A*x لازم يرجّع B، يعني [−5; 7; 10]."
  },
  {
    "cat": "output",
    "q": "Solve 3x + y = 5 and 2x + 3y = 7 using `A = [3 1; 2 3]; B = [5; 7]; x = A\\B`. What is `x` (format short)?",
    "options": [
      "`[1.1429; 1.5714]`",
      "`[1.5714; 1.1429]`",
      "`[2; 1]`",
      "`[1; 2]`"
    ],
    "answer": 0,
    "ar": "من المعادلة الأولى y = 5 − 3x، نعوّض في التانية: 2x + 15 − 9x = 7 يعني x = 8/7 = 1.1429 و y = 11/7 = 1.5714."
  },
  {
    "cat": "tf",
    "q": "The matrix inversion method can be used when the coefficient matrix A is singular.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. المصفوفة الشاذة ما عندها معكوس."
  },
  {
    "cat": "tf",
    "q": "In `X = A\\B`, the backslash is the left matrix division operator.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. A\\B قسمة يسارية وبتحل AX = B."
  },
  {
    "cat": "tf",
    "q": "`check = A*x` should return the matrix B if the solution x is correct.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. A*x = B للحل الصحيح."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `A = [0 1 -3; 2 3 -1; 4 5 -2]; B = [-5 7 10]; x = A\\B`",
    "options": [
      "`x = [0; 0; 0]`",
      "`x = [-1 4 3]`",
      "Error",
      "`x = [-1; 4; 3]`"
    ],
    "answer": 2,
    "ar": "B اتكتب كصف 1×3 بدل عمود 3×1، فالأبعاد ما بتتوافق وبتطلع Error."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `A = [1 2 3; 4 5 6; 7 8 10]; B = [1; 2; 3]; x = A/B`",
    "options": [
      "`x = [0; 0; 1]`",
      "Error",
      "`x = 1`",
      "`x = [1; 2; 3]`"
    ],
    "answer": 1,
    "ar": "/ هي القسمة اليمنى، و A عندها 3 أعمدة بينما B عمود واحد، فالأبعاد ما بتتوافق وبتطلع Error. نظام AX = B بياخد A\\B."
  },
  {
    "cat": "syntax",
    "q": "The basic command for producing a simple 2-D plot is ________.",
    "options": [
      "`legend()`",
      "`plot()`",
      "`plot3()`",
      "`display()`"
    ],
    "answer": 1,
    "ar": "plot(x values, y values, 'style option') هو الأمر الأساسي للرسم ثنائي الأبعاد."
  },
  {
    "cat": "concept",
    "q": "In `plot(x values, y values, 'style option')`, x values and y values are ________.",
    "options": [
      "Scalars only",
      "Strings that name the axes",
      "The color and the line style",
      "Vectors containing the x- and y-coordinates of the points"
    ],
    "answer": 3,
    "ar": "x values و y values متجهات فيها إحداثيات x و y للنقاط."
  },
  {
    "cat": "concept",
    "q": "The style option in the `plot` command is ________.",
    "options": [
      "An optional argument that specifies the color, line-style and point-marker style",
      "An optional argument that specifies the title of the plot",
      "A required argument that specifies the axis limits",
      "A required argument that specifies the number of points"
    ],
    "answer": 0,
    "ar": "الـ style option اختياري، وبيحدد اللون ونوع الخط وشكل العلامة."
  },
  {
    "cat": "concept",
    "q": "MATLAB graphics commands can be used to create ________.",
    "options": [
      "Basic 2-D plots, overlay plots, specialized 2-D plots, 3-D plots, and mesh and surface plots",
      "Only basic 2-D plots",
      "Only text output, with no graphics",
      "Only 3-D plots"
    ],
    "answer": 0,
    "ar": "المحاضرة بتقول إنو ماتلاب فيه أوامر لرسم 2-D أساسي، رسم فوق بعض، رسومات 2-D متخصصة، 3-D، ورسم mesh و surface."
  },
  {
    "cat": "concept",
    "q": "Two ordinary `plot` calls are made on the same axes with no `hold on`. What normally happens after the second call?",
    "options": [
      "Only the second line remains",
      "Both lines remain on the same axes",
      "Both lines move into separate figures",
      "The second line appears as points only"
    ],
    "answer": 0,
    "ar": "افتراضياً plot التاني بيستبدل الرسم الموجود في المحور. استخدم hold on لو عايز الخطين مع بعض."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the color letter `k` stands for ________.",
    "options": [
      "Black",
      "Yellow",
      "White",
      "Blue"
    ],
    "answer": 0,
    "ar": "k هو الأسود. الأزرق هو b."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the letters `y`, `m` and `c` stand for ________ respectively.",
    "options": [
      "Yellow, magenta, cyan",
      "Yellow, magenta, red",
      "Yellow, black, cyan",
      "White, magenta, cyan"
    ],
    "answer": 0,
    "ar": "y أصفر، m أرجواني (magenta)، c سماوي (cyan)."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the letters `g`, `b` and `w` stand for ________ respectively.",
    "options": [
      "Green, black, white",
      "Green, blue, yellow",
      "Gray, blue, white",
      "Green, blue, white"
    ],
    "answer": 3,
    "ar": "g أخضر، b أزرق، w أبيض."
  },
  {
    "cat": "concept",
    "q": "A four-element vector of x-coordinates is paired with a four-element vector of y-coordinates. If the plot is a connected line with no markers, how many segments connect adjacent samples?",
    "options": [
      "Four",
      "Three",
      "Two",
      "One"
    ],
    "answer": 1,
    "ar": "في 4 عينات مرتبة، القطع المستقيمة بين العينات المتجاورة عددها 3."
  },
  {
    "cat": "concept",
    "q": "The line-style option `:` produces a ________.",
    "options": [
      "Solid line",
      "Dotted line",
      "Dash-dot line",
      "Dashed line"
    ],
    "answer": 1,
    "ar": ": منقّط (dotted)."
  },
  {
    "cat": "concept",
    "q": "The line-style option `-.` produces a ________.",
    "options": [
      "Dash-dot line",
      "Dotted line",
      "Solid line",
      "Dashed line"
    ],
    "answer": 0,
    "ar": "-. شرطة ونقطة (dash-dot)."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the marker `o` is a ________.",
    "options": [
      "Circle",
      "Point",
      "Square",
      "Plus sign"
    ],
    "answer": 0,
    "ar": "o دايرة. العلامة + هي plus sign و s هي المربع."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the marker `^` is a ________.",
    "options": [
      "Up triangle",
      "X-mark",
      "Square",
      "Diamond"
    ],
    "answer": 0,
    "ar": "^ مثلث لفوق (up triangle)."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the marker `s` is a ________.",
    "options": [
      "Asterisk",
      "Diamond",
      "Circle",
      "Square"
    ],
    "answer": 3,
    "ar": "s مربع (square). الماسة (diamond) هي d."
  },
  {
    "cat": "concept",
    "q": "In the plot style option, the markers `+`, `*` and `x` are ________ respectively.",
    "options": [
      "Asterisk, plus sign, x-mark",
      "Plus sign, asterisk, diamond",
      "Plus sign, point, x-mark",
      "Plus sign, asterisk, x-mark"
    ],
    "answer": 3,
    "ar": "+ علامة زائد، * نجمة، x علامة ضرب."
  },
  {
    "cat": "output",
    "q": "What does `plot(x, y, 'g:s')` draw?",
    "options": [
      "A green dashed line with circle markers",
      "A dotted line with green stars",
      "A green solid line with square markers",
      "A green dotted line with square markers"
    ],
    "answer": 3,
    "ar": "g أخضر، : منقّط، s مربع."
  },
  {
    "cat": "output",
    "q": "What appears if `plot(x,y)` is followed by `grid on` and then `grid off` without drawing again?",
    "options": [
      "The curve disappears when the grid is switched off",
      "The axes are redrawn on a separate figure",
      "Only the grid remains and the plotted line is hidden",
      "The curve stays and the grid lines disappear"
    ],
    "answer": 3,
    "ar": "grid off بتشيل خطوط الشبكة فقط، ما خط البيانات."
  },
  {
    "cat": "output",
    "q": "What does `plot(x, y, 'k-.')` draw?",
    "options": [
      "A black dashed line",
      "A blue dash-dot line",
      "A black dotted line",
      "A black dash-dot line"
    ],
    "answer": 3,
    "ar": "k أسود و -. شرطة ونقطة."
  },
  {
    "cat": "tf",
    "q": "The color code `b` stands for black in a plot style option.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. b هي الأزرق (blue). الأسود هو k."
  },
  {
    "cat": "tf",
    "q": "The color code `w` stands for white.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. w أبيض."
  },
  {
    "cat": "tf",
    "q": "The marker `d` draws diamonds.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "ar": "صح. d معيّن (diamond)."
  },
  {
    "cat": "tf",
    "q": "The line style `--` draws a dotted line.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "ar": "غلط. -- متقطع (dashed). المنقّط هو :."
  },
  {
    "cat": "concept",
    "q": "The command `t = linspace(0, 2*pi, 100)` generates ________.",
    "options": [
      "100 points equally spaced between 0 and 100",
      "100 points equally spaced between 0 and 2π",
      "2 points between 0 and 100",
      "A step of 2π starting from 0"
    ],
    "answer": 1,
    "ar": "linspace(بداية، نهاية، عدد النقاط): 100 نقطة متساوية من 0 لـ 2π."
  },
  {
    "cat": "syntax",
    "q": "Which command sets the x-axis from 0 to 5 and the y-axis from -1 to 5?",
    "options": [
      "`axis([0 -1 5 5])`",
      "`axis([0 5 -1 5])`",
      "`axis(0, 5, -1, 5)`",
      "`axis[0 5 -1 5]`"
    ],
    "answer": 1,
    "ar": "الترتيب [xmin xmax ymin ymax] داخل متجه بين أقواس مربعة وبين قوسين دائريين."
  },
  {
    "cat": "syntax",
    "q": "To label the horizontal axis with the text t, use ________.",
    "options": [
      "`xlabel('t')`",
      "`label('t')`",
      "`title('t')`",
      "`ylabel('t')`"
    ],
    "answer": 0,
    "ar": "xlabel لمحور x و ylabel لمحور y."
  },
  {
    "cat": "syntax",
    "q": "To label the vertical axis with the text sin(t) approximation, use ________.",
    "options": [
      "`axis('sin(t) approximation')`",
      "`title('sin(t) approximation')`",
      "`ylabel('sin(t) approximation')`",
      "`xlabel('sin(t) approximation')`"
    ],
    "answer": 2,
    "ar": "ylabel لمحور y الرأسي."
  },
  {
    "cat": "syntax",
    "q": "To write the text sin(t) function at the top of a plot, use ________.",
    "options": [
      "`ylabel('sin(t) function')`",
      "`title('sin(t) function')`",
      "`axis('sin(t) function')`",
      "`xlabel('sin(t) function')`"
    ],
    "answer": 1,
    "ar": "title بتكتب عنوان الرسمة."
  },
  {
    "cat": "concept",
    "q": "In `plot(t, y1, t, y2, '-', t, y3, 'o')`, the number of curves plotted is ________.",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "answer": 1,
    "ar": "في ثلاث أزواج (t,y1) و (t,y2) و (t,y3)."
  },
  {"cat": "concept", "q": "On the plotted curves, compare the approximations at t = 3 with the exact sine. Which statement is supported?", "options": ["The straight line is closer to the exact sine", "The four-term Taylor markers are closer to the exact sine", "Both approximations have exactly the same error", "The straight line lies below the exact sine"], "answer": 1, "ar": "عند t=3 الدوائر البنفسجية أقرب للخط الأزرق من الخط المستقيم البرتقالي. نقيس القرب بالمسافة الرأسية عند نفس t.", "diagram": "<figure class=\"m3-taylor-figure\"><svg viewBox=\"0 0 320 190\" direction=\"ltr\" role=\"img\" aria-label=\"Sine and two approximations\"><defs><clipPath id=\"m3-question-taylor-clip\"><rect x=\"39\" y=\"18\" width=\"255\" height=\"144\"/></clipPath></defs><g stroke=\"#ddd6c4\" stroke-width=\"1\"><path d=\"M39 18v144\"/><path d=\"M90 18v144\"/><path d=\"M141 18v144\"/><path d=\"M192 18v144\"/><path d=\"M243 18v144\"/><path d=\"M294 18v144\"/><path d=\"M39 162h255\"/><path d=\"M39 138h255\"/><path d=\"M39 114h255\"/><path d=\"M39 90h255\"/><path d=\"M39 66h255\"/><path d=\"M39 42h255\"/><path d=\"M39 18h255\"/></g><path d=\"M39 18v144h255\" fill=\"none\" stroke=\"#494334\"/><g fill=\"#302a20\" font-size=\"14\" font-family=\"system-ui,sans-serif\"><text x=\"39\" y=\"180\" text-anchor=\"middle\">0</text><text x=\"90\" y=\"180\" text-anchor=\"middle\">1</text><text x=\"141\" y=\"180\" text-anchor=\"middle\">2</text><text x=\"192\" y=\"180\" text-anchor=\"middle\">3</text><text x=\"243\" y=\"180\" text-anchor=\"middle\">4</text><text x=\"294\" y=\"180\" text-anchor=\"middle\">5</text><text x=\"30\" y=\"166\" text-anchor=\"end\">-1</text><text x=\"30\" y=\"142\" text-anchor=\"end\">0</text><text x=\"30\" y=\"118\" text-anchor=\"end\">1</text><text x=\"30\" y=\"94\" text-anchor=\"end\">2</text><text x=\"30\" y=\"70\" text-anchor=\"end\">3</text><text x=\"30\" y=\"46\" text-anchor=\"end\">4</text><text x=\"30\" y=\"22\" text-anchor=\"end\">5</text><text x=\"307\" y=\"180\">t</text></g><g fill=\"none\" clip-path=\"url(#m3-question-taylor-clip)\"><polyline points=\"39.0,138.0 42.2,136.5 45.5,135.0 48.7,133.5 51.9,132.0 55.2,130.5 58.4,129.1 61.7,127.7 64.9,126.3 68.1,125.0 71.4,123.8 74.6,122.6 77.8,121.4 81.1,120.4 84.3,119.4 87.6,118.5 90.8,117.6 94.0,116.8 97.3,116.2 100.5,115.6 103.7,115.1 107.0,114.7 110.2,114.4 113.4,114.1 116.7,114.0 119.9,114.0 123.2,114.1 126.4,114.2 129.6,114.5 132.9,114.9 136.1,115.3 139.3,115.9 142.6,116.5 145.8,117.2 149.1,118.0 152.3,118.9 155.5,119.9 158.8,120.9 162.0,122.0 165.2,123.2 168.5,124.4 171.7,125.7 174.9,127.0 178.2,128.4 181.4,129.8 184.7,131.2 187.9,132.7 191.1,134.2 194.4,135.7 197.6,137.2 200.8,138.8 204.1,140.3 207.3,141.8 210.5,143.3 213.8,144.8 217.0,146.2 220.3,147.6 223.5,149.0 226.7,150.3 230.0,151.6 233.2,152.8 236.4,154.0 239.7,155.1 242.9,156.1 246.2,157.1 249.4,158.0 252.6,158.8 255.9,159.5 259.1,160.1 262.3,160.7 265.6,161.1 268.8,161.5 272.0,161.8 275.3,161.9 278.5,162.0 281.8,162.0 285.0,161.9 288.2,161.6 291.5,161.3 294.7,160.9 297.9,160.4 301.2,159.8 304.4,159.2 307.7,158.4 310.9,157.5 314.1,156.6 317.4,155.6 320.6,154.6 323.8,153.4 327.1,152.2 330.3,151.0 333.5,149.7 336.8,148.3 340.0,146.9 343.3,145.5 346.5,144.0 349.7,142.5 353.0,141.0 356.2,139.5 359.4,138.0\" stroke=\"#21599a\" stroke-width=\"2.8\"/><polyline points=\"39.0,138.0 42.2,136.5 45.5,135.0 48.7,133.4 51.9,131.9 55.2,130.4 58.4,128.9 61.7,127.3 64.9,125.8 68.1,124.3 71.4,122.8 74.6,121.2 77.8,119.7 81.1,118.2 84.3,116.7 87.6,115.2 90.8,113.6 94.0,112.1 97.3,110.6 100.5,109.1 103.7,107.5 107.0,106.0 110.2,104.5 113.4,103.0 116.7,101.4 119.9,99.9 123.2,98.4 126.4,96.9 129.6,95.4 132.9,93.8 136.1,92.3 139.3,90.8 142.6,89.3 145.8,87.7 149.1,86.2 152.3,84.7 155.5,83.2 158.8,81.6 162.0,80.1 165.2,78.6 168.5,77.1 171.7,75.5 174.9,74.0 178.2,72.5 181.4,71.0 184.7,69.5 187.9,67.9 191.1,66.4 194.4,64.9 197.6,63.4 200.8,61.8 204.1,60.3 207.3,58.8 210.5,57.3 213.8,55.7 217.0,54.2 220.3,52.7 223.5,51.2 226.7,49.7 230.0,48.1 233.2,46.6 236.4,45.1 239.7,43.6 242.9,42.0 246.2,40.5 249.4,39.0 252.6,37.5 255.9,35.9 259.1,34.4 262.3,32.9 265.6,31.4 268.8,29.9 272.0,28.3 275.3,26.8 278.5,25.3 281.8,23.8 285.0,22.2 288.2,20.7 291.5,19.2 294.7,17.7 297.9,16.1 301.2,14.6 304.4,13.1 307.7,11.6 310.9,10.1 314.1,8.5 317.4,7.0 320.6,5.5 323.8,4.0 327.1,2.4 330.3,0.9 333.5,-0.6 336.8,-2.1 340.0,-3.7 343.3,-5.2 346.5,-6.7 349.7,-8.2 353.0,-9.8 356.2,-11.3 359.4,-12.8\" stroke=\"#a7511c\" stroke-width=\"2.8\"/><circle cx=\"39.0\" cy=\"138.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"42.2\" cy=\"136.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"45.5\" cy=\"135.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"48.7\" cy=\"133.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"51.9\" cy=\"132.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"55.2\" cy=\"130.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"58.4\" cy=\"129.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"61.7\" cy=\"127.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"64.9\" cy=\"126.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"68.1\" cy=\"125.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"71.4\" cy=\"123.8\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"74.6\" cy=\"122.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"77.8\" cy=\"121.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"81.1\" cy=\"120.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"84.3\" cy=\"119.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"87.6\" cy=\"118.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"90.8\" cy=\"117.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"94.0\" cy=\"116.8\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"97.3\" cy=\"116.2\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"100.5\" cy=\"115.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"103.7\" cy=\"115.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"107.0\" cy=\"114.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"110.2\" cy=\"114.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"113.4\" cy=\"114.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"116.7\" cy=\"114.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"119.9\" cy=\"114.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"123.2\" cy=\"114.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"126.4\" cy=\"114.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"129.6\" cy=\"114.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"132.9\" cy=\"114.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"136.1\" cy=\"115.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"139.3\" cy=\"115.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"142.6\" cy=\"116.5\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"145.8\" cy=\"117.3\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"149.1\" cy=\"118.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"152.3\" cy=\"119.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"155.5\" cy=\"120.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"158.8\" cy=\"121.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"162.0\" cy=\"122.2\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"165.2\" cy=\"123.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"168.5\" cy=\"124.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"171.7\" cy=\"126.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"174.9\" cy=\"127.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"178.2\" cy=\"128.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"181.4\" cy=\"130.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"184.7\" cy=\"132.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"187.9\" cy=\"133.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"191.1\" cy=\"135.4\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"194.4\" cy=\"137.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"197.6\" cy=\"138.9\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"200.8\" cy=\"140.7\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"204.1\" cy=\"142.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"207.3\" cy=\"144.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"210.5\" cy=\"146.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"213.8\" cy=\"148.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"217.0\" cy=\"150.8\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"220.3\" cy=\"153.0\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"223.5\" cy=\"155.2\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"226.7\" cy=\"157.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"230.0\" cy=\"160.1\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/><circle cx=\"233.2\" cy=\"162.6\" r=\"2.5\" stroke=\"#854278\" stroke-width=\"1.3\"/></g></svg><figcaption dir=\"ltr\" lang=\"en\">Blue: exact sine. Orange: linear approximation. Purple circles: four-term Taylor approximation.</figcaption></figure>"},
  {
    "cat": "concept",
    "q": "In the sin(t) program, `y2 = t` is called the ________ approximation of sin(t).",
    "options": [
      "4-term",
      "Quadratic",
      "Logarithmic",
      "Linear"
    ],
    "answer": 3,
    "ar": "في الرسمة اسمو Linear approximation. الأربعة حدود هو y3."
  },
  {
    "cat": "concept",
    "q": "In the sin(t) program, `y3 = t - (t.^3)/6 + (t.^5)/120 - (t.^7)/5040` is the ________ approximation of sin(t).",
    "options": [
      "Linear",
      "4-term",
      "Logarithmic",
      "2-term"
    ],
    "answer": 1,
    "ar": "y3 فيه أربعة حدود: t و t³ و t⁵ و t⁷."
  },
  {
    "cat": "syntax",
    "q": "To raise every element of the vector `t` to the power 3, we write ________.",
    "options": [
      "`t.^3`",
      "`t**3`",
      "`t^^3`",
      "`t^3`"
    ],
    "answer": 0,
    "ar": "النقطة قبل ^ بتخلّي الرفع للأس عنصر بعنصر."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `t = linspace(0, 2*pi, 100); y = t^3;`",
    "options": [
      "`y` becomes a vector of 100 cubes",
      "`y` becomes a 100x100 matrix",
      "`y = 0`",
      "Error"
    ],
    "answer": 3,
    "ar": "t متجه 1×100، و ^ لوحدها بتحاول ترفع مصفوفة لأس فبتطلع Error. الصحيح t.^3."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `plot([1 2 3], [4 5])`",
    "options": [
      "A plot with 5 points",
      "A plot with 2 points",
      "Error",
      "A plot with 3 points"
    ],
    "answer": 2,
    "ar": "المتجهين مختلفين في الطول (3 و 2) فبتطلع Error."
  },
  {
    "cat": "debug",
    "q": "What is the output of the following code? `axis[0 5 -1 5]`",
    "options": [
      "Prints 0 5 -1 5",
      "Error",
      "Opens a new figure window",
      "Sets the limits of the plot"
    ],
    "answer": 1,
    "ar": "axis دالة، فلازم قوسين دائريين: axis([0 5 -1 5]). من غيرهم بتطلع Error."
  },
  {
    "cat": "syntax",
    "q": "For `t = 0:4; q = [2 3 6 5 4]; area(t,q)`, which part of the graph is shaded?",
    "options": [
      "The region between q and the horizontal baseline",
      "The region above q up to the top of the axes",
      "One isolated vertical strip at each sample",
      "The region between t and the vertical axis"
    ],
    "answer": 0,
    "ar": "area بتلوّن المساحة بين منحنى q وخط الأساس y=0 افتراضياً.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "A report compares three machines using one upright rectangle per machine. Which call places heights 4, 8, and 6 over positions 1, 2, and 3?",
    "options": [
      "`area(1:3,[4 8 6])`",
      "`bar(1:3,[4 8 6])`",
      "`stem(1:3,[4 8 6])`",
      "`pie([4 8 6])`"
    ],
    "answer": 1,
    "ar": "bar بيرسم مستطيلات رأسية عند المواقع 1 و2 و3، وارتفاعها القيم المطلوبة.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "A chart of three departments needs long names along the vertical edge and values extending to the right. Which operation puts the data in that orientation?",
    "options": [
      "Use `bar([4 8 6])` and swap tick text",
      "Use `barh([4 8 6])` and label the y-ticks",
      "Use `hist([4 8 6])` and rename the bins",
      "Use `pareto([4 8 6])` and label the x-ticks"
    ],
    "answer": 1,
    "ar": "barh بخلي موقع الفئة على محور y، والقيمة طول أفقي على محور x.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "When `comet(t,x)` runs with ordered samples, what would you see that is different from `plot(t,x)`?",
    "options": [
      "An arrow starting at the origin for every sample",
      "A circle at each point with no path drawn",
      "A stationary line with changing axis labels",
      "A moving head that traces the path in sample order"
    ],
    "answer": 3,
    "ar": "comet بيعرض المسار بالتدريج، وفي رأس متحرك بتبعه النقاط بالترتيب.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "Where do the two arrows from `compass([3+4i, -2+1i])` end?",
    "options": [
      "At `(3,4)` and `(-2,1)`",
      "At `(4,3)` and `(1,-2)`",
      "At `(5,0)` and `(sqrt(5),0)`",
      "At `(3,0)` and `(-2,0)`"
    ],
    "answer": 0,
    "ar": "كل سهم يبدأ من الأصل، ونهايتو (الجزء الحقيقي، الجزء التخيلي).",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "On a contour map of temperature, what is true of all positions along the line labeled 20?",
    "options": [
      "They share the same x coordinate",
      "They are 20 units from the origin",
      "Their plotted temperature is 20",
      "They have the same y coordinate"
    ],
    "answer": 2,
    "ar": "خط الكنتور بيمر بنقاط قيمة Z فيها ثابتة. هنا درجة الحرارة على الخط 20.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "Starting with `contour(X,Y,Z,[10 20 30])`, which change colors the bands between levels and keeps the same requested levels?",
    "options": [
      "Use `contour` and change the line widths",
      "Use `pcolor(X,Y,Z)` with no level list",
      "Use `area(X,Y)` and pass the levels as y values",
      "Use `contourf(X,Y,Z,[10 20 30])`"
    ],
    "answer": 3,
    "ar": "contourf بتملأ المساحات بين مستويات الكنتور المطلوبة، بدل الخطوط فقط.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "In `errorbar(1:3,[10 12 9],[1 2 1])`, which interval is shown around the second measurement?",
    "options": [
      "10 to 14",
      "11 to 13",
      "12 to 14",
      "9 to 12"
    ],
    "answer": 0,
    "ar": "القيمة التانية 12 والخطأ المتناظر 2، فأطراف الشريط 12−2 و12+2.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "What differs between `feather([2 0],[0 1])` and a display of the same two vectors using `compass([2 1i])`?",
    "options": [
      "They start at the same locations in both plots",
      "Only the second plot can show a vertical arrow",
      "The feather arrows start at successive baseline positions",
      "The compass arrows are drawn tip-to-tail"
    ],
    "answer": 2,
    "ar": "feather بيرسم المتجهات من قواعد متتالية على خط أفقي. compass بيرسمها كلها من الأصل.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "A plate has vertices (0,0), (2,0), and (1,1). Which call paints its exact interior red?",
    "options": [
      "`fill([0 2 1],[0 0 1],'r')`",
      "`plot([0 2 1 0],[0 0 1 0],'r')`",
      "`scatter([0 2 1],[0 0 1],36,'r','filled')`",
      "`area([0 2],[0 1],'FaceColor','r')`"
    ],
    "answer": 0,
    "ar": "fill بيربط رؤوس المضلع ويقفل الشكل ويملأ داخل المثلث باللون المحدد.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "You have a formula `exp(-x.^2)` but no sampled x vector. Which call draws it over the full interval from −3 to 3?",
    "options": [
      "`plot([-3 3],exp(-[-3 3].^2))`",
      "`fplot(@(x) exp(-x.^2),[-3 3])`",
      "`fplot(@(x) exp(-x.^2),[0 3])`",
      "`plot(-3:3,exp(-(-3:3)))`"
    ],
    "answer": 1,
    "ar": "fplot بيختار نقاط على المجال ويقيّم الدالة. رسم الطرفين فقط ما بيوري شكل المنحنى بيناتهم.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "For samples `[1 2 2 2 3 3]`, what bar heights should bins `[0.5,1.5)`, `[1.5,2.5)`, `[2.5,3.5]` show?",
    "options": [
      "`[1 2 3]`",
      "`[1 6 6]`",
      "`[1 3 2]`",
      "`[1 4 6]`"
    ],
    "answer": 2,
    "ar": "الهستوجرام بيعد القراءات في كل فئة: واحد عند 1، تلاتة عند 2، واتنين عند 3.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "A plotted law is `y = 3*x.^2` for positive x. Which axis scaling turns this power law into a straight line?",
    "options": [
      "Logarithmic x and logarithmic y",
      "Logarithmic x and linear y",
      "Linear x and logarithmic y",
      "Linear x and linear y"
    ],
    "answer": 0,
    "ar": "بأخذ اللوغاريتم للطرفين: log(y)=log(3)+2*log(x). استخدم loglog عشان يظهر خط مستقيم.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "Fault counts `[7 20 3]` are plotted using `pareto`. Which first two bars bring the cumulative share to 90%?",
    "options": [
      "Only the cause with 20 faults",
      "The causes with 7 and 3 faults",
      "The causes with 20 and 7 faults",
      "The causes with 20 and 3 faults"
    ],
    "answer": 2,
    "ar": "باريتو بيرتّب تنازلي: 20 ثم 7 ثم 3. أول سببين مجموعهم 27 من 30، يعني 90%.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "A dense matrix stores a sampled surface. You want each patch to show the values through color, without contour lines or point pairs. Which call matches?",
    "options": [
      "`pcolor(Z)`",
      "`plotmatrix(Z)`",
      "`contour(Z)`",
      "`scatter(Z(:,1),Z(:,2))`"
    ],
    "answer": 0,
    "ar": "pcolor بعرض بيانات المصفوفة كسطح مسطّح ملوّن. plotmatrix بيقارن أعمدة، وcontour بيرسم خطوط مستويات.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "When the counts `[12 6 6]` are displayed with `pie`, how much of the circle belongs to the first category?",
    "options": [
      "Half",
      "One third",
      "One quarter",
      "Two thirds"
    ],
    "answer": 0,
    "ar": "المجموع 24، وأول فئة 12/24 = نصف الدايرة.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "An old script overlays temperature (0–100) and pressure (0–2) against the same time. Which change replaces `plotyy` while keeping both y scales?",
    "options": [
      "Use `subplot(2,1,1)` for temperature and `subplot(2,1,2)` for pressure",
      "Use `yyaxis left` before plotting temperature and `yyaxis right` before plotting pressure",
      "Use `hold on` and plot both series on the same y-axis",
      "Use `semilogy` for both series on the same y-axis"
    ],
    "answer": 1,
    "ar": "plotyy أمر قديم. yyaxis left وyyaxis right بيدّوك محورين رأسيين في نفس الرسم، مع محور زمن مشترك.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "A table is converted to a numeric matrix with one row per experiment and three columns: speed, load, and vibration. Which call gives pairwise scatter panels?",
    "options": [
      "`plotmatrix(A)`",
      "`scatter(A(:,1),A(:,2))`",
      "`pcolor(A)`",
      "`histogram(A(:,3))`"
    ],
    "answer": 0,
    "ar": "plotmatrix بيقارن أزواج الأعمدة في شبكة رسوم. scatter واحد بيقارن متغيرين بس.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "Which shape is traced when `theta` spans 0 to `2*pi`?\n`polarplot(theta,2*ones(size(theta)))`",
    "options": [
      "A straight radial ray of length 2",
      "A circle centered at the origin with radius 2",
      "A spiral starting at radius zero",
      "A circle centered at (2,0) through the origin"
    ],
    "answer": 1,
    "ar": "الزاوية بتلف لفة كاملة ونصف القطر ثابت 2، فالناتج دائرة حول الأصل.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "At one grid point, `U = 1` and `V = 0`. A call to `quiver(X,Y,U,V)` puts an arrow there. Which way does that arrow point?",
    "options": [
      "Up along y",
      "Down along y",
      "Right along x",
      "Left along x"
    ],
    "answer": 2,
    "ar": "مركبة x موجبة ومركبة y صفر، فالسهم يشير لليمين. التحجيم ممكن يغيّر الطول، ما الاتجاه هنا.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "A sensor logs wind headings. You want one sector for each 30° range, with the sector height showing the number of observations. Which call does that for degree values in `heading` from 0° up to but not including 360°?",
    "options": [
      "`polarhistogram(deg2rad(heading),0:pi/6:2*pi)`",
      "`polarplot(deg2rad(heading),ones(size(heading)))`",
      "`histogram(heading,12)`",
      "`compass(exp(1i*deg2rad(heading)))`"
    ],
    "answer": 0,
    "ar": "حوّل الزوايا للراديان وحدد حدود القطاعات كل π/6. polarhistogram بيعدّ القراءات في كل قطاع.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "You measured one (temperature, pressure) pair per trial. No line should imply a connection between trials. Which graph shows both values for every trial?",
    "options": [
      "`histogram(temperature)`",
      "`scatter(temperature,pressure)`",
      "`plot(temperature,pressure,'-')`",
      "`stem(pressure)`"
    ],
    "answer": 1,
    "ar": "scatter بيحط نقطة مستقلة لكل زوج قياسات من غير خط بينها.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "Values `10`, `100` and `1000` should be evenly spaced horizontally, while equal changes in y should stay evenly spaced vertically. Which axis setup does that?",
    "options": [
      "Linear x, logarithmic y (`semilogy`)",
      "Logarithmic x and y (`loglog`)",
      "Logarithmic x, linear y (`semilogx`)",
      "Linear x and y (`plot`)"
    ],
    "answer": 2,
    "ar": "المسافات المتساوية أفقياً هنا بين نسب ثابتة (كل مرة ×10)، فمحور x لوغاريتمي وy خطّي.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "concept",
    "q": "A positive signal decays exponentially as time increases. Which plot makes the exponential straight while keeping time ticks uniformly spaced?",
    "options": [
      "`semilogy(t,y)`",
      "`semilogx(t,y)`",
      "`loglog(t,y)`",
      "`plot(t,y)`"
    ],
    "answer": 0,
    "ar": "إذا y=A*exp(-k*t)، فـ log(y)=log(A)-k*t. بنخلي y لوغاريتمي والزمن خطّي.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "A controller holds its output constant from one sample time until the next, then jumps to the new level. Which call represents that hold?",
    "options": [
      "`bar(t,u)`",
      "`stairs(t,u)`",
      "`plot(t,u)`",
      "`stem(t,u)`"
    ],
    "answer": 1,
    "ar": "stairs بيرسم مستوى أفقي بين العينات وقفزة عند زمن العينة الجديدة.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "syntax",
    "q": "You need to show four discrete sequence samples as circles, each joined vertically to the zero baseline but not joined to the other samples. Which call works?",
    "options": [
      "`stairs(n,x)`",
      "`stem(n,x)`",
      "`plot(n,x,'o-')`",
      "`scatter(n,x)`"
    ],
    "answer": 1,
    "ar": "stem بيرسم كل عينة بعلامة وساق رأسية من خط الأساس، وما بيوصل العينات بخط.",
    "examTopic": "specialized-plots"
  },
  {
    "cat": "debug",
    "q": "An engineer wants voltage on the left axis and current on the right. The script runs `yyaxis left; plot(t,V); plot(t,I)`. What is the missing command immediately before the second `plot`?",
    "options": [
      "`hold off`",
      "`axis right`",
      "`yyaxis right`",
      "`ylabel('Current')`"
    ],
    "answer": 2,
    "ar": "الأمر yyaxis right بينقل الرسم التاني لمحور y اليمين. تسمية المحور أو إيقاف hold ما بغيّر المحور النشط."
  },
  {
    "cat": "output",
    "q": "For `x = 0:2; y = [1 3 2]; plot(x,y,'--'); axis([0 2 0 2]);` what happens to the sample at `x = 1`?",
    "options": [
      "Its value becomes 2 in the variable y",
      "It stays visible at y = 3 outside the axes",
      "Its position moves to x = 2",
      "The sample at y = 3 is clipped from view"
    ],
    "answer": 3,
    "ar": "axis بغيّر نافذة العرض بس. عند x=1 القيمة 3 أعلى من الحد 2، فتتقص من الرسم لكن y تفضل زي ما هي."
  }
],
  flashcards: [
  {
    "front": "tril and triu",
    "back": "tril(a) بتحتفظ بالقطر وما تحتو وتصفّر ما فوقو (lower). triu(a) بتحتفظ بالقطر وما فوقو وتصفّر ما تحتو (upper). مثلاً triu([1 2;3 4]) = [1 2;0 4]."
  },
  {
    "front": "flipud vs fliplr",
    "back": "flipud بتقلب الصفوف رأسياً (up-down) و fliplr بتقلب الأعمدة أفقياً (left-right). مثلاً fliplr([1 2;3 4]) = [2 1;4 3]."
  },
  {
    "front": "inv(b)",
    "back": "معكوس المصفوفة المربعة غير الشاذة. للمصفوفة b = [2 3;4 5] المحدد −2 والمعكوس [−2.5 1.5; 2 −1]. لو المحدد صفر ماتلاب بيحذّر ويرجّع Inf."
  },
  {
    "front": "find(a>5)",
    "back": "بترجّع مواقع العناصر اللي بتحقق الشرط، مش قيمها. الترقيم عمود بعد عمود. للمصفوفة 1..9 الناتج [3;6;8;9]."
  },
  {
    "front": "حل AX = B: طريقتين",
    "back": "النظام لازم يكون غير شاذ. طريقة المعكوس: X = inv(A)*B. طريقة القسمة: X = A\\B. والتأكد: check = A*x لازم يرجّع B."
  },
  {
    "front": "ليه X = inv(A)*B؟",
    "back": "AX = B، نضرب في A^-1 من الشمال: A^-1 A X = A^-1 B، و A^-1 A = I، فيبقى X = A^-1 B."
  },
  {
    "front": "مسألة E1.3",
    "back": "A = [0 1 -3; 2 3 -1; 4 5 -2] و B = [-5; 7; 10] (عمود). الحل x = [-1; 4; 3] بالطريقتين."
  },
  {
    "front": "plot(x, y, 'style')",
    "back": "x و y متجهات إحداثيات بنفس الطول. الـ style option اختياري وبين علامتي تنصيص وبيحدد اللون والخط والعلامة."
  },
  {
    "front": "ألوان الـ plot",
    "back": "y أصفر، m أرجواني، c سماوي، r أحمر، g أخضر، b أزرق، w أبيض، k أسود (b للأزرق مش للأسود)."
  },
  {
    "front": "خطوط وعلامات الـ plot",
    "back": "الخطوط: - مصمت، -- متقطع، : منقّط، -. شرطة ونقطة. العلامات: + o * x . ^ s d. مثلاً 'g:s' أخضر منقّط بمربعات."
  },
  {
    "front": "مسألة sin(t)",
    "back": "plot(t,y1,t,y2,'-',t,y3,'o') بترسم ثلاث منحنيات في أمر واحد. بعدها axis([xmin xmax ymin ymax]) ثم xlabel و ylabel و title. استخدم .^ لأنو t متجه."
  },
  {
    "front": "دوال الرسم المتخصصة (Table 1.29)",
    "back": "bar/barh أعمدة، pie دائرة، stem ساق، stairs درجات، hist هستوجرام، loglog/semilogx/semilogy لوغاريتمي، polar قطبي، compass أسهم مركبة، quiver مجال متجهات، plotyy محورين y، scatter نقاط منفصلة."
  }
]
};
