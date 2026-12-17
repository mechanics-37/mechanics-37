/* Lecture 1: Boiling and Condensation. Original questions; source mapping is in the review ledger. */
window.M37_HMT2_CONTENT = window.M37_HMT2_CONTENT || {};
window.M37_HMT2_CONTENT[1] = [
  {
    "exp": [
      "التبخر بيحصل عند سطح السائل الحر؛ لو الضغط الجزئي للبخار فوق السطح أقل من ضغط التشبع عند حرارة السطح، في تبخر صافي. الغليان على سخان بيبدأ لما حرارة السطح تسمح بتكوّن فقاعات بخار عند السطح الملامس للسائل.",
      "عندنا تصنيفين مستقلين. مصدر حركة السائل: طبيعي (Pool boiling) أو مفروض بمضخة مثلاً (Flow boiling). وحالة السائل بعيد من السخان: تحت التشبع (Subcooled boiling) أو عند التشبع (Saturated boiling).",
      "قارن حرارة جسم السائل مع <bdi dir=\"ltr\">T_sat</bdi> عند ضغط المسألة، ما مع 100°C تلقائياً. قارن حرارة الجدار مع <bdi dir=\"ltr\">T_sat</bdi> عشان تحدد فرق حرارة الغليان؛ راقب الفقاعات عشان تعرف لو بدأ الغليان فعلاً."
    ],
    "quiz": [
      {
        "id": "phase-pump",
        "q": "A pump moves water through a heated channel at a pressure for which T_sat = 120°C. The bulk liquid is at 112°C, the wall is at 135°C, and vapor bubbles form at the wall. Which description best fits?",
        "o": [
          "Saturated flow boiling; vapor bubbles grow throughout the bulk.",
          "Subcooled pool boiling; bubbles tend to collapse away from the wall.",
          "Subcooled flow boiling; bubbles tend to collapse away from the wall.",
          "Single-phase forced convection; no local boiling is possible."
        ],
        "a": 2,
        "w": "<p>المضخة هي الدليل على الغليان الجبري. الجدار أعلى من التشبع بـ <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">135</span> −<wbr> <wbr><span style=\"white-space:nowrap\">120</span> =<wbr> <wbr><span style=\"white-space:nowrap\">15</span> K</bdi> وفي فقاعات فعلاً، إذن حصل غليان عند الجدار.</p><p>جسم السائل أقل من التشبع بـ <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">120</span> −<wbr> <wbr><span style=\"white-space:nowrap\">112</span> =<wbr> <wbr><span style=\"white-space:nowrap\">8</span> K</bdi>، فالبخار في الفقاعات ممكن يتكثف بعيد من الجدار. سخونة الجدار ما معناها السائل الرئيسي وصل للتشبع.</p>",
        "kind": "concept"
      },
      {
        "id": "phase-interface",
        "q": "Water at 45°C stands in a shallow pan. Its free surface slowly recedes without bubbles. What change most directly reduces the driving force for this mass loss at unchanged surface temperature?",
        "o": [
          "Raise the water-vapor partial pressure in the air toward saturation.",
          "Raise the total air pressure while keeping the water-vapor partial pressure unchanged.",
          "Lower the water-vapor partial pressure in the air further.",
          "Reduce the pan bottom temperature without changing the surface conditions."
        ],
        "a": 0,
        "w": "<p>السائل قاعد ينقص من السطح الحر من غير فقاعات؛ دي حالة تبخر. القوى الدافعة هنا مرتبطة بالفرق بين ضغط تشبع الموية عند حرارة السطح والضغط الجزئي لبخار الموية في الهواء.</p><p>رفع الضغط الجزئي للبخار نحو التشبع بيقلل الفرق. تغيير الضغط الكلي براهو ما هو نفس تغيير الضغط الجزئي.</p>",
        "kind": "concept"
      },
      {
        "id": "phase-pool",
        "q": "At the measured pressure a liquid saturates at 88°C. Its well-mixed bulk is at 88°C and a heater at 98°C produces rising vapor bubbles. No pump or imposed stream is present. How should the boiling be classified?",
        "o": [
          "Subcooled pool boiling, because the liquid is cooler than the heater.",
          "Saturated flow boiling, because the liquid visibly moves.",
          "Subcooled flow boiling, because the wall is 10 K above the bulk.",
          "Saturated pool boiling, because the bulk is at saturation and the motion is not imposed."
        ],
        "a": 3,
        "w": "<p>عشان تحدد التشبع قارن حرارة السائل مع <bdi dir=\"ltr\">T_sat =<wbr> <wbr><span style=\"white-space:nowrap\">88</span>°C</bdi>، ما مع حرارة السخان. وبما إنهم متساويين فالغليان مشبع.</p><p>الحركة ناتجة من الحمل الطبيعي والفقاعات. وجود حركة بالعين ما بكفي نسميها Flow boiling؛ لازم يكون في تيار مفروض.</p>",
        "kind": "concept"
      }
    ],
    "extra": [
      {
        "id": "phase-change-mode",
        "q": "A pumped channel initially has wall boiling with its bulk liquid 12 K below saturation. At the same pressure the bulk reaches saturation while wall bubbles continue and the pump runs unchanged. Which label changes?",
        "o": [
          "Flow becomes pool but subcooled remains.",
          "Subcooled becomes saturated but flow remains.",
          "Both classifications change.",
          "Neither changes, since vapor was present at both times."
        ],
        "a": 1,
        "w": "<p>الضغط ثابت، فحرارة التشبع ثابتة. الدليل المتغيّر هو حرارة جسم السائل: كانت أقل من التشبع ووصلت ليهو.</p><p>المضخة لسه شغالة، فمصدر الحركة ما اتغيّر. ظهور الفقاعات ما بحدد وحده تصنيف مشبع أو تحت التشبع.</p>",
        "kind": "concept"
      }
    ],
    "extension": [
      {
        "id": "phase-pressure",
        "q": "A sealed vessel contains liquid at 103°C with a heated wall at 128°C. Raising the pressure changes the saturation temperature from 100°C to 120°C. If wall bubbles still form, what has changed in the liquid bulk?",
        "o": [
          "It is subcooled at the new pressure although the wall can still boil.",
          "It is necessarily saturated because the wall has bubbles.",
          "It is now above saturation because 103°C exceeds 100°C.",
          "Boiling cannot occur because the saturation temperature exceeds the bulk temperature."
        ],
        "a": 0,
        "w": "<p>الضغط الجديد غيّر حرارة التشبع إلى 120°C. جسم السائل عند 103°C أقل منها، لكن الجدار أعلى منها.</p><p>ظهور الفقاعات على الجدار ما بساوي وصول الجسم كله للتشبع. حد 100°C ما ثابت مع تغيّر الضغط.</p>",
        "kind": "concept"
      }
    ]
  },
  {
    "exp": [
      "في منحنى الغليان الحر المحور الأفقي <bdi dir=\"ltr\">ΔT =<wbr> T_s −<wbr> T_sat</bdi> والرأسي <bdi dir=\"ltr\">q″</bdi> (فيض الحرارة بوحدة W/m²). عند تسخين سطح مبلول: حمل طبيعي، بعده فقاعات منفصلة ثم تجمعات بخار في الغليان النووي، وبعدها نقطة الفيض الحرج CHF.",
      "بين CHF وقاع Leidenfrost يحصل الغليان الانتقالي: جزء من السطح مغطى ببخار عازل وجزء لسه بيتبلل. بعد القاع يتكون غشاء بخار مستقر؛ وجود الغشاء، ما مجرد تجاوز حرارة مثال معيّن، هو الفيصل.",
      "لو بتتحكم في القدرة، زيادة بسيطة فوق CHF ممكن تنط بحرارة الجدار للفرع الفيلمي وتعمل Burnout. لو بتتحكم في حرارة الجدار نفسها تقدر تمشي خلال الفرع الانتقالي. في التبريد من الفرع الفيلمي الانهيار وإعادة البلل قرب Leidenfrost ممكن ينزلوا حرارة الجدار فجأة."
    ],
    "quiz": [
      {
        "id": "curve-control",
        "q": "A measured pool-boiling curve has a peak C (ΔT = 32 K, q″ = 980 kW/m²), then a falling branch to a minimum D (ΔT = 95 K, q″ = 24 kW/m²), then a rising stable-film branch. A power-controlled heater initially operates just below C. If imposed flux rises above 980 kW/m², what is the immediate engineering concern?",
        "o": [
          "The wall may jump to a much hotter film-boiling state instead of following the falling branch.",
          "The wall temperature must fall along C–D until the flux matches the imposed power.",
          "At C the film ruptures and rewets the wall as it would on cooling through D.",
          "The wall stays in nucleate boiling because the minimum at D is below the applied flux."
        ],
        "a": 0,
        "w": "<p>النقطة C هي أكبر فيض يقدر يطلعو الفرع النووي في الحالة دي. فرع C–D كل نقاطو أقل من الفيض المفروض الجديد؛ ما بقدر يوازن القدرة دي.</p><p>المعدن يسخن لحد ما يصل فرع يقدر يصرف الفيض، أو يتلف قبل يصلو. C حد الغليان النووي، وD حد تاني على جهة الفيلم، ما نفس النقطة.</p>",
        "kind": "concept"
      },
      {
        "id": "curve-return",
        "q": "A power-controlled heater is initially on the stable film-boiling branch of a measured curve. The stable film branch ends at a minimum heat flux of 28 kW/m². Power is reduced until the flux drops below that minimum. What response is consistent with the boiling curve?",
        "o": [
          "The wall stays film-covered and retraces the branch through CHF with no temperature jump.",
          "The vapor film can collapse, the surface rewets, and wall temperature can drop abruptly.",
          "Vapor first forms at the heated surface; the wall must jump to a higher temperature.",
          "The minimum is an upper safety limit for nucleate boiling and marks burnout on heating."
        ],
        "a": 1,
        "w": "<p>الغشاء المستقر محتاج على الأقل الفيض عند القاع. لما الفيض ينزل تحته، مافي نقطة مستقرة للفيلم على الفرع ده.</p><p>بتحصل إعادة بلل وتنقص مقاومة انتقال الحرارة؛ عند نفس القدرة الصغيرة الجدار ما محتاج يفضل ساخن شديد. ما بنرجع بنفس المسار عبر CHF.</p>",
        "kind": "concept"
      },
      {
        "id": "curve-transition",
        "q": "On a temperature-controlled boiling test, raising wall superheat from 45 to 65 K reduces q″. Video shows wet patches alternating with vapor-covered patches on the heater. What physical interpretation fits both observations?",
        "o": [
          "Single-phase convection; the larger temperature difference stops buoyancy.",
          "Early nucleate boiling; generation of attached bubbles increases wetting as q″ falls.",
          "Transition boiling; more insulating vapor coverage reduces q″ despite the higher wall temperature.",
          "Stable film boiling; a continuous film has already covered the entire wall."
        ],
        "a": 2,
        "w": "<p>العامل الحاسم هو البلل المتقطع: الغشاء ما مستمر، لكن البخار بقى يغطي جزء أكبر من السطح. مقاومة البخار العالية ممكن تغلب أثر زيادة فرق الحرارة.</p><p>الغليان الفيلمي المستقر محتاج غشاء متصل، والغليان النووي ما بفسّر الميل السالب مع زيادة تغطية البخار بالطريقة دي.</p>",
        "kind": "concept"
      }
    ],
    "extra": [
      {
        "id": "curve-universal",
        "q": "At ΔT = 55 K a new fluid/heater pair gives a continuous, stable vapor blanket as independently observed. An old water curve had intermittent wetting at 55 K. Which classification should be used for the new pair?",
        "o": [
          "Transition boiling, because 55 K has the same meaning for every fluid.",
          "Natural convection, since a continuous film means no boiling.",
          "Nucleate boiling, because CHF is reached only at 100 K.",
          "Stable film boiling, because film continuity is observed and the old thresholds do not transfer."
        ],
        "a": 3,
        "w": "<p>55 K في المثال القديم وصف لنظام معيّن، ما حد عام. في الجهاز الجديد الملاحظة المباشرة بتقول إن الغشاء متصل ومستقر.</p><p>الغشاء المتقطع مع مناطق بتتبلل بيديك غليان انتقالي، أما هنا السطح معزول بغشاء مستمر.</p>",
        "kind": "concept"
      }
    ],
    "extension": [
      {
        "id": "curve-graph-peak",
        "q": "Read the original illustrative boiling curve. At what wall superheat and heat flux does the nucleate branch reach CHF?",
        "o": [
          "ΔT ≈ 40 K; q″ ≈ 800 kW/m²",
          "ΔT ≈ 100 K; q″ ≈ 100 kW/m²",
          "ΔT ≈ 40 K; q″ ≈ 400 kW/m²",
          "ΔT ≈ 120 K; q″ ≈ 800 kW/m²"
        ],
        "a": 0,
        "w": "<p>أعلى نقطة في الفرع النووي هي C. أسقطها على الأفقي لقراءة 40 K، وعلى الرأسي لقراءة 800 kW/m².</p><p>النقطة D قاع فرع الفيلم وليست CHF، حتى لو قدرت تقرأ نفس الوحدات على المحورين.</p>",
        "kind": "concept",
        "figure": "boiling-curve"
      },
      {
        "id": "curve-graph-branch",
        "q": "Read the original illustrative boiling curve. In a wall-temperature-controlled run, what happens between 40 K and roughly 100 K of wall superheat?",
        "o": [
          "Heat flux rises from 100 to 800 kW/m² as the curve returns to the nucleate branch.",
          "Heat flux falls from about 800 to 100 kW/m² through transition boiling.",
          "Heat flux remains at 800 kW/m² because the heater is power-controlled.",
          "The surface is already in stable film boiling throughout because vapor is present."
        ],
        "a": 1,
        "w": "<p>الانتقال على محور الحرارة من 40 إلى حوالي 100 K يمشي من C إلى D. على الرأسي الفيض بينزل من 800 إلى قرابة 100 kW/m².</p><p>ده الفرع الانتقالي في تجربة بتحكم في الحرارة. بعد قاع D يبدأ الفرع الفيلمي المستقر، ما مباشرة بعد C.</p>",
        "kind": "concept",
        "figure": "boiling-curve"
      },
      {
        "id": "curve-onset",
        "q": "A horizontal pool heater warms a stationary liquid. Initially rising plumes are observed with no bubbles. With a further increase in wall superheat, discrete bubbles repeatedly leave surface cavities. What changed?",
        "o": [
          "Natural convection gave way to nucleate boiling after bubble sites activated.",
          "Nucleate boiling gave way to mist flow inside a tube.",
          "A fully developed stable vapor film replaced an imposed liquid stream.",
          "Liquid heating changed to forced convection because buoyancy increased."
        ],
        "a": 0,
        "w": "<p>قبل الفقاعات نقل الحرارة بالحمل الطبيعي؛ الطفو يعمل تيارات من غير مضخة.</p><p>الفقاعات المنفصلة البتنبعث من تجاويف الجدار إشارة بداية الغليان النووي، ما غشاء مستمر وما غليان جبري.</p>",
        "kind": "concept"
      },
      {
        "id": "curve-graph-onset",
        "q": "On the plotted curve, consider tests at ΔT = 7 K, 20 K and 34 K. Which sequence is consistent with where those points lie relative to A and B?",
        "o": [
          "Single-phase natural convection; isolated nucleate bubbles; more vigorous nucleate boiling with vapor columns.",
          "Isolated bubbles; stable film; natural convection.",
          "Stable film; transition; isolated nucleate bubbles.",
          "Three points on the same single-phase natural-convection branch."
        ],
        "a": 0,
        "w": "<p>اقرأ موضع A قريب من 12 K وB قريب من 27 K. بالتالي 7 قبل A، و20 بين A وB، و34 بين B وC.</p><p>قبل A ما في فقاعات. بين A وB فقاعات منفصلة، وقرب C يزيد تكوّن البخار وتندمج الفقاعات في أعمدة. دا لسه غليان نووي، ما فيلم مستقر.</p>",
        "kind": "concept",
        "figure": "boiling-curve"
      },
      {
        "id": "curve-graph-return",
        "q": "After an imposed-power excursion above the top of the nucleate branch, this heater is on the high-superheat branch. On reducing power, where should the stable-film branch cease to exist on this chart, and what happens to wetting?",
        "o": [
          "Near 40 K at C; nucleate bubbles first appear and wall temperature rises.",
          "Near 100 K at D; film can collapse and the surface wets again.",
          "Near 120 K; the film must remain even below the minimum heat flux.",
          "Near 20 K; power control forces a continuous return along the transition branch."
        ],
        "a": 1,
        "w": "<p>اتبع الفرع اليمين نزولاً لحد أقل نقطة D. من المحور الأفقي دي حول 100 K؛ ما القمة C.</p><p>لو القدرة نزلت تحت الحد الأدنى للفيلم، الفرع المستقر ما بقدر يستمر. الجدار يرجع يتبلل وحرارتو ممكن تنزل بقفزة.</p>",
        "kind": "concept",
        "figure": "boiling-curve"
      },
      {
        "id": "curve-metastable",
        "q": "In a pool experiment with no imposed flow, the liquid next to a wall is slightly above local saturation but no bubbles are seen. Later, isolated bubbles leave cavities and the coefficient rises. Which explanation connects the observations?",
        "o": [
          "A slightly superheated layer can persist before nucleation; bubble-induced mixing and evaporation increase transfer after onset.",
          "Any positive wall superheat proves stable film; high h comes from the insulating vapor blanket.",
          "Pre-onset transfer is zero; h rises only because the fluid becomes turbulent mist.",
          "No bubbles prove the wall is below saturation; bubbles then show the liquid is moving under a pump."
        ],
        "a": 0,
        "w": "<p>الموية الملاصقة للجدار ممكن تفضل فوق التشبع شوية من غير ما تبدأ فقاعات؛ قبل البداية الحمل الطبيعي قائم.</p><p>لما المواقع تنشط، الفقاعات بتحرّك سائل وتجيبو ناحية الجدار، مع انتقال الحرارة بالتبخر. ما في غشاء مستمر في بداية الفرع النووي.</p>",
        "kind": "concept"
      }
    ]
  },
  {
    "exp": [
      "الغليان قبل ظهور الفقاعات ممكن يتحلل بعلاقات الحمل الطبيعي. بعد بداية الغليان النووي بنستخدم علاقة تجريبية زي Rohsenow؛ ثوابت <bdi dir=\"ltr\">C_sf</bdi> و<bdi dir=\"ltr\">n</bdi> لازم تناسب السائل والسطح. للخواص الثابتة العلاقة فيها <bdi dir=\"ltr\">q″ ∝ (ΔT)³</bdi>. ما بنمدّها للفرع الانتقالي أو الفيلمي.",
      "فيض CHF الأكبر للفرع النووي. في صيغة Kutateladze–Zuber المعامل <bdi dir=\"ltr\">C_cr</bdi> بيعتمد على الهندسة. الصيغة الكلاسيكية ما فيها معامل للسائل–السطح، لكن تغيير السطح بشكل هندسي ممكن يغيّر CHF المقاس. الضغط والخواص بتأثر؛ اتجاه العلاقة مع الضغط ما خطي على كل المدى.",
      "أقل فيض مستقر للغليان الفيلمي عند Leidenfrost؛ علاقة Zuber للصفيحة الأفقية الكبيرة تقدير تقريبي وقد يكون خطؤه كبير. الرمز على يسار معادلة سلايد 17 مطبوع q_max، لكن سياق السلايد والمنحنى يقصد <bdi dir=\"ltr\">q″_min</bdi>.",
      "في الغليان الفيلمي بناخد خواص البخار عند متوسط حرارة الجدار والتشبع. مع وجود إشعاع، وفق العلاقة التقريبية في المحاضرة <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_total ≈ q″_film +<wbr> ¾ q″_rad</bdi> احسب الإشعاع باستخدام Kelvin قبل ما تحكم عليه؛ الأثر بيعتمد على الانبعاثية ودرجات الحرارة المطلقة.",
      "الخشونة أو التجاويف بتزيد مواقع تكوّن الفقاعات؛ تحسين نقل الحرارة عند نفس حرارة الجدار مختلف من زيادة حد CHF. عشان تتحول من الفيض للقدرة استخدم <bdi dir=\"ltr\">Q̇ =<wbr> q″ A</bdi>، ومعدل التبخر لصافي حرارة بتدخل سائل مشبع من غير فواقد <bdi dir=\"ltr\">ṁ =<wbr> Q̇/<wbr>h_fg</bdi>."
    ],
    "quiz": [
      {
        "id": "pool-forward",
        "q": "A known nucleate-boiling surface has area 0.042 m² and wall temperature 109°C. Saturated water at 100°C on a mechanically polished stainless-steel surface: C_sf = 0.013, n = 1, μ_l = 0.282×10⁻³ Pa·s, h_fg = 2257 kJ/kg, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, σ = 0.0589 N/m, c_pl = 4217 J/(kg·K), Pr_l = 1.75 and g = 9.81 m/s². Neglect other losses. What heat rate and evaporation rate are closest?",
        "o": [
          "103 kW and 45.5 g/s",
          "4.31 kW and 0.00191 g/s",
          "4.31 kW and 1.91 g/s",
          "4.31 W and 1.91 g/s"
        ],
        "a": 2,
        "w": "<p>النمط معروف إنو نووي، وصفة السطح معطاة، فبنستخدم Rohsenow. فرق الحرارة <bdi dir=\"ltr\">ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">109</span> −<wbr> <wbr><span style=\"white-space:nowrap\">100</span> =<wbr> <wbr><span style=\"white-space:nowrap\">9</span> K</bdi>. نحول <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2257</span> kJ/<wbr>kg =<wbr> <wbr><span style=\"white-space:nowrap\">2.257×10⁶</span> J/<wbr>kg</bdi></p><p>المعامل الأول <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">K =<wbr> μ_l h_fg √(g(ρ_l−<wbr>ρ_v)/<wbr>σ) ≈ <wbr><span style=\"white-space:nowrap\">2.541×10⁵</span> W/<wbr>m²</bdi> النسبة داخل القوس <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">(<wbr><span style=\"white-space:nowrap\">4217</span><wbr><span style=\"white-space:nowrap\">×9</span>)/<wbr>(<wbr><span style=\"white-space:nowrap\">0.013</span><wbr><span style=\"white-space:nowrap\">×2257000</span><wbr><span style=\"white-space:nowrap\">×1.75</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.7392</span></bdi> بلا وحدات. إذن <bdi dir=\"ltr\">q″ =<wbr> K<wbr><span style=\"white-space:nowrap\">×0.7392</span>³ ≈ <wbr><span style=\"white-space:nowrap\">102632</span> W/<wbr>m²</bdi>.</p><p>القدرة <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> q″ A =<wbr> <wbr><span style=\"white-space:nowrap\">102632</span><wbr><span style=\"white-space:nowrap\">×0.042</span> ≈ <wbr><span style=\"white-space:nowrap\">4311</span> W</bdi> لسائل مشبع ومن غير فواقد، <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ṁ =<wbr> Q̇/<wbr>h_fg ≈ <wbr><span style=\"white-space:nowrap\">0.00191</span> kg/<wbr>s =<wbr> <wbr><span style=\"white-space:nowrap\">1.91</span> g/<wbr>s</bdi> <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">103</span> kW/<wbr>m²</bdi> فيض، ما قدرة الجهاز؛ لازم تضرب في المساحة.</p>",
        "kind": "calculation"
      },
      {
        "id": "pool-chf",
        "q": "A power-controlled cylindrical heater in saturated water has a dimensionless characteristic radius L* = 2.5. A supplied geometry table gives C_cr = 0.12 for this short cylinder for L* > 1.2 and 0.15 for a large horizontal plate. Use h_fg = 2257 kJ/kg, σ = 0.0589 N/m, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, and g = 9.81 m/s². An operating proposal imposes 1.10 MW/m². Which result follows from the classical CHF estimate?",
        "o": [
          "q″_CHF ≈ 1.27 MW/m²; the proposal is below it.",
          "q″_CHF ≈ 19.1 kW/m²; this is the nucleate maximum.",
          "q″_CHF ≈ 1.02 MW/m²; the proposal exceeds it.",
          "q″_CHF ≈ 1.02 kW/m²; the proposal exceeds it."
        ],
        "a": 2,
        "w": "<p>الهندسة أسطوانة و<bdi dir=\"ltr\">L* =<wbr> <wbr><span style=\"white-space:nowrap\">2.5</span> &gt; <wbr><span style=\"white-space:nowrap\">1.2</span></bdi>، فنختار <bdi dir=\"ltr\">C_cr =<wbr> <wbr><span style=\"white-space:nowrap\">0.12</span></bdi> من الجدول، ما 0.15 بتاع الصفيحة الكبيرة.</p><p>بعد تحويل <bdi dir=\"ltr\">h_fg</bdi> لجول لكل كيلوجرام: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_CHF =<wbr> <wbr><span style=\"white-space:nowrap\">0.12</span><wbr><span style=\"white-space:nowrap\">×2257000</span>×<wbr>[<wbr><span style=\"white-space:nowrap\">0.0589</span><wbr><span style=\"white-space:nowrap\">×9.81</span><wbr><span style=\"white-space:nowrap\">×0.60</span>²×<wbr>(<wbr><span style=\"white-space:nowrap\">957.9</span>−<wbr><wbr><span style=\"white-space:nowrap\">0.60</span>)]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">1.017×10⁶</span> W/<wbr>m²</bdi></p><p>المقترح <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">1.10</span> &gt; <wbr><span style=\"white-space:nowrap\">1.017</span> MW/<wbr>m²</bdi>، يعني أعلى من الحد المتوقع. أقل فيض الفيلم عند Leidenfrost ما بنستخدمو بديل لحد الفرع النووي.</p>",
        "kind": "calculation"
      },
      {
        "id": "pool-min",
        "q": "A large horizontal plate is initially in stable film boiling in saturated water. Use h_fg = 2257 kJ/kg, σ = 0.0589 N/m, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, and g = 9.81 m/s². Using the minimum-film-flux relation q″_min = 0.09ρ_v h_fg [σg(ρ_l−ρ_v)/(ρ_l+ρ_v)²]^(1/4), is steady film predicted at an imposed 15 kW/m² on cooling?",
        "o": [
          "Yes; the minimum is approximately 11.5 kW/m².",
          "No; q″_min is about 19.1 kW/m², above the imposed flux.",
          "Yes; a flux below 19.1 kW/m² sustains the film.",
          "No; the minimum is the same as the CHF, approximately 1.27 MW/m²."
        ],
        "a": 1,
        "w": "<p>دي بداية الانهيار من جهة الفيلم؛ بنحسب أقل فيض مستقر، ما أكبر فيض نووي. <bdi dir=\"ltr\">h_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2.257×10⁶</span> J/<wbr>kg</bdi>.</p><p>التعويض <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_min =<wbr> <wbr><span style=\"white-space:nowrap\">0.09</span><wbr><span style=\"white-space:nowrap\">×0.60</span><wbr><span style=\"white-space:nowrap\">×2257000</span>×<wbr>[<wbr><span style=\"white-space:nowrap\">0.0589</span><wbr><span style=\"white-space:nowrap\">×9.81</span><wbr><span style=\"white-space:nowrap\">×957.3</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">958.5</span>)²]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">19091</span> W/<wbr>m² =<wbr> <wbr><span style=\"white-space:nowrap\">19.1</span> kW/<wbr>m²</bdi></p><p>القيمة <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">15</span> &lt; <wbr><span style=\"white-space:nowrap\">19.1</span> kW/<wbr>m²</bdi>، فحسب التقدير الغشاء المستقر ما بيستمر. ده حد تقريبي خاص بفرضيات العلاقة، ما حد تصميم مضمون.</p>",
        "kind": "calculation"
      },
      {
        "id": "pool-film",
        "q": "A horizontal cylinder (D = 8.0 mm, heated length L = 0.45 m) is at 380°C in water saturating at 100°C. A continuous stable vapor film is observed. Use C_film = 0.62, ε = 0.72, g = 9.81 m/s², σ_SB = 5.67×10⁻⁸ W/(m²·K⁴), h_fg = 2257 kJ/kg, ρ_l = 958 kg/m³ and vapor-film properties k_v = 0.038 W/(m·K), ρ_v = 0.43 kg/m³, c_pv = 1980 J/(kg·K), μ_v = 1.85×10⁻⁵ Pa·s. Neglect end area and use q″_total = q″_film + ¾ q″_rad. What total heat rate is closest?",
        "o": [
          "666 W",
          "741 W",
          "723 W",
          "6.4 W"
        ],
        "a": 2,
        "w": "<p>الغشاء المستمر هو دليل النمط الفيلمي. الفرق بين السطح والتشبع 280 K والقطر 0.008 m. خواص البخار معطاة عند متوسط حرارة الفيلم 240°C.</p><p>نحسب الحرارة الكامنة المعدّلة وأجزاء علاقة الفيلم:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h′ =<wbr> h_fg +<wbr> <wbr><span style=\"white-space:nowrap\">0.4</span> c_pv ΔT</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h′ =<wbr> <wbr><span style=\"white-space:nowrap\">2257000</span> +<wbr> <wbr><span style=\"white-space:nowrap\">0.4</span>(<wbr><span style=\"white-space:nowrap\">1980</span>)(<wbr><span style=\"white-space:nowrap\">280</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h′ =<wbr> <wbr><span style=\"white-space:nowrap\">2478760</span> J/<wbr>kg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N =<wbr> g k_v³ ρ_v(ρ_l−<wbr>ρ_v)h′</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N ≈ <wbr><span style=\"white-space:nowrap\">5.49406×10⁵</span> (SI)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> μ_v D_tube ΔT</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> <wbr><span style=\"white-space:nowrap\">4.144×10⁻⁵</span> (SI)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_film =<wbr> <wbr><span style=\"white-space:nowrap\">0.62</span> (N/<wbr>D)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ΔT</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_film ≈ <wbr><span style=\"white-space:nowrap\">58.91</span> kW/<wbr>m²</bdi></p><p>نحوّل درجتي الحرارة إلى Kelvin قبل حساب القوة الرابعة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">T_s =<wbr> <wbr><span style=\"white-space:nowrap\">380</span> +<wbr> <wbr><span style=\"white-space:nowrap\">273.15</span> =<wbr> <wbr><span style=\"white-space:nowrap\">653.15</span> K</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">T_sat =<wbr> <wbr><span style=\"white-space:nowrap\">100</span> +<wbr> <wbr><span style=\"white-space:nowrap\">273.15</span> =<wbr> <wbr><span style=\"white-space:nowrap\">373.15</span> K</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">G =<wbr> T_s⁴ −<wbr> T_sat⁴</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">G ≈ <wbr><span style=\"white-space:nowrap\">1.62604×10¹¹</span> K⁴</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_rad =<wbr> ε σ_SB G ≈ <wbr><span style=\"white-space:nowrap\">6.64</span> kW/<wbr>m²</bdi></p><p>التصحيح يضيف حوالي 4.98 kW/m²، أي حوالي 8.5% من الفيض الفيلمي. نستخدم المساحة الجانبية لأن المسألة بتستبعد الطرفين:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_total =<wbr> q″_film +<wbr> ¾ q″_rad</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_total ≈ <wbr><span style=\"white-space:nowrap\">63.89</span> kW/<wbr>m²</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> π<wbr><span style=\"white-space:nowrap\">×0.008</span><wbr><span style=\"white-space:nowrap\">×0.45</span> m²</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> q″_total A ≈ <wbr><span style=\"white-space:nowrap\">723</span> W</bdi></p><p>إهمال الإشعاع بيدي 666 W، وإضافة كل الإشعاع بغير تصحيح بتدي 741 W. قيمة 6.4 W تقريب مساحة الطرفين بدل مساحة السطح الجانبي.</p>",
        "kind": "calculation"
      }
    ],
    "extra": [
      {
        "id": "pool-inverse",
        "q": "An observed nucleate-boiling surface must transfer 95.0 kW/m². Saturated water at 100°C on a mechanically polished stainless-steel surface: C_sf = 0.013, n = 1, μ_l = 0.282×10⁻³ Pa·s, h_fg = 2257 kJ/kg, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, σ = 0.0589 N/m, c_pl = 4217 J/(kg·K), Pr_l = 1.75 and g = 9.81 m/s². What wall temperature is predicted by inversion of the Rohsenow relation?",
        "o": [
          "107.3°C",
          "108.8°C",
          "112.2°C",
          "100.9°C"
        ],
        "a": 1,
        "w": "<p>المطلوب حرارة الجدار، فبنحل معادلة Rohsenow عكسياً. نحول الفيض <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">95000</span> W/<wbr>m²</bdi> والحرارة الكامنة <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">2257000</span> J/<wbr>kg</bdi>.</p><p>بنحسب <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">K =<wbr> μ_l h_fg √(g(ρ_l−<wbr>ρ_v)/<wbr>σ) ≈ <wbr><span style=\"white-space:nowrap\">254145</span> W/<wbr>m²</bdi> لأن النسبة داخل قوس تكعيبي، <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ΔT =<wbr> (<wbr><span style=\"white-space:nowrap\">95000</span>/<wbr><wbr><span style=\"white-space:nowrap\">254145</span>)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) (<wbr><span style=\"white-space:nowrap\">0.013</span><wbr><span style=\"white-space:nowrap\">×2257000</span><wbr><span style=\"white-space:nowrap\">×1.75</span>/<wbr><wbr><span style=\"white-space:nowrap\">4217</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">8.77</span> K</bdi></p><p>نضيف فرق الحرارة لحرارة التشبع: <bdi dir=\"ltr\">T_s =<wbr> <wbr><span style=\"white-space:nowrap\">108.77</span>°C</bdi>. الجذر التربيعي غلط لأنو الأس الخارجي في Rohsenow تلاتة، ما اتنين.</p>",
        "kind": "calculation"
      },
      {
        "id": "pool-enhance",
        "q": "At fixed fluid, pressure and heater size, a microstructured surface gives a greater q″ in nucleate boiling at the same wall temperature and a higher measured CHF. A classical CHF correlation uses fluid properties and a geometry factor, with no explicit surface-wetting parameter. Which inference is sound?",
        "o": [
          "The measured CHF cannot change; it must be an instrument error.",
          "Higher nucleate flux and higher measured CHF are distinct effects; the classical model may miss a surface effect.",
          "The result proves all rough surfaces triple CHF.",
          "The better nucleate heat transfer means stable film formed earlier in the test."
        ],
        "a": 1,
        "w": "<p>الخشونة بتقدر تزيد مواقع تكوّن الفقاعات، فترفع الفيض في الفرع النووي عند نفس فرق الحرارة. قيمة الفيض عند نقطة تشغيل مختلفة من الحد الأقصى للفرع.</p><p>عدم وجود متغيّر للسطح في نموذج كلاسيكي ما دليل إنو السطح ما بأثّر على القياس. نتيجة سطح هندسي معيّن ما بتتعمم على أي خشونة.</p>",
        "kind": "concept"
      }
    ],
    "extension": [
      {
        "id": "pool-law-matching",
        "q": "A measured boiling curve places the operating point on the nucleate branch, and a surface/fluid pair has tabulated C_sf and n. Which model predicts operating heat flux at a specified wall superheat?",
        "o": [
          "Use the minimum-film Zuber relation.",
          "Use Rohsenow with the stated liquid–surface constants.",
          "Use the maximum CHF relation as the actual operating flux.",
          "Use the stable-film cylinder relation because the heater is hot."
        ],
        "a": 1,
        "w": "<p>ثبتنا النمط النووي من المنحنى، وثوابت السطح والسائل معروفة؛ علاقة Rohsenow تربط فرق حرارة الجدار بالفيض داخل النمط ده.</p><p>علاقة CHF بتحسب حد أقصى، ما قيمة الفيض عند أي نقطة. وعلاقة أقل فيض أو علاقة الفيلم تخص الفرع الفيلمي لا النووي.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-units",
        "q": "A pool-boiling calculation first outputs q″, then multiplies by heater wetted area to obtain Q̇, then divides Q̇ by h_fg. What units are consistent in that order?",
        "o": [
          "W, W/m², kg/s",
          "J/kg, W, m²/s",
          "W/m², W, kg/s",
          "W/m², kJ/kg, W"
        ],
        "a": 2,
        "w": "<p>الفيض قدرة لكل وحدة مساحة؛ بعد ضربو في المساحة بتختفي m² ويبقى W.</p><p>الواط J/s. القسمة على حرارة كامنة بوحدة J/kg تدي kg/s. لو h_fg مكتوبة kJ/kg لازم توحّد الوحدات قبل القسمة.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-sensitivity",
        "q": "For a fixed liquid–surface pair and roughly constant properties, wall superheat doubles while the heater remains in nucleate boiling. Which linearity assumption should be rejected, and why must the temperature sweep stop at the regime boundary?",
        "o": [
          "Reject every change in q″; fluid properties fix it. Near CHF the wall must become cooler.",
          "Reject a linear response; Rohsenow predicts an eightfold flux increase within the same branch, not beyond CHF.",
          "Reject a cubic response; q″ doubles and the model applies to all boiling regimes.",
          "Reject using ΔT; only absolute wall temperature in Kelvin enters Rohsenow."
        ],
        "a": 1,
        "w": "<p>مع ثبات المعاملات، الفيض متناسب مع مكعب فرق الحرارة. مضاعفة الفرق داخل النمط تضرب التقدير في 8، ما 2.</p><p>السلوك الفعلي ما بيستمر على نفس العلاقة بعد الحد الحرج؛ عند تغير الفرع لازم تختار نموذج جديد.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-pressure",
        "q": "A designer proposes raising operating pressure indefinitely because water CHF rose in the first pressure test. Which trend in the lecture rejects that extrapolation?",
        "o": [
          "CHF continues rising linearly to the critical pressure.",
          "CHF stays constant because pressure changes no fluid properties.",
          "CHF reaches an intermediate maximum and falls toward zero near the critical pressure.",
          "CHF is always the same as the Leidenfrost minimum at any pressure."
        ],
        "a": 2,
        "w": "<p>الارتفاع الملاحظ ممكن يكون في جزء الضغط المنخفض. المحاضرة بتبين إن CHF بيصل قمة قرب تلت الضغط الحرج تقريباً، وبعدها ينقص.</p><p>تغيير الضغط بيغيّر الخواص والفرق بين السائل والبخار، فنتيجة اختبار واحد ما بتسمح بخط مستقيم لكل المجال.</p>",
        "kind": "concept"
      },
      {
        "id": "film-emissivity",
        "q": "Two cylinders with the same stable vapor film and the same wall and saturation temperatures have emissivities 0.08 and 0.64. What changes in the radiation estimate, before combining it with the film term?",
        "o": [
          "It stays identical; crossing 300°C fixes the radiation contribution.",
          "It is eight times larger for the higher-emissivity cylinder.",
          "It only increases by the fourth root of eight.",
          "It decreases because emissivity affects radiation inversely."
        ],
        "a": 1,
        "w": "<p>عند نفس درجتي الحرارة المطلقتين، فرق القوى الرابعة ثابت. الفيض الإشعاعي متناسب طردياً مع الانبعاثية؛ النسبة 0.64/0.08 = 8.</p><p>علامة 300°C تقريب للتنبيه إن الإشعاع قد يهم، ما قاعدة تثبت قيمتو أو تلغي أثر الانبعاثية.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-linked-models",
        "q": "A short heater remains on the nucleate branch up to its limiting heat flux. The coolant properties, heater geometry, and Rohsenow surface constants are known, but neither limiting flux nor wall superheat is measured. Which sequence estimates the wall temperature at the upper end of the nucleate branch?",
        "o": [
          "Use geometry-based CHF, solve Rohsenow inversely for wall superheat just on the nucleate side, then add T_sat.",
          "Use the minimum-film model, solve Rohsenow beyond the transition branch, then subtract T_sat.",
          "Read C_sf as the maximum heat flux and multiply by wetted area to find wall temperature.",
          "Use film boiling plus radiation to infer the nucleate limit directly, because both use wall temperature."
        ],
        "a": 0,
        "w": "<p>أولاً نحتاج حد الفيض، فبنختار علاقة CHF حسب شكل السخان. دي بتدينا q″ بوحدة W/m²، ما حرارة السطح.</p><p>عند جهة الفرع النووي، بنستخدم الفيض الناتج كمدخل في Rohsenow عكسياً لإيجاد فرق الحرارة. نضيفه للتشبع؛ ده تقدير عند الحد، ما تشغيل آمن فوقه.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-uncertainty",
        "q": "A clean-surface Rohsenow estimate and a large-plate minimum-film estimate each just meet a required margin by a few percent. For an engineering decision requiring a guaranteed margin, what is justified by the lecture?",
        "o": [
          "Accept both as exact because they were used in worked examples.",
          "Accept the minimum-film estimate as exact because its plate is horizontal.",
          "Treat both as uncertain correlations and obtain margin or validated data beyond the few-percent difference.",
          "Use the listed error of one equation to correct every prediction by a fixed percentage."
        ],
        "a": 2,
        "w": "<p>العلاقات بتعطي تقديرات؛ المحاضرة بتذكر خطأ ملحوظ في Rohsenow، وخطأ ممكن يتجاوز 50% في أقل فيض فيلمي.</p><p>النسب الواردة تبين حجم عدم الدقة، ما عوامل تصحيح ثابتة ولا ضمان لكل حالة. فرق صغير ما بكفي لتأكيد هامش تصميم.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-gravity",
        "q": "Compare classical CHF and the nonradiative film-boiling term in two model cases at identical properties, geometry and temperatures except for gravity. If g were one-sixteenth as large, what factor would the quoted g^0.25 dependence give for each?",
        "o": [
          "1/16 for both",
          "1/4 for both",
          "1/2 for both",
          "1 for CHF and 1/2 for film"
        ],
        "a": 2,
        "w": "<p>عامل الجاذبية في العلاقتين المذكورتين مرفوع للقوة ¼. لما نثبت الباقي، نسبة الفيضين هي الجذر الرابع لنسبة g.</p><p>الجذر الرابع لـ1/16 هو 1/2. المقارنة للجزء الفيلمي من غير إشعاع؛ الإشعاع ما عندو عامل g في علاقته.</p>",
        "kind": "concept"
      },
      {
        "id": "pool-enhance-duration",
        "q": "A roughened heater initially shows more bubble departure sites and improved nucleate heat transfer. A second measurement months later shows a smaller enhancement. Which interpretation is consistent with the lecture?",
        "o": [
          "The first improvement is impossible because only insulation changes boiling.",
          "The early improvement can come from more available nucleation sites, but the roughness effect can decay with time.",
          "The early improvement proves measured CHF is always three times higher forever.",
          "The decline proves all enhanced surfaces stop working as soon as vapor forms."
        ],
        "a": 1,
        "w": "<p>التجاويف والخشونة ممكن تزود مواقع الفقاعات، فترفع انتقال الحرارة في الحالة النووية أول التشغيل.</p><p>المحاضرة بتفرّق بين أثر ممكن يضعف بمرور الزمن وبين أسطح مصممة عشان التحسين يدوم. أول قياس ما ضمان دائم ولا ضمان لزيادة CHF بنفس النسبة.</p>",
        "kind": "concept"
      }
    ]
  },
  {
    "exp": [
      "الغليان الجبري يجمع أثر الحمل الجبري وتكوّن البخار. خارجي لو التيار بيمر فوق سطح؛ داخلي لو بيمر داخل مجرى. في المقارنة الخارجية ضمن نفس الظروف، سرعة أعلى ممكن ترفع انتقال الحرارة والفيض الحرج.",
      "لو مشينا على طول أنبوب مسخن، النمط النموذجي: سائل فقط، فقاعات منفصلة، Slugs كبيرة، Annular (قلب بخار مع قطرات ممكنة وغشاء سائل على الجدار)، Mist (قطرات في البخار بعد فقد الغشاء)، ثم بخار فقط. الترتيب التفصيلي بيتأثر بالاتجاه والظروف؛ العبرة بالمكان الموجود فيه السائل والبخار.",
      "الفرق بين Annular وMist إن الغشاء في Annular لسه بيبلل الجدار. Dryout يعني الغشاء اختفى؛ عند نفس الفيض ممكن حرارة الجدار تعلى لأن معامل انتقال الحرارة نقص."
    ],
    "quiz": [
      {
        "id": "flow-pattern",
        "q": "At station A in a heated tube, elongated vapor pockets nearly fill the cross-section and are separated by liquid plugs. At B downstream, a vapor core flows continuously while a liquid film wets the wall. What are the two regimes?",
        "o": [
          "A annular; B slug",
          "A bubbly; B mist",
          "A slug; B annular",
          "A mist; B vapor-only"
        ],
        "a": 2,
        "w": "<p>في A البخار متجمع في جيوب طويلة لكن السائل لسه بفصل الجيوب: دي Slug flow. الفقاعات الصغيرة المتفرقة كانت حتكون Bubbly.</p><p>في B في قلب بخار مستمر وغشاء سائل على الحيطة، فالنمط Annular. وجود الغشاء بيفرقه عن Mist حتى لو قلب البخار فيه قطرات.</p>",
        "kind": "concept"
      },
      {
        "id": "flow-dryout",
        "q": "At unchanged heat flux, a heated tube shows a sudden wall-temperature rise downstream. Imaging shows the wall film disappearing while liquid droplets remain in the vapor core. Which diagnosis and heat-transfer change fit?",
        "o": [
          "Onset of bubbly flow; local coefficient rises.",
          "Dryout into mist flow; local coefficient drops.",
          "Exit to single-phase vapor; no droplets remain.",
          "Transition into wet annular flow; liquid resistance vanishes."
        ],
        "a": 1,
        "w": "<p>السطح بقى جاف، لكن في قطرات لسه في البخار: دي Mist بعد Dryout، ما بخار أحادي الطور.</p><p>مع فقد الغشاء المبلل بيقل معامل انتقال الحرارة. لو <bdi dir=\"ltr\">q″</bdi> ثابت، فرق حرارة الجدار اللازم لنقل نفس الفيض بيزيد، وده يفسّر القفزة.</p>",
        "kind": "concept"
      },
      {
        "id": "flow-external",
        "q": "Two otherwise identical flat boiling surfaces are swept by saturated liquid from a pump. The second has greater sweep speed. At the same wall superheat in nucleate boiling, which paired trend is expected for this external-flow comparison?",
        "o": [
          "Higher nucleate heat flux; lower CHF.",
          "Lower nucleate heat flux; higher CHF.",
          "Higher nucleate heat flux; unchanged CHF.",
          "Higher nucleate heat flux; higher CHF."
        ],
        "a": 3,
        "w": "<p>التيار مفروض وبيمر فوق سطح، ما داخل أنبوب، فده غليان جبري خارجي. التشبع تصنيف تاني مستقل.</p><p>في مقارنة المحاضرة، زيادة السرعة تقوي الحمل مع الغليان وممكن ترفع الفيض النووي والحد الحرج. وجود المضخة ما بحدد داخلي ولا خارجي.</p>",
        "kind": "concept"
      }
    ],
    "extra": [
      {
        "id": "flow-inlet",
        "q": "A pumped liquid enters a heated tube subcooled. At the first station the wall is below the local saturation temperature and imaging shows no vapor. Farther downstream isolated bubbles are visible at the wall. What mechanism best describes the first station?",
        "o": [
          "Single-phase forced convection",
          "Nucleate boiling masked by dryout",
          "Annular flow with a vapor core",
          "Film boiling with no measurable vapor"
        ],
        "a": 0,
        "w": "<p>في المحطة الأولى مافي طور بخار، والحيطة لسه تحت حرارة التشبع؛ ما عندنا دليل على غليان محلي. السائل بيتحرك بسبب المضخة وبيتسخن بالحمل الجبري.</p><p>الفقاعات البتعرفنا إن الغليان بدأ مرصودة في محطة تانية، ما بنعمم وصفها على المدخل.</p>",
        "kind": "concept"
      }
    ],
    "extension": [
      {
        "id": "flow-ends",
        "q": "Two observations in a heated tube: early on, small isolated vapor bubbles move in a continuous liquid; after the last droplets have disappeared, the measured vapor temperature rises above local saturation. Which pair best describes these stations?",
        "o": [
          "Slug flow, then annular flow.",
          "Mist flow, then saturated liquid.",
          "Bubbly flow, then superheated single-phase vapor.",
          "Annular flow, then bubbly flow."
        ],
        "a": 2,
        "w": "<p>في المحطة الأولى السائل مستمر وفيهو فقاعات صغيرة متفرقة؛ ما في جيوب بخار كبيرة أو قلب مستمر.</p><p>في المخرج اختفى الطور السائل. لما حرارة البخار تتجاوز التشبع يبقى بخار فوق مسخّن، مش Mist لأن ما في قطرات باقية.</p>",
        "kind": "concept"
      }
    ]
  },
  {
    "exp": [
      "عشان يتكثف البخار على سطح لازم <bdi dir=\"ltr\">T_s &lt; T_sat</bdi> عند ضغط البخار. لو المكثّف بلّل السطح كغشاء، الغشاء يقاوم انتقال الحرارة؛ لو اتجمع في قطرات مع مناطق مكشوفة، المقاومة ممكن تقل.",
      "في Nusselt للصفيحة الرأسية: بخار ساكن تقريباً، سطح بحرارة ثابتة، خواص ثابتة وغشاء صفائحي، الحرارة بتعبر الفيلم بالتوصيل. من ميزان القوى يطلع تصريف المكثّف متناسب مع <bdi dir=\"ltr\">δ³</bdi>؛ وميزان الطاقة المحلي يدي <bdi dir=\"ltr\">dṁ/<wbr>dx ∝ <wbr><span style=\"white-space:nowrap\">1</span>/<wbr>δ</bdi>. بجمعهم <bdi dir=\"ltr\">δ³ dδ ∝ dx</bdi>، وبعد التكامل <bdi dir=\"ltr\">δ ∝ x^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi>.",
      "المعامل المحلي <bdi dir=\"ltr\">h_x =<wbr> k_l/<wbr>δ(x) ∝ x^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi>. المتوسط من بداية الصفيحة لنهايتها <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> (<wbr><span style=\"white-space:nowrap\">1</span>/<wbr>L)∫₀ᴸ h_x dx =<wbr> (<wbr><span style=\"white-space:nowrap\">4</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)h_L</bdi> السطح فوق الفيلم رقيق ومعامل انتقاله أكبر، عشان كده المتوسط أعلى من قيمة النهاية.",
      "لو العرض <bdi dir=\"ltr\">b</bdi> ومعدل المكثّف عند أسفلها <bdi dir=\"ltr\">ṁ</bdi>، يبقى <bdi dir=\"ltr\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span>ṁ/<wbr>(b μ_l)</bdi>. التقسيم التقريبي في السلايدات: أقل من 30 صفائحي بلا موجات، من 30 لحد 1800 صفائحي موجي، وبعدها مضطرب. لو حسبت Re من افتراض أولي، اتأكد بعد الحل إنو في مدى العلاقة.",
      "باستخدام <bdi dir=\"ltr\">X =<wbr> (g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi> وتقريب <bdi dir=\"ltr\">ρ_v ≪ ρ_l</bdi>: الصفائحي الملس <bdi dir=\"ltr\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">1.47</span> k_l Re^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) X</bdi>؛ الموجي <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> Re k_l X/<wbr>(<wbr><span style=\"white-space:nowrap\">1.08</span> Re<wbr><span style=\"white-space:nowrap\">^1.22</span>−<wbr><wbr><span style=\"white-space:nowrap\">5.2</span>)</bdi> المضطرب <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> Re k_l X/<wbr>[<wbr><span style=\"white-space:nowrap\">8750</span> +<wbr> <wbr><span style=\"white-space:nowrap\">58</span> Pr_l^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span>)(Re<wbr><span style=\"white-space:nowrap\">^0.75</span>−<wbr><wbr><span style=\"white-space:nowrap\">253</span>)]</bdi> خواص السائل بتتقيّم عند حرارة الفيلم، وفرق الحرارة بين البخار المشبع والجدار.",
      "رسم المحاضرة في سلايد 48 بيقارن <bdi dir=\"ltr\">h̄(ν_l²/<wbr>g)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)/<wbr>k_l</bdi> مع <bdi dir=\"ltr\">Re</bdi>؛ في الفرع المضطرب منحنيات <bdi dir=\"ltr\">Pr_l</bdi> المختلفة بتدي قيم مختلفة عند نفس Re.",
      "التصحيح <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h*_fg =<wbr> h_fg +<wbr> <wbr><span style=\"white-space:nowrap\">0.68</span> c_pl (T_sat −<wbr> T_s)</bdi> يحسب أثر تبريد المكثف والتوزيع غير الخطي في تحليل المحاضرة. حل الصفيحة فيه <bdi dir=\"ltr\">Q̇ =<wbr> h̄ A(T_sat−<wbr>T_s)</bdi>؛ وضمن تقريب المحاضرة <bdi dir=\"ltr\">ṁ =<wbr> Q̇/<wbr>h*_fg</bdi>."
    ],
    "quiz": [
      {
        "id": "condense-scale",
        "q": "A vertical plate has a steady smooth laminar condensate film, constant wall temperature and negligible vapor shear. Point B is at x_B = 16 x_A. How do film thickness and local h change between A and B, and how does mean h above B compare with h_B?",
        "o": [
          "δ_B/δ_A = 2, h_B/h_A = 1/2, h̄/h_B = 4/3",
          "δ_B/δ_A = 16, h_B/h_A = 1/16, h̄/h_B = 1",
          "δ_B/δ_A = 1/2, h_B/h_A = 2, h̄/h_B = 4/3",
          "δ_B/δ_A = 2, h_B/h_A = 1/2, h̄/h_B = 3/4"
        ],
        "a": 0,
        "w": "<p>نقيس x من أعلى الصفيحة. ميزان القوى بيدي توزيع سرعة الفيلم؛ بتكاملو عبر السماكة نلقى <bdi dir=\"ltr\">ṁ ∝ δ³</bdi>. ومن التوصيل عبر الفيلم <bdi dir=\"ltr\">dṁ/<wbr>dx ∝ <wbr><span style=\"white-space:nowrap\">1</span>/<wbr>δ</bdi>. إذن <bdi dir=\"ltr\">δ³dδ ∝ dx</bdi>، وبالتكامل من بداية الفيلم <bdi dir=\"ltr\">δ⁴ ∝ x</bdi>.</p><p>النسبة <bdi dir=\"ltr\">δ_B/<wbr>δ_A =<wbr> <wbr><span style=\"white-space:nowrap\">16</span>^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">2</span></bdi>. وبما إنو <bdi dir=\"ltr\">h_x =<wbr> k_l/<wbr>δ</bdi> يبقى <bdi dir=\"ltr\">h_B/<wbr>h_A =<wbr> <wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span></bdi>، ما 2؛ زيادة السمك معناها مقاومة أكبر.</p><p>قرب أعلى الصفيحة الفيلم أرق، فمعامل انتقال الحرارة أكبر من قيمتو عند B. فعلاً المتوسط <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> (<wbr><span style=\"white-space:nowrap\">1</span>/<wbr>x_B)∫₀ˣᴮ h_B (x/<wbr>x_B)^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) dx =<wbr> (<wbr><span style=\"white-space:nowrap\">4</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)h_B</bdi> الرقم 3/4 بقلب نسبة المتوسط للقيمة المحلية.</p>",
        "kind": "calculation"
      },
      {
        "id": "condense-smooth",
        "q": "A smooth vertical plate drains 0.7875 g/s of condensate at the bottom. Assume ρ_v ≪ ρ_l, use b = 0.50 m, μ_l = 0.315×10⁻³ Pa·s, ν_l = 0.326×10⁻⁶ m²/s, k_l = 0.675 W/(m·K), and g = 9.81 m/s². Using the lecture correlations, which outlet flow classification and average h are closest?",
        "o": [
          "Re = 5, smooth laminar, 26.2 kW/(m²·K)",
          "Re = 20, smooth laminar, 16.5 kW/(m²·K)",
          "Re = 20, wavy laminar, 16.5 kW/(m²·K)",
          "Re = 20,000, turbulent, 16.5 kW/(m²·K)"
        ],
        "a": 1,
        "w": "<p>نحول التصريف <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">0.7875</span> g/<wbr>s =<wbr> <wbr><span style=\"white-space:nowrap\">0.0007875</span> kg/<wbr>s</bdi>. <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span><wbr><span style=\"white-space:nowrap\">×0.0007875</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">0.50</span><wbr><span style=\"white-space:nowrap\">×0.000315</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">20</span></bdi> أقل من 30، فالنمط صفائحي من غير موجات.</p><p>نستخدم العلاقة الملساء <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">1.47</span> k_l Re^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)(g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi> بالتعويض <bdi dir=\"ltr\">(g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) ≈ <wbr><span style=\"white-space:nowrap\">45194</span> m⁻¹</bdi>؛ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ ≈ <wbr><span style=\"white-space:nowrap\">1.47</span><wbr><span style=\"white-space:nowrap\">×0.675</span><wbr><span style=\"white-space:nowrap\">×20</span>^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)<wbr><span style=\"white-space:nowrap\">×45194</span> ≈ <wbr><span style=\"white-space:nowrap\">16520</span> W/<wbr>(m²·K)</bdi></p><p>القيمة 5 بتطلع لو نسيت عامل 4 في تعريف Re للفيلم؛ والقيمة 20000 معناها اتعاملت مع g/s كأنها kg/s.</p>",
        "kind": "calculation"
      },
      {
        "id": "condense-wavy",
        "q": "A vertical plate drains 0.01654 kg/s at its bottom. Assume ρ_v ≪ ρ_l, use b = 0.50 m, μ_l = 0.315×10⁻³ Pa·s, ν_l = 0.326×10⁻⁶ m²/s, k_l = 0.675 W/(m·K), and g = 9.81 m/s². Which regime and average h follow from the lecture correlations?",
        "o": [
          "Re ≈ 105; wavy laminar; h̄ ≈ 10.32 kW/(m²·K)",
          "Re ≈ 420; smooth laminar; h̄ ≈ 6.0 kW/(m²·K)",
          "Re ≈ 420; wavy laminar; h̄ ≈ 7.50 kW/(m²·K)",
          "Re ≈ 420; wavy laminar; h̄ ≈ 6.26 kW/(m²·K)"
        ],
        "a": 2,
        "w": "<p>عند نهاية الصفيحة أول خطوة في الاختيار <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span><wbr><span style=\"white-space:nowrap\">×0.01654</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">0.50</span><wbr><span style=\"white-space:nowrap\">×0.000315</span>) ≈ <wbr><span style=\"white-space:nowrap\">420</span></bdi> ده أكبر من 30 وأقل من 1800، فالنمط موجي صفائحي.</p><p>نستخدم علاقة Kutateladze: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">420</span><wbr><span style=\"white-space:nowrap\">×0.675</span><wbr><span style=\"white-space:nowrap\">×45194</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">1.08</span><wbr><span style=\"white-space:nowrap\">×420</span><wbr><span style=\"white-space:nowrap\">^1.22</span>−<wbr><wbr><span style=\"white-space:nowrap\">5.2</span>) ≈ <wbr><span style=\"white-space:nowrap\">7502</span> W/<wbr>(m²·K)</bdi> قيمة <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">45194</span> m⁻¹</bdi> من <bdi dir=\"ltr\">(g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi>.</p><p>لو نسيت عامل 4 في Re بتطلع 105 وبتستخدم النمط الموجي برقم غلط، فيديك حوالي <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">10.32</span> kW/<wbr>(m²·K)</bdi>. ولو استخدمت أس 1.25 عوض 1.22 في المقام يطلع حوالي 6.26، وده أس ما موجود في العلاقة. علاقة الملس ما بتنطبق لأن شرطها <bdi dir=\"ltr\">Re &lt; <wbr><span style=\"white-space:nowrap\">30</span></bdi>.</p>",
        "kind": "calculation"
      },
      {
        "id": "condense-turbulent",
        "q": "At its bottom a vertical plate drains 0.0945 kg/s of condensate. Assume ρ_v ≪ ρ_l, use b = 0.50 m, μ_l = 0.315×10⁻³ Pa·s, ν_l = 0.326×10⁻⁶ m²/s, k_l = 0.675 W/(m·K), and g = 9.81 m/s². Take Pr_l = 2.0. Which branch and average h follow?",
        "o": [
          "Re = 600; wavy laminar; 5.89 kW/(m²·K)",
          "Re = 2400; turbulent; 5.89 kW/(m²·K)",
          "Re = 2400; wavy laminar; 5.10 kW/(m²·K)",
          "Re = 2400; turbulent; 8.37 kW/(m²·K)"
        ],
        "a": 1,
        "w": "<p>نحسب رينولدز عند أسفل الصفيحة من معدل التصريف والعرض:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span>ṁ/<wbr>(b μ_l)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">4</span>(<wbr><span style=\"white-space:nowrap\">0.0945</span>)/<wbr>(<wbr><span style=\"white-space:nowrap\">0.50</span><wbr><span style=\"white-space:nowrap\">×0.000315</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">2400</span></bdi> الرقم أعلى من 1800، فبنختار النمط المضطرب.</p><p>في علاقة Labuntsov، نكتب البسط والمقام براهم. أولاً العامل المعتمد على خواص السائل:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">X =<wbr> (g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">X ≈ <wbr><span style=\"white-space:nowrap\">45194</span> m⁻¹</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N =<wbr> Re k_l X</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N ≈ <wbr><span style=\"white-space:nowrap\">7.3214×10⁷</span> W/<wbr>(m²·K)</bdi></p><p>نحسب الحد المعتمد على Pr قبل ما نضيفو للمقام:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D₁ =<wbr> <wbr><span style=\"white-space:nowrap\">58</span> Pr_l^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D₂ =<wbr> Re<wbr><span style=\"white-space:nowrap\">^0.75</span> −<wbr> <wbr><span style=\"white-space:nowrap\">253</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> <wbr><span style=\"white-space:nowrap\">8750</span> +<wbr> D₁D₂</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D ≈ <wbr><span style=\"white-space:nowrap\">12437</span></bdi></p><p>نقسم البسط على المقام عشان نلقى متوسط المعامل على الصفيحة كلها، ما قيمتو عند النهاية:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> N/<wbr>D ≈ <wbr><span style=\"white-space:nowrap\">5887</span> W/<wbr>(m²·K)</bdi> لو استعملت 8750 براها، حتهمل أثر Pr وRe وتطلع 8.37 kW/(m²·K) بدل الناتج الصحيح.</p>",
        "kind": "calculation"
      }
    ],
    "extra": [
      {
        "id": "condense-balance",
        "q": "Steam at 100°C condenses on just one face of a vertical plate 1.50 m high and 0.80 m wide, held at 82°C. A validated average h is 5300 W/(m²·K). Take h_fg = 2257 kJ/kg and c_pl = 4.218 kJ/(kg·K). Using h*_fg = h_fg + 0.68 c_pl ΔT, choose the heat rate and condensate mass flow.",
        "o": [
          "114.5 kW and 0.0507 kg/s (uncorrected latent heat)",
          "229.0 kW and 0.0992 kg/s",
          "95.4 kW and 0.0413 kg/s",
          "114.5 kW and 0.0496 kg/s"
        ],
        "a": 3,
        "w": "<p>البخار أعلى من الحيطة بـ <bdi dir=\"ltr\">ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">18</span> K</bdi>. وجه واحد بس مبلول، فالمساحة <bdi dir=\"ltr\">A =<wbr> <wbr><span style=\"white-space:nowrap\">1.50</span><wbr><span style=\"white-space:nowrap\">×0.80</span> =<wbr> <wbr><span style=\"white-space:nowrap\">1.20</span> m²</bdi>. <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> h̄ A ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">5300</span><wbr><span style=\"white-space:nowrap\">×1.20</span><wbr><span style=\"white-space:nowrap\">×18</span> =<wbr> <wbr><span style=\"white-space:nowrap\">114480</span> W</bdi></p><p>نحسب تصحيح تبريد المكثّف: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h*_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2257</span> +<wbr> <wbr><span style=\"white-space:nowrap\">0.68</span><wbr><span style=\"white-space:nowrap\">×4.218</span><wbr><span style=\"white-space:nowrap\">×18</span> =<wbr> <wbr><span style=\"white-space:nowrap\">2308.6</span> kJ/<wbr>kg =<wbr> <wbr><span style=\"white-space:nowrap\">2.3086×10⁶</span> J/<wbr>kg</bdi> يبقى <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ṁ =<wbr> <wbr><span style=\"white-space:nowrap\">114480</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">2.3086×10⁶</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.0496</span> kg/<wbr>s</bdi></p><p>البديل 0.0507 بياخد <bdi dir=\"ltr\">h_fg</bdi> من غير التصحيح. استخدام الوجهين يضاعف الناتجين، لكن المعطى وجه واحد.</p>",
        "kind": "calculation"
      },
      {
        "id": "condense-unmeasured",
        "q": "Steam at 100°C condenses on one face of a 1.25 m high, 0.60 m wide vertical plate held at 85°C. Neither average h nor drain rate is measured. Use g = 9.81 m/s², k_l = 0.672 W/(m·K), ν_l = 0.330×10⁻⁶ m²/s, μ_l = 0.320×10⁻³ Pa·s, h_fg = 2257 kJ/kg and c_pl = 4.22 kJ/(kg·K). Neglect vapor density. Trial wavy model: Re = [4.81 + 3.70 L k_l ΔT (g/ν_l²)^(1/3)/(μ_l h*_fg)]^0.820. Using the lesson relation for h̄, which result is self-consistent?",
        "o": [
          "Re ≈ 680, h̄ ≈ 6.65 kW/(m²·K), Q̇ ≈ 74.9 kW, ṁ ≈ 0.0325 kg/s.",
          "Re ≈ 680, h̄ ≈ 6.65 kW/(m²·K), Q̇ ≈ 149.7 kW, ṁ ≈ 0.0651 kg/s.",
          "Re ≈ 680, h̄ ≈ 6.65 kW/(m²·K), Q̇ ≈ 74.9 kW, ṁ ≈ 32.5 kg/s.",
          "Re ≈ 680, h̄ ≈ 5.04 kW/(m²·K), Q̇ ≈ 56.7 kW, ṁ ≈ 0.0246 kg/s."
        ],
        "a": 0,
        "w": "<p>ما عندنا تصريف نقيس بيهو رينولدز، فبنجرب العلاقة الموجية ونفحص النتيجة. نحسب فرق الحرارة والحرارة الكامنة المصححة وعامل خواص السائل:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">100</span> −<wbr> <wbr><span style=\"white-space:nowrap\">85</span> =<wbr> <wbr><span style=\"white-space:nowrap\">15</span> K</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h*_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2257</span> +<wbr> <wbr><span style=\"white-space:nowrap\">0.68</span>(<wbr><span style=\"white-space:nowrap\">4.22</span>)(<wbr><span style=\"white-space:nowrap\">15</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">2300.0</span> kJ/<wbr>kg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">2.3000×10⁶</span> J/<wbr>kg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">X =<wbr> (g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) ≈ <wbr><span style=\"white-space:nowrap\">44828</span> m⁻¹</bdi></p><p>نحسب كسر علاقة رينولدز على جزأين حتى تكون الوحدات واضحة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">M =<wbr> L k_l ΔT X</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">1.25</span><wbr><span style=\"white-space:nowrap\">×0.672</span><wbr><span style=\"white-space:nowrap\">×15</span><wbr><span style=\"white-space:nowrap\">×44828</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">M ≈ <wbr><span style=\"white-space:nowrap\">564830</span> W/<wbr>m</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">S =<wbr> μ_l h*_fg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">0.000320</span><wbr><span style=\"white-space:nowrap\">×2.3000×10⁶</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">S ≈ <wbr><span style=\"white-space:nowrap\">736.0</span> W/<wbr>m</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">M/<wbr>S ≈ <wbr><span style=\"white-space:nowrap\">767.4</span> (dimensionless)</bdi></p><p>نعوّض في علاقة رينولدز ونراجع حدود النمط الموجي:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">F =<wbr> <wbr><span style=\"white-space:nowrap\">4.81</span> +<wbr> <wbr><span style=\"white-space:nowrap\">3.70</span>(M/<wbr>S)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">F ≈ <wbr><span style=\"white-space:nowrap\">2844.3</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> F<wbr><span style=\"white-space:nowrap\">^0.820</span> ≈ <wbr><span style=\"white-space:nowrap\">680</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\"><wbr><span style=\"white-space:nowrap\">30</span> &lt; Re &lt; <wbr><span style=\"white-space:nowrap\">1800</span></bdi> إذن فرض النمط الموجي متوافق مع الناتج؛ العلاقة الملساء ما بتنطبق.</p><p>معامل الفيلم الموجي من قسمة البسط على المقام:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N =<wbr> Re k_l X ≈ <wbr><span style=\"white-space:nowrap\">2.047×10⁷</span> W/<wbr>(m²·K)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> <wbr><span style=\"white-space:nowrap\">1.08</span> Re<wbr><span style=\"white-space:nowrap\">^1.22</span> −<wbr> <wbr><span style=\"white-space:nowrap\">5.2</span> ≈ <wbr><span style=\"white-space:nowrap\">3076</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> N/<wbr>D ≈ <wbr><span style=\"white-space:nowrap\">6655</span> W/<wbr>(m²·K)</bdi></p><p>المسألة قالت وجه واحد، فنحسب مساحتو مرة واحدة. القدرة من مساحة الوجه، ومعدل المكثّف من القدرة والحرارة الكامنة المصححة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> <wbr><span style=\"white-space:nowrap\">1.25</span><wbr><span style=\"white-space:nowrap\">×0.60</span> =<wbr> <wbr><span style=\"white-space:nowrap\">0.75</span> m²</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> h̄ A ΔT ≈ <wbr><span style=\"white-space:nowrap\">74.9</span> kW</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ṁ =<wbr> Q̇/<wbr>h*_fg ≈ <wbr><span style=\"white-space:nowrap\">0.03255</span> kg/<wbr>s</bdi></p><p>آخر فحص: التصريف ده بيدينا رينولدز قريب من 678 عند استخدام 4ṁ/(b μ_l). الفرق الصغير من تقريب العلاقات، والاتنين داخل مدى النمط الموجي.</p>",
        "kind": "calculation"
      },
      {
        "id": "condense-model",
        "q": "An experiment has a smooth draining condensate film, but fast vapor flows upward and strongly shears the liquid interface. What is the most direct reason to question a gravity-only Nusselt model?",
        "o": [
          "The derivation assumes negligible vapor shear, so the film momentum and thickness may differ.",
          "The derivation requires turbulent condensation, not laminar.",
          "The model predicts condensation only above T_sat.",
          "The model assumes the latent heat is exactly zero."
        ],
        "a": 0,
        "w": "<p>في موازنة القوى المبسطة الجاذبية مع أثر الطفو واللزوجة هم البحددوا حركة الفيلم؛ النموذج مفترض البخار قريب من السكون وما بجرّ سطح السائل.</p><p>لو في قص قوي من البخار، توزيع السرعة وسماكة الغشاء ممكن يتغيروا حتى لو الغشاء ناعم. لو التوصيل لسه هو الآلية الأساسية للحرارة، <bdi dir=\"ltr\">h_x ≈ k_l/<wbr>δ</bdi> يفضل تقريب مفيد، لكن لازم تستعمل سمك الفيلم الحقيقي، ما سمك نموذج الجاذبية وحده.</p>",
        "kind": "concept"
      }
    ],
    "extension": [
      {
        "id": "condense-resistance",
        "q": "Two surfaces at the same wall temperature face the same saturated steam. On one, liquid spreads into a continuous film; on the other, droplets leave some surface exposed. Which mechanism best explains why the first can have lower h?",
        "o": [
          "Latent heat is released only by droplets, not by a film.",
          "A continuous liquid film adds conduction resistance between the interface and the wall.",
          "A continuous film prevents all condensation once its outer surface reaches saturation.",
          "The first has lower h because a cold surface above saturation condenses faster."
        ],
        "a": 1,
        "w": "<p>البخار بيفقد حرارة كامنة في الحالتين. في الفيلم الحرارة لازم تعبر طبقة السائل عشان تصل الجدار؛ المقاومة تزيد مع السمك، فتقل قيمة h.</p><p>بين القطرات في مساحة أقل مغطاة بطبقة مستمرة. ده ممكن يقلل المقاومة، طالما نمط القطرات فعلاً مستمر.</p>",
        "kind": "concept"
      },
      {
        "id": "derive-momentum",
        "q": "For a wave-free vertical condensate film with no vapor drag, use x down the plate and y normal to the wall, with thickness δ. Which momentum expression and conditions match the lecture before integrating the velocity profile?",
        "o": [
          "μ_l du/dy = g(ρ_l−ρ_v)(δ−y); u(0)=0 and du/dy at δ is zero.",
          "μ_l du/dy = ρ_l g y; u(δ)=0 and du/dy at the wall is zero.",
          "μ_l du/dy = g(ρ_l+ρ_v)(δ−y); velocity is zero at both boundaries.",
          "μ_l du/dy = 0 everywhere because the vapor drag is zero."
        ],
        "a": 0,
        "w": "<p>القوة الدافعة لأسفل هي وزن السائل ناقص الطفو. فوق مستوى y السمك الباقي δ−y، وقوة القص اللزجة هناك بتوازن القوة دي.</p><p>ما في انزلاق عند الحيطة: u(0)=0. سطح الفيلم ما منجَرّ بالبخار في الفرضية، فالقص هناك صفر، ما سرعة السائل صفر. انعدام قص السطح ما معناه كل الفيلم بدون قص.</p>",
        "kind": "concept"
      },
      {
        "id": "derive-velocity",
        "q": "Write B = g(ρ_l−ρ_v)/μ_l. With du/dy = B(δ−y) and no slip at y = 0, which velocity profile results?",
        "o": [
          "u(y) = B(δ−y)",
          "u(y) = B(δy + y²/2)",
          "u(y) = B(δy − y²/2)",
          "u(y) = B(δ−y)²/2"
        ],
        "a": 2,
        "w": "<p>بنكامل δ−y من صفر إلى y. الجزء الثابت δ بيدي δy، والجزء −y بيدي −y²/2. شرط الحيطة بخلي ثابت التكامل صفر.</p><p>اشتق الاختيار الصحيح: بتلقى الميل B(δ−y)، وبيساوي صفر قرب السطح الخارجي y=δ. لو الإشارة موجبة الميل ما بصفر هناك.</p>",
        "kind": "concept"
      },
      {
        "id": "derive-mass",
        "q": "A vertical film has velocity u(y)=B(δy−y²/2), with B=g(ρ_l−ρ_v)/μ_l, span b, and density ρ_l. Which local condensate flow ṁ(x) results from integrating across the thickness?",
        "o": [
          "ρ_l b B δ²/2",
          "ρ_l b B δ³/3",
          "ρ_l B δ³/3 independent of span b",
          "ρ_l b B δ³/2"
        ],
        "a": 1,
        "w": "<p>شريحة المساحة العمودية على الجريان dA=b dy. نضرب السرعة في الكثافة وفي مساحة الشريحة ثم نكامل من 0 إلى δ.</p><p>تكامل δy هو δ³/2، وتكامل y²/2 هو δ³/6. الفرق δ³/3، فالتصريف <bdi dir=\"ltr\">ṁ =<wbr> ρ_l b B δ³/<wbr><wbr><span style=\"white-space:nowrap\">3</span></bdi>. لو شلت b بتكون حسبت لكل متر عرض، ما لكل الصفيحة.</p>",
        "kind": "concept"
      },
      {
        "id": "derive-energy",
        "q": "At a location x in the original smooth-film derivation, which differential heat balance connects accumulated condensate to a film thickness obeying δ⁴ ∝ x?",
        "o": [
          "h_fg dṁ = k_l b ΔT dx/δ; combining with ṁ ∝ δ³ gives δ³ dδ ∝ dx.",
          "h_fg dṁ = k_l b ΔT δ dx; combining with ṁ ∝ δ³ gives δ² ∝ x.",
          "h_fg ṁ = k_l b ΔT dx/δ; δ is independent of x.",
          "h*_fg dṁ = k_l b ΔT dx with no δ; the correction is the original reason δ⁴ ∝ x."
        ],
        "a": 0,
        "w": "<p>شريحة جديدة من الجدار مساحتها b dx. في فرض التوصيل، قدرتها هي معامل التوصيل مضروب في المساحة وفرق الحرارة ومقسوم على سمك الفيلم.</p><p>القدرة دي تساوي h_fg مضروبة في الزيادة dṁ، مش في إجمالي المكثف فوق الشريحة. اشتق ṁ المتناسب مع δ³ ووازن الطرفين، فتطلع δ³ dδ ∝ dx.</p><p>تعديل h*_fg يجي بعد الاشتقاق الأول عشان يحسب تبريد المكثف وتوزيع الحرارة، ما هو السبب في أس ¼.</p>",
        "kind": "concept"
      },
      {
        "id": "derive-latent",
        "q": "In the lecture’s film-condensation calculation, which statement describes changing h_fg to h*_fg for a wall colder than the saturated vapor?",
        "o": [
          "It accounts for sensible cooling of the condensate and the non-linear temperature profile; it does not establish the original velocity balance.",
          "It represents kinetic energy from turbulent vapor and is required in the original shear balance.",
          "It subtracts 0.68 c_pl ΔT from h_fg because cooler liquid releases less heat.",
          "It replaces the film conductivity and makes h independent of film thickness."
        ],
        "a": 0,
        "w": "<p>حرارة التكثيف الأصلية h_fg تدخل في ميزان الطاقة الأول. التصحيح يضيف حد موجب لما حرارة الجدار أقل من التشبع.</p><p>الحد الإضافي يحسب تبريد المكثّف تحت التشبع وأثر شكل توزيع الحرارة. وزن الفيلم والطفو والقص اتحددوا قبل التصحيح.</p>",
        "kind": "concept"
      },
      {
        "id": "condense-pr-chart",
        "q": "On this illustrative chart of the dimensionless average condensation coefficient, look at the vertical guide at Re = 6000. What comparison does the plot support?",
        "o": [
          "The Pr = 5 curve has a higher ordinate than Pr = 1 at this turbulent Reynolds number.",
          "The Pr = 1 curve has a higher ordinate because 6000 is wave-free.",
          "The curves coincide above 1800 and separate only below 30.",
          "The plot compares wall temperatures on the horizontal axis, not Reynolds numbers."
        ],
        "a": 0,
        "w": "<p>المحور الأفقي Re، و6000 على يمين حد 1800، في منطقة الجريان المضطرب. اتبع الخط الرأسي: منحنى Pr=5 أعلى من Pr=1.</p><p>الرأسي هو معامل متوسط لا بُعدي؛ الرسم هنا يدرّبك على مقارنة الاتجاه، ما استخراج قيمة تصميم دقيقة.</p>",
        "kind": "concept",
        "figure": "condensation-pr"
      },
      {
        "id": "condense-interface",
        "q": "Consider the lecture’s constant-temperature plate and quiescent saturated vapor, with y=0 at the wall and y=δ at the liquid–vapor interface. Which temperatures fit the ideal smooth-film temperature profile?",
        "o": [
          "T(0)=T_sat and T(δ)=T_s, with T_s above T_sat.",
          "T(0)=T_s and T(δ)=T_sat, with T_s below T_sat.",
          "T(0)=T(δ)=T_sat because latent heat bypasses the film.",
          "T(0)=T_s and T(δ)=T_s because zero vapor shear fixes temperature."
        ],
        "a": 1,
        "w": "<p>السائل ملاصق للحيطة عند صفر، فحرارتو هناك T_s. السطح الفاصل مع البخار المشبع عند y=δ حرارتو T_sat في النموذج.</p><p>للحرارة اتجاه من البخار للجدار الأبرد. انعدام القص شرط حركة؛ ما بفرض إن الحرارة على الطرفين واحدة.</p>",
        "kind": "concept"
      },
      {
        "id": "condense-re-meaning",
        "q": "In a draining film on a vertical plate the condensate width is b and the film is thin compared with b. Which comparison explains why Re_x can rise down the plate?",
        "o": [
          "Use the plate height as hydraulic diameter everywhere; Re_x is fixed at the top.",
          "Use D_h≈4δ in the film Reynolds definition, so Re_x≈4ṁ_x/(b μ_l); added condensate increases it downstream.",
          "Use D_h=δ/4; Re_x must decrease as mass flow builds up.",
          "Use the vapor density and saturation temperature only; the liquid drainage rate does not enter."
        ],
        "a": 1,
        "w": "<p>مساحة المقطع حوالي bδ، والمحيط المبلول حوالي b للفيلم العريض، فـ D_h≈4δ. نعوّض متوسط سرعة السائل من التصريف: Re_x≈4ṁ_x/(b μ_l).</p><p>التكثيف المستمر يزوّد التصريف كلما نزلنا على الصفيحة؛ عشان كده ممكن تتغيّر حالة الفيلم على طولها.</p>",
        "kind": "concept"
      },
      {
        "id": "condense-waves",
        "q": "At the same fluid properties and an outlet Re well between 30 and 1800, ripples appear at the film surface. Why can the measured heat-transfer coefficient exceed a wave-free extrapolation without the film being turbulent?",
        "o": [
          "Waves change film transport and experimentally enhance transfer within the wavy-laminar range.",
          "Any visible ripple proves Re is above 1800 and therefore turbulent.",
          "A wavy film has zero conductivity so radiation becomes its only heat-transfer mode.",
          "The local wall is above the saturation temperature whenever waves appear."
        ],
        "a": 0,
        "w": "<p>وجود موجات ما معناه الجريان مضطرب. الرينولدز المعطى داخل مدى الصفائحي الموجي؛ الموجات بتغيّر نقل الحرارة مقارنة بفيلم أملس.</p><p>المحاضرة بتدي زيادة تجريبية في المتوسط، ما معامل ثابت لكل حالة. عشان كده نختار علاقة الموجي بدل نمد علاقة الأملس.</p>",
        "kind": "concept"
      }
    ]
  },
  {
    "exp": [
      "للصفيحة المائلة، لو الفيلم صفائحي، نسبة المعامل للصفيحة الرأسية <bdi dir=\"ltr\">h̄_θ/<wbr>h̄_vert =<wbr> (cos θ)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi>، والزاوية محسوبة من الرأسي. للأنبوب الرأسي هنا بنطبق معيار الفيلم الرقيق المعطى، ما اشتقاق مستقل: ينفع تعاملو زي الصفيحة الرأسية لو القطر كبير مقارنة بسمك الفيلم.",
      "في التكثيف الفيلمي الصفائحي على أنبوب أفقي أو كرة، الصيغة الهندسية <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> C[g ρ_l(ρ_l−<wbr>ρ_v) h*_fg k_l³/<wbr>(μ_l D ΔT)]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi> <bdi dir=\"ltr\">C =<wbr> <wbr><span style=\"white-space:nowrap\">0.729</span></bdi> للأنبوب و<bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">0.815</span></bdi> للكرة. في تدريب الكرة بنستخدم معامل الشكل المعطى، ما اشتقاق منفصل. المساحة: <bdi dir=\"ltr\">πDL</bdi> للسطح الجانبي و<bdi dir=\"ltr\">πD²</bdi> لسطح الكرة.",
      "في حزمة أفقية يقع المكثّف من الأنابيب الأعلى على البتحتها. <bdi dir=\"ltr\">h̄_stack =<wbr> h̄_single/<wbr>N^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi> حيث <bdi dir=\"ltr\">N</bdi> عدد الأنابيب فوق بعض في كل عمود؛ المساحة الكلية تشمل كل الأنابيب.",
      "في التكثيف بالقطرات السطح ما بيتغطى كله بغشاء عازل. معامل كبير يعني مساحة أقل عند نفس القدرة وفرق الحرارة، لكن صعب نحافظ على التكثيف بالقطرات. علاقة Griffith المذكورة في المحاضرة خاصة ببخار الموية على النحاس وفي حدود درجات الحرارة المعطاة، ما لكل سطح.",
      "أنبوب الحرارة بنقل الطاقة بالتبخر عند الطرف الساخن، انتقال البخار، التكثيف في الطرف البارد ورجوع السائل. نقارن بقضيب صلب عبر ميزان Fourier <bdi dir=\"ltr\">Q̇ =<wbr> k A ΔT/<wbr>L</bdi>.",
      "الصفيحة الأفقية مذكورة ضمن أهداف المحاضرة، لكن ما في طريقة مستقلة ليها في الشرح والأمثلة المتاحة. ما بنستخدم معادلة الأنبوب الأفقي أو علاقة الميل حتى 90° كبديل."
    ],
    "quiz": [
      {
        "id": "geo-incline",
        "q": "A plate has smooth laminar film condensation with h̄ = 6200 W/(m²·K) when vertical. It is inclined by 60° from vertical, remaining laminar. What new average coefficient is predicted by the inclined-film relation?",
        "o": [
          "4380 W/(m²·K)",
          "5210 W/(m²·K)",
          "5980 W/(m²·K)",
          "6200 W/(m²·K)"
        ],
        "a": 1,
        "w": "<p>قوة الجاذبية في اتجاه الفيلم صارت <bdi dir=\"ltr\">g cos(<wbr><span style=\"white-space:nowrap\">60</span>°) =<wbr> <wbr><span style=\"white-space:nowrap\">0.5</span>g</bdi>. لأن الجاذبية في العلاقة للقوة ¼: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄_θ =<wbr> <wbr><span style=\"white-space:nowrap\">6200</span>(<wbr><span style=\"white-space:nowrap\">0.5</span>)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">5214</span> W/<wbr>(m²·K)</bdi></p><p>الـ5980 تقريباً بتطلع لو استخدمت <bdi dir=\"ltr\">sin <wbr><span style=\"white-space:nowrap\">60</span>°</bdi> كأن الزاوية محسوبة من الأفقي. والقيمة 4380 بتطلع من جذر تربيعي لـ0.5 بدل الجذر الرابع.</p>",
        "kind": "calculation"
      },
      {
        "id": "geo-horizontal-tube",
        "q": "Laminar film condenses on the outer wall of a horizontal tube (D = 28 mm, cooled length 0.70 m, ΔT = T_sat − T_s = 12 K). Use C = 0.729, g = 9.81 m/s², ρ_l = 991 kg/m³, ρ_v = 0.084 kg/m³, h*_fg = 2448 kJ/kg, k_l = 0.631 W/(m·K), and μ_l = 0.680×10⁻³ Pa·s. Exclude ends. Which heat rate applies to the given segment?",
        "o": [
          "6.84 kW",
          "9.77 kW",
          "0.068 kW",
          "7.64 kW"
        ],
        "a": 0,
        "w": "<p>أنبوب أفقي مع فيلم صفائحي، فنختار معامل الشكل 0.729. نحول <bdi dir=\"ltr\">D =<wbr> <wbr><span style=\"white-space:nowrap\">0.028</span> m</bdi> و<bdi dir=\"ltr\">h*_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2.448×10⁶</span> J/<wbr>kg</bdi>.</p><p>بالتعويض <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">0.729</span>[<wbr><span style=\"white-space:nowrap\">9.81</span><wbr><span style=\"white-space:nowrap\">×991</span>×<wbr>(<wbr><span style=\"white-space:nowrap\">991</span>−<wbr><wbr><span style=\"white-space:nowrap\">0.084</span>)<wbr><span style=\"white-space:nowrap\">×2.448×10⁶</span><wbr><span style=\"white-space:nowrap\">×0.631</span>³/<wbr>(<wbr><span style=\"white-space:nowrap\">0.000680</span><wbr><span style=\"white-space:nowrap\">×0.028</span><wbr><span style=\"white-space:nowrap\">×12</span>)]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">9251</span> W/<wbr>(m²·K)</bdi></p><p>المساحة الجانبية <bdi dir=\"ltr\">π<wbr><span style=\"white-space:nowrap\">×0.028</span><wbr><span style=\"white-space:nowrap\">×0.70</span> ≈ <wbr><span style=\"white-space:nowrap\">0.06158</span> m²</bdi>؛ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> h̄ A ΔT ≈ <wbr><span style=\"white-space:nowrap\">6836</span> W =<wbr> <wbr><span style=\"white-space:nowrap\">6.84</span> kW</bdi> الناتج حوالي <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">9.77</span> kW/<wbr>m</bdi> لكل متر، لكن الجزء المطلوب طولو 0.70 m.</p>",
        "kind": "calculation"
      },
      {
        "id": "geo-bank",
        "q": "A condenser has 12 identical horizontal tubes in six separate vertical stacks, two tubes one above the other in each stack. A single tube would have h̄₁ = 8800 W/(m²·K). Each tube has D = 25 mm and cooled length 0.80 m; ΔT = 12 K. Using h̄_N = h̄₁/N^(1/4), what mean h̄ and total heat rate are closest?",
        "o": [
          "4728 W/(m²·K), 42.8 kW",
          "7400 W/(m²·K), 11.2 kW",
          "5623 W/(m²·K), 50.9 kW",
          "7400 W/(m²·K), 67.0 kW"
        ],
        "a": 3,
        "w": "<p>التصريف من الأنبوب الفوق بيأثر على الأنبوب التحته في نفس العمود. هنا <bdi dir=\"ltr\">N =<wbr> <wbr><span style=\"white-space:nowrap\">2</span></bdi>، ما 6 ولا 12، فـ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄_N =<wbr> <wbr><span style=\"white-space:nowrap\">8800</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span>^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">7400</span> W/<wbr>(m²·K)</bdi></p><p>المساحة الكلية بتشمل كل الأنابيب: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> <wbr><span style=\"white-space:nowrap\">12</span>π<wbr><span style=\"white-space:nowrap\">×0.025</span><wbr><span style=\"white-space:nowrap\">×0.80</span> ≈ <wbr><span style=\"white-space:nowrap\">0.7540</span> m²</bdi> بالتالي <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> <wbr><span style=\"white-space:nowrap\">7400</span><wbr><span style=\"white-space:nowrap\">×0.7540</span><wbr><span style=\"white-space:nowrap\">×12</span> ≈ <wbr><span style=\"white-space:nowrap\">66953</span> W =<wbr> <wbr><span style=\"white-space:nowrap\">66.95</span> kW</bdi></p><p>لو حسبت مساحة عمود واحد، تطلع قريب من 11.2 kW وده قدرة العمود بس، مش قدرة المكثّف الكامل.</p>",
        "kind": "calculation"
      },
      {
        "id": "geo-dropwise",
        "q": "A copper surface initially gives dropwise steam condensation at T_sat = 73°C. For 22°C < T_sat < 100°C use h_D = 51,104 + 2044 T_sat in W/(m²·K), with T_sat in °C. An alternative film design has h_F = 6500 W/(m²·K). Both transfer 45.0 kW at ΔT = 15 K. What is the idealized area comparison and its main practical qualification?",
        "o": [
          "Dropwise ≈ 0.0117 m² versus film ≈ 0.462 m²; use the high-temperature constant.",
          "Dropwise ≈ 0.0150 m² versus film ≈ 0.462 m²; the small area assumes dropwise behavior persists.",
          "Dropwise ≈ 0.462 m² versus film ≈ 0.0150 m²; droplets require larger area.",
          "Dropwise ≈ 0.0150 m² versus film ≈ 0.462 m²; the initial observation guarantees long-term performance."
        ],
        "a": 1,
        "w": "<p>درجة التشبع <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">73</span>°C</bdi> داخل مدى العلاقة المعطاة؛ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h_D =<wbr> <wbr><span style=\"white-space:nowrap\">51104</span> +<wbr> <wbr><span style=\"white-space:nowrap\">2044</span><wbr><span style=\"white-space:nowrap\">×73</span> =<wbr> <wbr><span style=\"white-space:nowrap\">200316</span> W/<wbr>(m²·K)</bdi> القيمة الثابتة للمدى الأعلى ما بتنطبق هنا.</p><p>من <bdi dir=\"ltr\">A =<wbr> Q̇/<wbr>(h ΔT)</bdi>: للقطرات <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A_D =<wbr> <wbr><span style=\"white-space:nowrap\">45000</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">200316</span><wbr><span style=\"white-space:nowrap\">×15</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.0150</span> m²</bdi> وللفيلم <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A_F =<wbr> <wbr><span style=\"white-space:nowrap\">45000</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">6500</span><wbr><span style=\"white-space:nowrap\">×15</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.462</span> m²</bdi></p><p>التغطية بالغشاء بتضيف مقاومة؛ عشان كده مساحة الفيلم أكبر. لكن تصميم المساحة الصغيرة ما مضمون لو القطرات اتحولت لغشاء مع الزمن.</p>",
        "kind": "calculation"
      }
    ],
    "extra": [
      {
        "id": "geo-vertical-tube",
        "q": "Two vertical tubes have the same wall conditions and smooth laminar condensate films of representative thickness 0.20 mm. Their outer diameters are 40 mm and 0.60 mm. For which tube is a local flat-plate approximation best justified geometrically?",
        "o": [
          "Both; a vertical axis alone is sufficient.",
          "Only the 0.60 mm tube; the radius is closest to the film thickness.",
          "Only the 40 mm tube; the film is thin compared with the diameter.",
          "Neither; a curved surface can never be approximated as flat."
        ],
        "a": 2,
        "w": "<p>الصفيحة نموذج تقريبي لما سماكة الفيلم تكون صغيرة جداً بالنسبة للقطر. الأنبوب الأول نسبتو <bdi dir=\"ltr\">δ/<wbr>D =<wbr> <wbr><span style=\"white-space:nowrap\">0.20</span>/<wbr><wbr><span style=\"white-space:nowrap\">40</span> =<wbr> <wbr><span style=\"white-space:nowrap\">0.005</span></bdi>، فالتغير في الانحناء عبر الفيلم صغير.</p><p>الأنبوب التاني <bdi dir=\"ltr\">δ/<wbr>D =<wbr> <wbr><span style=\"white-space:nowrap\">0.20</span>/<wbr><wbr><span style=\"white-space:nowrap\">0.60</span> ≈ <wbr><span style=\"white-space:nowrap\">0.33</span></bdi>، ما نسبة صغيرة؛ اتجاهه رأسي لكن ده ما بيخلي الفيلم محلياً زي صفيحة.</p>",
        "kind": "concept"
      },
      {
        "id": "geo-sphere",
        "q": "For identical diameter and thermal conditions, use geometry factors 0.815 for laminar film condensation on a sphere and 0.729 for a horizontal tube. A comparable tube has h̄ = 7200 W/(m²·K). Which prediction for the sphere follows without knowing the tube length?",
        "o": [
          "h̄ ≈ 6440 W/(m²·K) and the total rate must be lower.",
          "h̄ ≈ 7420 W/(m²·K); take the fourth root of the ratio of factors.",
          "h̄ ≈ 8050 W/(m²·K); compare areas before making a claim about the total rate.",
          "h̄ ≈ 8050 W/(m²·K) and its heat rate must be 12% higher."
        ],
        "a": 2,
        "w": "<p>طالما القطر وفرق الحرارة والخواص نفسها، الحد المرفوع للقوة ¼ بيختصر في النسبة. ثوابت الشكل خارج القوس، فنحسب <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄_s =<wbr> <wbr><span style=\"white-space:nowrap\">7200</span>×<wbr>(<wbr><span style=\"white-space:nowrap\">0.815</span>/<wbr><wbr><span style=\"white-space:nowrap\">0.729</span>) ≈ <wbr><span style=\"white-space:nowrap\">8049</span> W/<wbr>(m²·K)</bdi></p><p>زيادة المعامل ما بالضرورة معناها زيادة نفس النسبة في القدرة. <bdi dir=\"ltr\">Q̇ =<wbr> h̄ A ΔT</bdi> ومساحة الكرة مختلفة من مساحة الأنبوب، وطول الأنبوب ما معطى.</p>",
        "kind": "calculation"
      },
      {
        "id": "heatpipe-balance",
        "q": "A heat pipe transfers 140 W over 0.24 m with a 4 K end-to-end difference. A solid copper rod of the same length has k = 390 W/(m·K). At steady state, neglect other losses. What cross-sectional area would the rod require, and what mainly carries heat inside the pipe?",
        "o": [
          "≈215 cm²; evaporation, vapor transport and condensation.",
          "≈21.5 cm²; evaporation, vapor transport and condensation.",
          "≈215 cm²; axial conduction through solid metal alone.",
          "≈56 cm²; thermal radiation between the two ends."
        ],
        "a": 0,
        "w": "<p>في الأنبوب السائل بيتبخر عند الطرف الساخن، البخار بيتحرك للطرف البارد ويتكثف، والسائل بيرجع. انتقال الحرارة الكامنة بيخلي الأنبوب ينقل قدرة كبيرة بفرق حرارة صغير.</p><p>القضيب الصلب بنحسبو بقانون Fourier: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> Q̇ L/<wbr>(k ΔT) =<wbr> <wbr><span style=\"white-space:nowrap\">140</span><wbr><span style=\"white-space:nowrap\">×0.24</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">390</span><wbr><span style=\"white-space:nowrap\">×4</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">0.02154</span> m²</bdi> كل متر مربع <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">10</span>⁴ cm²</bdi>، فالنتيجة <bdi dir=\"ltr\">≈ <wbr><span style=\"white-space:nowrap\">215</span> cm²</bdi>.</p><p>الحساب ده بمدخلات جديدة ومستقلة، وما محتاج قطر من مثال السلايد.</p>",
        "kind": "calculation"
      }
    ],
    "extension": [
      {
        "id": "geo-area-model",
        "q": "A horizontal tube condenses steam only on its outside curved surface for length L and outside diameter D; a nearby sphere has diameter D and is entirely wetted. Which areas belong in Q̇ = h̄AΔT?",
        "o": [
          "Tube πD²/4; sphere πD²/4",
          "Tube πDL; sphere πD²",
          "Tube 2πDL; sphere 4πD²",
          "Tube πD²; sphere πDL"
        ],
        "a": 1,
        "w": "<p>مساحة الأنبوب المطلوبة هي المحيط πD مضروب في الطول L، من غير الغطايات. المقطع الدائري πD²/4 ما سطح التبادل.</p><p>مساحة الكرة 4πr². لو المعطى قطر D، نصف القطر D/2، فالمساحة πD².</p>",
        "kind": "concept"
      },
      {
        "id": "geo-film-inundation",
        "q": "The same twelve horizontal tubes are rearranged from one tall stack to several separated short stacks, at equal wall temperature and equal exposed tube length. What is unchanged, and what changes in the simplified tube-bank model?",
        "o": [
          "Area decreases; individual mean h falls because fewer tubes are stacked.",
          "Area stays constant; mean h rises because fewer upper tubes drain onto the lower tubes in each stack.",
          "Mean h stays constant because total tube count is unchanged.",
          "Area and mean h both rise because we used the full length of each tube."
        ],
        "a": 1,
        "w": "<p>عدد الأنابيب والقطر والطول ما اتغيروا، فالمساحة الكلية ثابتة. المتغيّر هو عدد الأنابيب الفوق بعض في كل عمود.</p><p>عند تقليل N تقل تغطية الأنابيب السفلية بالمكثف النازل من فوق، ومعامل العمود يزيد حسب h̄₁/N^(1/4).</p>",
        "kind": "concept"
      },
      {
        "id": "geo-dropwise-range",
        "q": "A coefficient from a dropwise steam-on-copper correlation is proposed for a non-copper surface whose observed condensate is a continuous film. What is the appropriate decision?",
        "o": [
          "Use the dropwise result because all condensing vapor releases latent heat.",
          "Use the dropwise result if its temperature is anywhere above room temperature.",
          "Do not transfer it; both the observed regime and surface differ from the stated correlation.",
          "Average dropwise and film coefficients regardless of the observed surface."
        ],
        "a": 2,
        "w": "<p>العلاقة تجريبية لنمط القطرات وعلى النحاس لبخار الموية في مداها. وجود غشاء مستمر مع سطح مختلف يخرج المسألة من شروطها.</p><p>كون البخار بيفقد حرارة كامنة في الحالتين ما بساوي مقاومة انتقال الحرارة. نمط البلل هو البحدد النموذج هنا.</p>",
        "kind": "concept"
      },
      {
        "id": "heatpipe-return",
        "q": "A heat pipe starts to dry out at the hot end because liquid condensate can no longer return from the cold end. What repeating process was interrupted?",
        "o": [
          "Vapor absorption at the hot end followed by radiation to the cold end.",
          "Evaporation at the hot end, vapor transport to the cold end, and liquid return after condensation.",
          "Solid axial conduction with no phase change, followed by evaporation outside the pipe.",
          "Condensation at the hot end followed by evaporation at the cold end."
        ],
        "a": 1,
        "w": "<p>الطرف الساخن يحتاج السائل الراجع عشان يتبخر من جديد. البخار الناقل للحرارة بيروح للبارد ويتكثف.</p><p>لو طريق الرجوع اتقطع، الساخن ينشف وما تستمر دورة نقل الحرارة الكامنة المعتادة. ترتيب التبخر والتكثيف ما بينعكس.</p>",
        "kind": "concept"
      },
      {
        "id": "heatpipe-rod-size",
        "q": "A heat pipe carries 85 W across 0.28 m with end-to-end temperature difference 4.5 K. A solid circular copper rod must carry the same axial heat rate over the same length and temperature difference. Use k = 401 W/(m·K) and copper density 8900 kg/m³. Neglect side losses. What diameter and mass would the solid rod require?",
        "o": [
          "About 1.50 cm and 32.9 kg",
          "About 12.96 cm and 32.9 kg",
          "About 6.48 cm and 32.9 kg",
          "About 12.96 cm and 117.4 kg"
        ],
        "a": 1,
        "w": "<p>الحرارة ماشّة بالطول، فالمساحة في قانون Fourier هي المقطع العمودي على المحور، ما مساحة الجنب المبلول. نحسب المساحة أولاً:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> Q̇L/<wbr>(kΔT)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> <wbr><span style=\"white-space:nowrap\">85</span>(<wbr><span style=\"white-space:nowrap\">0.28</span>)/<wbr>(<wbr><span style=\"white-space:nowrap\">401</span><wbr><span style=\"white-space:nowrap\">×4.5</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A ≈ <wbr><span style=\"white-space:nowrap\">0.01319</span> m²</bdi></p><p>نطلع القطر من مساحة دائرة، والكتلة من حجم القضيب مضروب في الكثافة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> √(<wbr><span style=\"white-space:nowrap\">4</span>A/<wbr>π) ≈ <wbr><span style=\"white-space:nowrap\">0.1296</span> m</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D ≈ <wbr><span style=\"white-space:nowrap\">12.96</span> cm</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">m =<wbr> ρAL ≈ <wbr><span style=\"white-space:nowrap\">32.9</span> kg</bdi> لو بدّلت D بـ r بتختار نصف القطر بدل القطر المطلوب؛ استخدام مساحة الجنب يغيّر اتجاه المساحة المطلوبة.</p>",
        "kind": "calculation"
      }
    ]
  }
];
window.M37_HMT2_BLUEPRINT = {1: {"revision": "lecture1-coverage-2", "minutes": 45, "groups": [["phase-interface"], ["phase-pump", "phase-pool"], ["curve-control"], ["curve-return"], ["curve-graph-peak", "curve-graph-onset"], ["pool-law-matching", "pool-linked-models"], ["pool-chf"], ["pool-min"], ["pool-film"], ["flow-dryout"], ["flow-pattern", "flow-external"], ["condense-smooth"], ["derive-energy", "derive-momentum"], ["condense-wavy"], ["condense-turbulent"], ["geo-incline", "geo-horizontal-tube"], ["geo-bank"], ["geo-dropwise"]]}};
window.M37_HMT2_FIGURES = {"boiling-curve": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 237\" role=\"img\" aria-label=\"Inspect the plotted pool boiling curve. Horizontal axis: wall superheat in kelvin. Vertical axis: heat flux in kilowatts per square metre. The curve passes through A, B, C, D and E in increasing superheat.\">\n<rect width=\"300\" height=\"237\" fill=\"#fff\"/><g stroke=\"#c8d2d9\" stroke-width=\"1\" stroke-dasharray=\"3 3\"><path d=\"M53 45H278 M53 108H278 M53 155H278 M109 38V171 M166 38V171 M222 38V171 M278 38V171\"/></g><path d=\"M53 38V171H279\" fill=\"none\" stroke=\"#202d3a\" stroke-width=\"2\"/><g fill=\"#202d3a\" font-family=\"sans-serif\" font-size=\"14\"><text x=\"12\" y=\"22\">q″ (kW/m²)</text><text x=\"45\" y=\"50\" text-anchor=\"end\">800</text><text x=\"45\" y=\"113\" text-anchor=\"end\">400</text><text x=\"45\" y=\"160\" text-anchor=\"end\">100</text><text x=\"45\" y=\"176\" text-anchor=\"end\">0</text><text x=\"53\" y=\"194\" text-anchor=\"middle\">0</text><text x=\"109\" y=\"194\" text-anchor=\"middle\">40</text><text x=\"166\" y=\"194\" text-anchor=\"middle\">80</text><text x=\"222\" y=\"194\" text-anchor=\"middle\">120</text><text x=\"275\" y=\"194\" text-anchor=\"middle\">160</text><text x=\"163\" y=\"219\" text-anchor=\"middle\">Wall superheat ΔT (K)</text></g>\n<path d=\"M53 171 C60 167 64 163 70 158 C79 151 83 136 91 123 C99 105 101 60 109 45 C122 45 145 97 163 133 C176 152 186 155 194 155 C220 155 235 89 258 37\" fill=\"none\" stroke=\"#087c70\" stroke-width=\"4\"/>\n<g fill=\"#875000\" stroke=\"#fff\" stroke-width=\"2\"><circle cx=\"70\" cy=\"158\" r=\"5\"/><circle cx=\"91\" cy=\"123\" r=\"5\"/><circle cx=\"109\" cy=\"45\" r=\"5\"/><circle cx=\"194\" cy=\"155\" r=\"5\"/><circle cx=\"258\" cy=\"37\" r=\"5\"/></g>\n<g fill=\"#18242f\" font-family=\"sans-serif\" font-size=\"16\" font-weight=\"bold\"><text x=\"60\" y=\"140\">A</text><text x=\"73\" y=\"115\">B</text><text x=\"119\" y=\"47\">C</text><text x=\"195\" y=\"148\">D</text><text x=\"263\" y=\"39\">E</text></g></svg>", "condensation-pr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 232\" role=\"img\" aria-label=\"Illustrative version of the vertical film chart: inspect the dimensionless average coefficient versus logarithmic Reynolds number; two Prandtl-number curves are marked.\"><rect width=\"300\" height=\"232\" fill=\"#fff\"/><g stroke=\"#9aafb9\" stroke-width=\"1\" stroke-dasharray=\"4 3\"><path d=\"M77 45V168 M194 45V168 M228.4 45V168\"/></g><path d=\"M50 43V168H284\" stroke=\"#202d3a\" stroke-width=\"2\" fill=\"none\"/><text x=\"10\" y=\"23\" fill=\"#202d3a\" font-family=\"sans-serif\" font-size=\"15\">h̄(ν²/g)¹ᐟ³ / k</text><path d=\"M51 56 C63 70 70 84 77 94 C108 117 139 131 194 141\" stroke=\"#087c70\" stroke-width=\"4\" fill=\"none\"/><path d=\"M194 141 C217 152 251 126 278 105\" stroke=\"#335f88\" stroke-width=\"4\" fill=\"none\"/><path d=\"M194 134 C217 116 253 77 278 54\" stroke=\"#a75d09\" stroke-width=\"4\" fill=\"none\"/><g font-family=\"sans-serif\" fill=\"#202d3a\" font-size=\"13\"><text x=\"247\" y=\"43\">Pr = 5</text><text x=\"244\" y=\"150\">Pr = 1</text><text x=\"77\" y=\"188\" text-anchor=\"middle\">30</text><text x=\"193\" y=\"188\" text-anchor=\"end\">1800</text><text x=\"228.4\" y=\"188\" text-anchor=\"middle\">6000</text><text x=\"164\" y=\"214\" text-anchor=\"middle\">Re (log scale)</text></g></svg>"};
