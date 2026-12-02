/* Mechanical Design II (ME 414) - skeleton: modules and lesson names only.
   Every lesson has three slots (detailed explanation, quiz questions, additional questions), all marked coming soon,
   to be filled one by one. The subject draws its own views through render(parts). */
window.M37_SUBJECT_ENGINEERING_DESIGN_2 = (function(){
  var MODS = [
    {id:1, title:"Manufacturing Considerations in Design", lecture:"Lecture 1",
     desc:"Choosing a manufacturing method, and design rules for castings, forgings, machined and welded parts, DFMA and tolerances.",
     ar:"اختيار طريقة التصنيع، وقواعد التصميم للصب والحدادة والتشغيل واللحام، وDFMA والسماحيات.",
     lessons:["Selection of Manufacturing Method","Design Considerations of Castings","Design Considerations of Forgings","Design Considerations of Machined Parts","Hot and Cold Working of Metals","Design Considerations of Welded Assemblies","Design for Manufacture and Assembly (DFMA)","Tolerances"]},
    {id:2, title:"Power Screws", lecture:"Lecture 2",
     desc:"Thread forms and terminology, torque for lifting and lowering, self-locking, efficiency, and the design of screws, nuts and screw jacks.",
     ar:"أشكال الأسنان والمصطلحات، عزم الرفع والإنزال، القفل الذاتي، الكفاءة، وتصميم البرغي والصامولة وجاك البرغي.",
     lessons:["Power Screws: Applications and Thread Forms","Multiple-Start Threads and Terminology","Torque for Lifting and Lowering, Self-Locking","Efficiency and Collar Friction","Design of Screw, Nut and Screw Jack","Differential, Compound and Recirculating Ball Screws"]},
    {id:3, title:"Rolling Contact Bearings", lecture:"Lecture 3",
     desc:"Bearing types and selection, load ratings, equivalent load, load-life relationship, catalogue selection, failure, lubrication and mounting.",
     ar:"أنواع المحامل واختيارها، سعة التحميل، الحمل المكافئ، علاقة الحمل بالعمر، الاختيار من الكتالوج، الأعطال والتزييت والتركيب.",
     lessons:["Types of Rolling Bearings and Type Selection","Static and Dynamic Load Capacity, Equivalent Load","Load-Life Relationship, Bearing Life and Load Factor","Selection from the Catalogue and Taper Roller Bearings","Cyclic Loads and Speeds, Probability of Survival","Bearing Failure, Lubrication and Mounting"]},
    {id:4, title:"Sliding Contact Bearings", lecture:"Lecture 4", notFinal:true,
     desc:"Lubrication modes and viscosity, hydrostatic and hydrodynamic bearing theory, bearing design, materials, lubricants and failure.",
     ar:"أنماط التزييت واللزوجة، نظرية المحامل الهيدروستاتيكية والهيدروديناميكية، التصميم والمواد والزيوت والأعطال.",
     lessons:["Modes of Lubrication and Viscosity","Hydrostatic Bearings","Petroff, McKee, Reynolds and Raimondi-Boyd Methods, Temperature Rise","Bearing Design, Construction and Materials","Lubricating Oils, Additives and Greases","Bearing Failure, Rolling vs Sliding Bearings","Sliding Bearing Materials and Ways"]},
    {id:5, title:"Design of IC Engine Components", lecture:"Lecture 5",
     desc:"Design of the cylinder, piston, connecting rod, crankshaft and valve gear, plus engine construction and testing.",
     ar:"تصميم الاسطوانة والمكبس وذراع التوصيل وعمود المرفق وميكانيزم الصمامات، وإنشاء المحرك وفحصه.",
     lessons:["Cylinder, Liner, Head and Studs","Piston","Connecting Rod","Crankshaft","Valve Gear Mechanism","Engine Construction and Testing"]}
  ];
  var SLOTS = ["Detailed explanation","Quiz questions","Additional questions"];
  var SOON = '<span class="soon-note" dir="rtl" lang="ar">قريباً</span>';
  var NOTE = '<p class="note" dir="rtl" lang="ar">خارج الفاينل حسب المنهج</p>';
  function byId(id){ return MODS.filter(function(m){ return m.id === id; })[0]; }
  function dashboard(){
    var cards = MODS.map(function(m){
      return '<a class="card soon" href="#/engineering-design-2/module/' + m.id + '"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' +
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
      return '<section><h3>Lesson ' + (i + 1) + ': ' + esc(l) + '</h3>' +
        SLOTS.map(function(s){ return '<div class="progress-row"><span class="lbl">' + s + '</span>' + SOON + '</div>'; }).join('') +
        '</section>';
    }).join('');
    return '<nav class="back"><a href="#/engineering-design-2">← Modules</a></nav>' +
      '<section><h2>Module ' + m.id + ': ' + esc(m.title) + '</h2>' +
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
