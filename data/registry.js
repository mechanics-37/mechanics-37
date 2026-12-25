/* Mechanics 37 - central subject registry. Add a subject here (and its data file) to open a new course.
   Closed subjects render on the home grid with the "لسه ما اترفع ليها محتوى" note and are not enterable. */
window.M37_REGISTRY = (function(){
  function matlabDescription(){
    var schedule = "محاضرة مباشرة كل جمعة";
    var digits = function(n){ return String(n).replace(/\d/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
    return digits(M37CourseMeta.matlabAvailable()) + " وحدات جاهزة من " + digits(M37CourseMeta.matlabTotal) + " · " + schedule;
  }
  function designDescription(){
    var ready=M37CourseMeta.designAvailable(), total=M37CourseMeta.designTotal;
    return ready===total ? M37UI.digits(total)+" وحدات جاهزة" : M37UI.digits(ready)+" وحدات جاهزة من "+M37UI.digits(total);
  }
  var subjects = [
    {"id": "matlab", "track": "general", "title": "تطبيقات الحاسوب (ماتلاب)", "en": "COMPUTER APPLICATIONS — MATLAB", "dataName": "تطبيقات الحاسوب ماتلاب computer applications matlab", "open": true, get desc(){ return matlabDescription(); }},
    {"id": "engineering-economics", "track": "general", "title": "الاقتصاد الهندسي", "en": "ENGINEERING ECONOMICS", "dataName": "الاقتصاد الهندسي engineering economics", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/><path d=\"m5 7 4.5-3L13 7.5 18.5 3\"/></svg>", "open": true, get desc(){return M37UI.digits(M37CourseMeta.economicsTotal)+" محاضرات · شرح وكويزات";}},
    {"id": "heat-mass-transfer", "track": "power", "title": "انتقال الحرارة والكتلة ٢", "en": "HEAT &amp; MASS TRANSFER", "dataName": "انتقال الحرارة والكتلة ٢ heat mass transfer", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3c1 3-2.5 4.6-2.5 7.2a4.8 4.8 0 0 0 9.6 0c0-1.7-.8-2.8-1.6-4.1-.9 1-1.6 1.7-1.6 3-.9-1.7-2.7-3.4-3.9-6.1z\"/><path d=\"M7 21h10\"/></svg>", "open": true, "desc": "٤ محاضرات · ٣٠٥ أسئلة اختيار من متعدد"},
    {"id": "engineering-design-2", "track": "general", "title": "التصميم الهندسي ٢", "en": "ENGINEERING DESIGN 2", "dataName": "التصميم الهندسي ٢ engineering design 2", "open": true, get desc(){return designDescription();}},
    {"id": "combustion", "track": "power", "title": "عمليات الاحتراق", "en": "COMBUSTION", "dataName": "عمليات الاحتراق combustion", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 3h6M10 3v5.2L4.8 18a2.4 2.4 0 0 0 2.1 3.5h10.2a2.4 2.4 0 0 0 2.1-3.5L14 8.2V3\"/><path d=\"M7.5 15h9\"/></svg>", "open": false},
    {"id": "vibrations", "track": "general", "title": "الاهتزازات الميكانيكية", "en": "VIBRATIONS", "dataName": "الاهتزازات الميكانيكية vibrations mechanical", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.5 12h3l2-6.5 3.5 13 3-9.5 1.8 3h5.7\"/></svg>", "open": true, "desc": "٦ وحدات · ٣٣ درسًا"},
    {"id": "engineering-ethics", "track": "general", "title": "أخلاقيات المهنة", "en": "ENGINEERING ETHICS", "dataName": "أخلاقيات المهنة engineering ethics", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v18M5 21h14M12 6.5 5.5 8m6.5-1.5L18.5 8\"/><path d=\"M2.8 13.5 5.5 8l2.7 5.5a3.4 3.4 0 0 1-5.4 0zM15.8 13.5 18.5 8l2.7 5.5a3.4 3.4 0 0 1-5.4 0z\"/></svg>", "open": false},
    {"id": "elasticity", "track": "general", "title": "نظرية المرونة", "en": "THEORY OF ELASTICITY", "dataName": "نظرية المرونة theory of elasticity", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20 20 4 20 20z\"/><path d=\"M4 20h16M9.5 20v-5.5M14.5 20v-10.5\"/></svg>", "open": false},
    {"id": "metallurgy", "track": "production", "title": "علم المعادن", "en": "METALLURGY", "dataName": "علم المعادن metallurgy", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.8 20h18.4l-2.3-4.6H5.1z\"/><path d=\"M7 15.4 8.6 11h6.8l1.6 4.4\"/><path d=\"M9.8 11 10.8 7.2h2.4L14.2 11\"/></svg>", "open": false},
    {"id": "special-machining", "track": "production", "title": "عمليات التشغيل الخاصة", "en": "SPECIAL MACHINING PROCESSES", "dataName": "عمليات التشغيل الخاصة special machining processes", "icon": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2.8v7M8 10h8M9.2 10 12 21.2 14.8 10\"/></svg>", "open": false},
  ];
  var tracks = [
    {"id": "general", "title": "مواد عامة", "sub": "مشتركة بين التخصصين"},
    {"id": "power", "title": "قدرة", "en": "POWER"},
    {"id": "production", "title": "إنتاج", "en": "PRODUCTION"}
  ];
  return {
    tracks: tracks,
    byTrack: function(t){ return subjects.filter(function(s){ return s.track === t; }); },
    subjects: subjects,
    byId: function(id){ return subjects.find(function(s){ return s.id === id; }) || null; },
    openSubjects: function(){ return subjects.filter(function(s){ return s.open; }); }
  };
})();
