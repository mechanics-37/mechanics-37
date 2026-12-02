/* Mechanical Design II (ME 414) - skeleton: modules and lesson names only.
   Every lesson has three slots (detailed explanation, quiz questions, additional questions), all marked coming soon,
   to be filled one by one. The subject draws its own views through render(parts). */
window.M37_SUBJECT_ENGINEERING_DESIGN_2 = (function(){
  var MODS = [
    {id:1, title:"Manufacturing Considerations in Design", lecture:"Lecture 1",
     desc:"Choosing a manufacturing method, and design rules for castings, forgings, machined and welded parts, DFMA and tolerances.",
     ar:"اختيار طريقة التصنيع، وقواعد التصميم للصب والحدادة والتشغيل واللحام، وDFMA والسماحيات.",
     arTitle:"التصنيع في التصميم",
     lessons:[{en:"Manufacturing Methods and Selection",ar:"طرق التصنيع واختيار الأنسب",cv:"الصب والطرق والتشغيل، ومتى نستخدم كل طريقة."},{en:"Design of Castings",ar:"تصميم القطع المسبوكة",cv:"قواعد تصميم القطع المصبوبة."},{en:"Design of Forgings",ar:"تصميم القطع المطروقة",cv:"قواعد تصميم القطع المطروقة."},{en:"Machined Parts and DFMA",ar:"القطع المشغولة والتصميم لسهولة التصنيع والتجميع",cv:"قواعد تصميم القطع المشغولة، وتبسيط التصنيع والتجميع."},{en:"Working of Metals, Welding and Tolerances",ar:"تشكيل المعادن واللحام والتفاوتات",cv:"التشغيل الساخن والبارد، تصميم اللحام، والتفاوتات في الأبعاد."}]},
    {id:2, title:"Power Screws", lecture:"Lecture 2",
     desc:"Thread forms and terminology, torque for lifting and lowering, self-locking, efficiency, and the design of screws, nuts and screw jacks.",
     ar:"أشكال الأسنان والمصطلحات، عزم الرفع والإنزال، القفل الذاتي، الكفاءة، وتصميم البرغي والصامولة وجاك البرغي.",
     arTitle:"براغي القدرة",
     lessons:[{en:"Introduction to Power Screws",ar:"مقدمة في براغي القدرة",cv:"ما هو برغي القدرة، واستخداماته ومزاياه وعيوبه."},{en:"Thread Forms",ar:"أشكال سنون البرغي",cv:"المربعة وشبه المنحرفة والمنشارية، ومعنى رموزها."},{en:"Thread Terminology",ar:"مصطلحات السنون",cv:"الخطوة، والتقدم، وعدد المداخل، وزاوية الحلزون."},{en:"Torque and Efficiency",ar:"العزم والكفاءة",cv:"عزم الرفع والإنزال، والقفل الذاتي، وكفاءة البرغي."},{en:"Screw Jack and Special Screws",ar:"جاك البرغي والبراغي الخاصة",cv:"تصميم جاك البرغي، والبراغي التفاضلية والمركبة والكروية."}]},
    {id:3, title:"Rolling Contact Bearings", lecture:"Lecture 3",
     desc:"Bearing types and selection, load ratings, equivalent load, load-life relationship, catalogue selection, failure, lubrication and mounting.",
     ar:"أنواع المحامل واختيارها، سعة التحميل، الحمل المكافئ، علاقة الحمل بالعمر، الاختيار من الكتالوج، الأعطال والتزييت والتركيب.",
     arTitle:"المحامل الدحرجية",
     lessons:[{en:"Types of Rolling Bearings",ar:"أنواع المحامل الدحرجية",cv:"وظيفة المحمل، وأنواعه الكروية والأسطوانية، واختيار المناسب."},{en:"Bearing Life",ar:"عمر المحمل",cv:"العلاقة بين الحمل والعمر، وسعة التحميل."},{en:"Equivalent and Static Load",ar:"الحمل المكافئ والحمل الساكن",cv:"كيف نحسب الحمل المؤثر فعلياً على المحمل."},{en:"Bearing Selection",ar:"اختيار المحمل",cv:"الاختيار من الكتالوج مع الأحمال المتغيرة."},{en:"Mounting and Lubrication",ar:"التركيب والتزييت",cv:"ترتيب المحامل وتركيبها وتزييتها وأسباب تلفها."}]},
    {id:4, title:"Sliding Contact Bearings", lecture:"Lecture 4", notFinal:true,
     desc:"Lubrication modes and viscosity, hydrostatic and hydrodynamic bearing theory, bearing design, materials, lubricants and failure.",
     ar:"أنماط التزييت واللزوجة، نظرية المحامل الهيدروستاتيكية والهيدروديناميكية، التصميم والمواد والزيوت والأعطال.",
     arTitle:"المحامل الانزلاقية",
     lessons:[{en:"Lubrication and Hydrostatic Bearings",ar:"التزييت والمحامل الهيدروستاتيكية",cv:"أنماط التزييت واللزوجة، والمحامل ذات الضغط الخارجي."},{en:"Hydrodynamic Bearings",ar:"المحامل الهيدروديناميكية",cv:"نظرية المحمل وتصميمه وارتفاع حرارته."},{en:"Materials, Lubricants and Failure",ar:"المواد والزيوت والأعطال",cv:"مواد المحامل وزيوتها وأعطالها وأنواعها."}]},
    {id:5, title:"Design of IC Engine Components", lecture:"Lecture 5",
     desc:"Design of the cylinder, piston, connecting rod, crankshaft and valve gear, plus engine construction and testing.",
     ar:"تصميم الاسطوانة والمكبس وذراع التوصيل وعمود المرفق وميكانيزم الصمامات، وإنشاء المحرك وفحصه.",
     arTitle:"أجزاء محرك الاحتراق الداخلي",
     lessons:[{en:"Cylinder and Liner",ar:"الاسطوانة وبطانتها",cv:"تصميم الاسطوانة وكتلتها وبطاناتها."},{en:"Cylinder Head and Manifolds",ar:"رأس الاسطوانة والمجمعات",cv:"الرأس والأوتاد والحشوات ومجمعا السحب والعادم."},{en:"Piston and Rings",ar:"المكبس وحلقاته",cv:"تصميم المكبس وحلقاته ومسماره."},{en:"Connecting Rod",ar:"ذراع التوصيل",cv:"تصميم ذراع التوصيل وغطائه ومساميره."},{en:"Crankshaft and Flywheel",ar:"عمود المرفق والحدافة",cv:"أنواع عمود المرفق والحدافة."},{en:"Valve Gear",ar:"نظام الصمامات",cv:"الصمامات ونابضها وعمود الكامات وتروس التوقيت."},{en:"Engine Bearings and Testing",ar:"محامل المحرك وفحصه",cv:"محامل المحرك، وضبط الصمامات، واختبارات الأداء."}]}
  ];
  var SLOTS = ["Detailed explanation","Quiz questions","Additional questions"];
  var SOON = '<span class="soon-note" dir="rtl" lang="ar">قريباً</span>';
  var NOTE = '<p class="note" dir="rtl" lang="ar">خارج الفاينل حسب المنهج</p>';
  function ARL(t){ return '<div class="ar-sub" dir="rtl" lang="ar">' + esc(t) + '</div>'; }
  function byId(id){ return MODS.filter(function(m){ return m.id === id; })[0]; }
  function dashboard(){
    var cards = MODS.map(function(m){
      return '<a class="card soon" href="#/engineering-design-2/module/' + m.id + '"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' + ARL(m.arTitle) +
        '<span class="badge wait">⏳ Coming soon</span>' +
        '<span class="badge wait">' + m.lessons.length + ' lessons</span>' +
        (m.notFinal ? '<span class="badge wait" dir="rtl" lang="ar">خارج الفاينل</span>' : '') +
        '<div class="desc">' + esc(m.desc) + '</div></a>';
    }).join('');
    return '<div class="intro"><h1><span class="tick"></span>Mechanical Design II</h1>' +
      '<p class="sub">ME 414 · ' + MODS.length + ' modules · content is added one lesson at a time</p></div>' +
      '<div class="grid">' + cards + '</div>';
  }
  function moduleView(m){
    var lessons = m.lessons.map(function(l, i){
      return '<section><h3>Lesson ' + (i + 1) + ': ' + esc(l.en) + '</h3>' + ARL(l.ar) +
        SLOTS.map(function(s){ return '<div class="progress-row"><span class="lbl">' + s + '</span>' + SOON + '</div>'; }).join('') +
        '</section>';
    }).join('');
    return '<nav class="back"><a href="#/engineering-design-2">← Modules</a></nav>' +
      '<section><h2>Module ' + m.id + ': ' + esc(m.title) + '</h2>' + ARL(m.arTitle) +
      '<p><span class="badge wait">' + esc(m.lecture) + '</span></p>' +
      '<p>' + esc(m.desc) + '</p>' +
      '<div class="ar ar-box" dir="rtl" lang="ar">' + esc(m.ar) + '</div>' +
      (m.notFinal ? NOTE : '') + '</section>' + lessons;
  }
  return {
    id: "engineering-design-2",
    title: "التصميم الهندسي ٢",
    enTitle: "Mechanical Design II",
    sections: [
      { id: "dashboard", title: "Modules overview", type: "dashboard" },
      { id: "modules",   title: "Course Modules",   type: "modules" }
    ],
    modules: MODS.map(function(m){ return {id: m.id, title: m.title}; }),
    render: function(parts){
      if (!parts.length) return {html: dashboard(), title: 'Mechanical Design II'};
      if (parts[0] === 'module' && parts[1]){
        var m = byId(parseInt(parts[1], 10));
        if (m) return {html: moduleView(m), title: 'Module ' + m.id + ': ' + m.title};
      }
      return null;
    }
  };
})();
