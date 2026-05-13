const CONTACT_EMAIL = "oookk6648@gmail.com";

const LANGS = {
  ar: {
    dir: "rtl", appTitle: "Code Academy Pro", contact: "تواصل معنا", theme: "الوضع", paths: "المسارات", yourStats: "إحصائياتك",
    completedLessons: "دروس مكتملة", quizAttemptsToday: "اختبارات محلولة", freeAccess: "وصول مجاني", allLessons: "كل الدروس", toolsTitle: "أدوات مهمة",
    adArea: "مساحة إعلان", adPlaceholder: "مكان إعلان يظهر هنا", lessons: "دروس", hours: "ساعة تعليم", completed: "مكتمل",
    completion: "نسبة الإكمال", markDone: "إنهاء الدرس", takeQuiz: "اختبر نفسك", quizLocked: "اختبار مفتوح",
    close: "إغلاق", submitAnswer: "إرسال الإجابة", nextQuestion: "السؤال التالي", restartQuiz: "إعادة الاختبار", chooseAnswer: "اختر إجابة أولاً", correct: "إجابة صحيحة", wrong: "إجابة خاطئة",
    tryTomorrow: "الاختبار مفتوح بدون حد يومي.", attemptsLeft: "محاولات مفتوحة", answerIs: "الإجابة الصحيحة هي",
    contactText: `البريد: ${CONTACT_EMAIL}`, lessonDone: "تم حفظ الدرس كمكتمل", quizScore: "درجتك", quizFinished: "انتهى الاختبار", questionProgress: "السؤال", deepExplanation: "شرح موسّع", easy: "مبتدئ", medium: "متوسط", advanced: "متقدم"
  },
  en: {
    dir: "ltr", appTitle: "Code Academy Pro", contact: "Contact us", theme: "Theme", paths: "Paths", yourStats: "Your stats",
    completedLessons: "Completed lessons", quizAttemptsToday: "Solved quizzes", freeAccess: "Free access", allLessons: "All lessons", toolsTitle: "Important tools",
    adArea: "Ad area", adPlaceholder: "Ad placement appears here", lessons: "Lessons", hours: "Learning hours", completed: "Completed",
    completion: "Completion", markDone: "Finish lesson", takeQuiz: "Take quiz", quizLocked: "Open quiz",
    close: "Close", submitAnswer: "Submit answer", nextQuestion: "Next question", restartQuiz: "Restart quiz", chooseAnswer: "Choose an answer first", correct: "Correct answer", wrong: "Wrong answer",
    tryTomorrow: "The quiz is open without a daily limit.", attemptsLeft: "Open attempts", answerIs: "The correct answer is",
    contactText: `Email: ${CONTACT_EMAIL}`, lessonDone: "Lesson saved as completed", quizScore: "Your score", quizFinished: "Quiz finished", questionProgress: "Question", deepExplanation: "Expanded explanation", easy: "Beginner", medium: "Intermediate", advanced: "Advanced"
  }
};

const ADSENSE_CLIENT = "";
const ADSENSE_SLOTS = {
  "top-banner": "",
  "sidebar": "",
  "in-content": ""
};

const courses = {
  html: {
    title: { ar: "HTML الأساسيات", en: "HTML Basics", zh: "HTML 基础", hi: "HTML मूल बातें", es: "HTML básico", fr: "Bases HTML" },
    description: { ar: "تعلم بناء صفحات الويب من الصفر، وكل الدروس متاحة مجاناً.", en: "Learn to build web pages from scratch. Every lesson is free.", zh: "从零开始学习网页构建，所有课程免费。", hi: "शुरुआत से वेब पेज बनाना सीखें। सभी पाठ मुफ्त हैं।", es: "Aprende a crear páginas web desde cero. Todo es gratis.", fr: "Apprenez à créer des pages web depuis zéro. Tout est gratuit." },
    lessons: [
      lesson("html_1", "easy", "ما هي صفحة HTML؟", "HTML هي هيكل صفحة الويب. نستخدم الوسوم لوصف العناوين والفقرات والصور والروابط.", "<!doctype html>\n<html>\n  <head><title>My Page</title></head>\n  <body><h1>Hello</h1></body>\n</html>", [
        q("easy", "ما الوسم المستخدم للعنوان الرئيسي؟", ["<p>", "<h1>", "<div>", "<span>"], 1),
        q("easy", "أين يظهر محتوى الصفحة الأساسي؟", ["head", "body", "title", "meta"], 1),
        q("medium", "ما معنى nesting في HTML؟", ["إخفاء الوسوم", "وضع عنصر داخل عنصر", "تلوين العنصر", "حذف العنصر"], 1)
      ]),
      lesson("html_2", "easy", "العناصر والوسوم", "الوسم يبدأ غالباً بفتح وينتهي بإغلاق. بعض الوسوم مثل img لا تحتاج إلى إغلاق.", "<h1>Title</h1>\n<p>Paragraph</p>\n<strong>Bold</strong>", [
        q("easy", "أي وسم يجعل النص غامقاً؟", ["<em>", "<strong>", "<small>", "<br>"], 1),
        q("easy", "أي وسم يستخدم للفقرة؟", ["<p>", "<h1>", "<img>", "<a>"], 0)
      ]),
      lesson("html_3", "medium", "الصور والروابط", "استخدم img للصور و a للروابط. خاصية alt مهمة للوصول ومحركات البحث.", "<img src=\"photo.jpg\" alt=\"Profile photo\">\n<a href=\"https://example.com\">Visit</a>", [
        q("medium", "أي خاصية تحدد رابط وسم a؟", ["src", "href", "alt", "target"], 1),
        q("medium", "لماذا نستخدم alt في الصور؟", ["للحجم فقط", "للوصف وإتاحة الوصول", "لتغيير اللون", "لمنع التحميل"], 1)
      ]),
      lesson("html_4", "medium", "النماذج والحقول", "النماذج تجمع بيانات المستخدم. استخدم input و textarea و button داخل form.", "<form>\n  <input type=\"email\" placeholder=\"Email\">\n  <textarea></textarea>\n  <button type=\"submit\">Send</button>\n</form>", [
        q("medium", "أي نوع input يناسب البريد الإلكتروني؟", ["text", "email", "mailbox", "address"], 1),
        q("medium", "ما فائدة button type=submit؟", ["إرسال النموذج", "مسح الصفحة", "تحميل صورة", "إنشاء جدول"], 0)
      ]),
      lesson("html_5", "advanced", "الوسوم الدلالية", "وسوم مثل header و main و article و footer تجعل الصفحة أوضح للمتصفح وقارئات الشاشة.", "<header></header>\n<main>\n  <article></article>\n</main>\n<footer></footer>", [
        q("advanced", "أي وسم يمثل المحتوى الرئيسي الفريد؟", ["<section>", "<main>", "<aside>", "<nav>"], 1),
        q("advanced", "ما أفضل سبب لاستخدام semantic HTML؟", ["زيادة حجم الملف", "تحسين المعنى والوصول", "إخفاء المحتوى", "إلغاء CSS"], 1)
      ])
    ]
  },
  css: {
    title: { ar: "CSS التنسيق", en: "CSS Styling", zh: "CSS 样式", hi: "CSS स्टाइलिंग", es: "CSS estilos", fr: "Styles CSS" },
    description: { ar: "حسّن شكل صفحاتك بالألوان، المسافات، التخطيط، والتجاوب.", en: "Style pages with colors, spacing, layout, and responsiveness.", zh: "使用颜色、间距、布局和响应式设计美化页面。", hi: "रंग, स्पेसिंग, लेआउट और responsive डिजाइन सीखें।", es: "Da estilo con colores, espacios, diseño y responsive.", fr: "Ajoutez couleurs, espacements, mise en page et responsive." },
    lessons: [
      lesson("css_1", "easy", "مقدمة CSS", "CSS تتحكم في شكل HTML. يمكن كتابتها في ملف خارجي وهو الأفضل للمشاريع.", "body {\n  color: #222;\n  background: #f8fafc;\n}", [
        q("easy", "ما الخاصية التي تغير لون النص؟", ["background", "color", "padding", "display"], 1),
        q("easy", "ما أفضل مكان لـ CSS في مشروع كبير؟", ["ملف خارجي", "داخل كل وسم", "داخل alert", "داخل الصورة"], 0)
      ]),
      lesson("css_2", "easy", "المحددات", "نستخدم . للفئات و # للمعرفات. المحدد يختار العنصر الذي سيتم تنسيقه.", ".card { padding: 16px; }\n#main { max-width: 900px; }", [
        q("easy", "رمز class في CSS هو؟", ["#", ".", "@", "&"], 1),
        q("medium", "أي محدد يختار id اسمه hero؟", [".hero", "#hero", "hero", "*hero"], 1)
      ]),
      lesson("css_3", "medium", "Box Model", "كل عنصر له content ثم padding ثم border ثم margin. فهمها يحل مشاكل التخطيط.", ".box {\n  padding: 12px;\n  border: 1px solid #ccc;\n  margin: 16px;\n}", [
        q("medium", "padding تعني ماذا؟", ["مسافة داخلية", "مسافة خارجية", "لون النص", "نوع الخط"], 0),
        q("medium", "margin تقع أين؟", ["داخل الحدود", "خارج الحدود", "داخل النص", "داخل الصورة"], 1)
      ]),
      lesson("css_4", "medium", "Flexbox", "Flexbox يجعل ترتيب العناصر ومحاذاتها أسهل داخل حاوية واحدة.", ".row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}", [
        q("medium", "لتفعيل Flexbox نستخدم؟", ["display: grid", "display: flex", "position: flex", "float: flex"], 1),
        q("advanced", "أي خاصية تتحكم بالمحور الرئيسي؟", ["align-items", "justify-content", "font-weight", "z-index"], 1)
      ]),
      lesson("css_5", "advanced", "Responsive Design", "استخدم media queries لجعل الصفحة مناسبة للموبايل والتابلت والديسكتوب.", "@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n}", [
        q("advanced", "ما وظيفة media query؟", ["تشغيل الصوت", "تغيير التصميم حسب الشاشة", "حذف HTML", "ضغط الصور"], 1),
        q("advanced", "ماذا تعني max-width: 768px؟", ["أكبر من 768", "حتى 768", "دائماً 768", "لا علاقة بالشاشة"], 1)
      ])
    ]
  },
  js: {
    title: { ar: "JavaScript التفاعلية", en: "JavaScript Interactivity", zh: "JavaScript 交互", hi: "JavaScript इंटरैक्टिविटी", es: "JavaScript interacción", fr: "Interactivité JavaScript" },
    description: { ar: "أضف تفاعلاً للصفحات باستخدام المتغيرات والدوال والأحداث و DOM.", en: "Add interaction with variables, functions, events, and the DOM.", zh: "使用变量、函数、事件和 DOM 添加交互。", hi: "variables, functions, events और DOM से interaction जोड़ें।", es: "Agrega interacción con variables, funciones, eventos y DOM.", fr: "Ajoutez de l'interaction avec variables, fonctions, événements et DOM." },
    lessons: [
      lesson("js_1", "easy", "المتغيرات", "المتغير يخزن قيمة. استخدم let للقيم المتغيرة و const للقيم الثابتة.", "let name = \"Ali\";\nconst year = 2026;\nconsole.log(name);", [
        q("easy", "أي كلمة تنشئ متغيراً يمكن تغييره؟", ["let", "fixed", "html", "style"], 0),
        q("easy", "أين تظهر نتيجة console.log غالباً؟", ["Console", "CSS", "عنوان الصفحة", "ملف الصورة"], 0)
      ]),
      lesson("js_2", "easy", "الدوال", "الدالة تجمع أوامر يمكن تشغيلها أكثر من مرة، وقد تستقبل مدخلات وترجع نتيجة.", "function greet(name) {\n  return \"Hello \" + name;\n}", [
        q("easy", "ما الكلمة التي ترجع قيمة من دالة؟", ["send", "return", "break", "value"], 1),
        q("medium", "ما فائدة parameter في الدالة؟", ["لون الدالة", "إدخال قيمة للدالة", "حذف الدالة", "إيقاف الصفحة"], 1)
      ]),
      lesson("js_3", "medium", "الأحداث", "الأحداث مثل click و input تحدث عندما يتفاعل المستخدم مع الصفحة.", "button.addEventListener(\"click\", function () {\n  alert(\"Clicked\");\n});", [
        q("medium", "ما الدالة المستخدمة للاستماع لحدث؟", ["listen()", "addEventListener()", "eventNow()", "clicker()"], 1),
        q("medium", "حدث click يحدث عند؟", ["تحميل CSS", "النقر", "حذف عنصر", "فتح ملف"], 1)
      ]),
      lesson("js_4", "medium", "DOM", "DOM يسمح بتعديل عناصر الصفحة باستخدام JavaScript.", "const title = document.querySelector(\"h1\");\ntitle.textContent = \"New title\";", [
        q("medium", "querySelector ترجع ماذا؟", ["عنصر من الصفحة", "لون", "ملف", "قاعدة بيانات"], 0),
        q("advanced", "أي خاصية تغير النص فقط؟", ["innerHTML", "textContent", "src", "href"], 1)
      ]),
      lesson("js_5", "advanced", "المصفوفات", "المصفوفة تخزن قائمة، ويمكن استخدام map و filter لمعالجة عناصرها.", "const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);", [
        q("advanced", "ما وظيفة map غالباً؟", ["تعديل كل عنصر وإرجاع مصفوفة", "حذف الملف", "إرسال طلب", "تغيير CSS فقط"], 0),
        q("advanced", "كيف تصل لأول عنصر؟", ["arr[0]", "arr[1]", "arr.first()", "arr.start"], 0)
      ])
    ]
  }
};

const coursePacks = {
  python: pack("Python", "تعلم Python من الصفر: المتغيرات، الشروط، الحلقات، والدوال.", [
    lesson("python_1", "easy", "البداية والمتغيرات", "Python لغة سهلة ومناسبة للمبتدئين. تبدأ بتخزين البيانات في متغيرات وطباعتها.", "name = \"Ali\"\nage = 20\nprint(name, age)", [
      q("easy", "في Python، لماذا لا نحتاج غالباً إلى كتابة نوع المتغير عند إنشائه؟", ["لأن Python تحدد النوع تلقائياً وقت التشغيل", "لأن Python لا تحتوي على أنواع", "لأن كل شيء رقم", "لأن print يحدد النوع"], 0),
      q("easy", "ما وظيفة print في المثال؟", ["عرض قيمة على الشاشة", "حذف متغير", "إنشاء ملف CSS", "إغلاق البرنامج"], 0)
    ]),
    lesson("python_2", "easy", "الشروط والحلقات", "استخدم if لاتخاذ قرار، وfor أو while لتكرار كود أكثر من مرة.", "score = 80\nif score >= 50:\n    print(\"Pass\")\n\nfor i in range(3):\n    print(i)", [
      q("easy", "ما الفكرة الأساسية من if؟", ["تنفيذ كود عند تحقق شرط", "رسم صفحة HTML", "تعريف لون", "حذف حلقة"], 0),
      q("medium", "لماذا المسافات البادئة مهمة في Python؟", ["لأنها تحدد الكتل البرمجية", "لأنها تغير لون النص", "لأنها اختيارية دائماً", "لأنها تخص SQL فقط"], 0)
    ]),
    lesson("python_3", "medium", "الدوال والقوائم", "الدوال تنظم الكود، والقوائم تخزن أكثر من قيمة في مكان واحد.", "def average(nums):\n    return sum(nums) / len(nums)\n\nprint(average([10, 20, 30]))", [
      q("medium", "متى تستخدم list في Python؟", ["عندما تريد تخزين مجموعة قيم مرتبة", "عندما تريد لوناً", "عندما تريد وسم HTML", "عندما تريد قاعدة CSS"], 0),
      q("medium", "ما فائدة return داخل الدالة؟", ["إرجاع نتيجة يمكن استخدامها لاحقاً", "طباعة صورة", "إيقاف الإنترنت", "إنشاء قاعدة بيانات"], 0)
    ])
  ]),
  sql: pack("SQL", "تعلم قواعد البيانات: قراءة البيانات، تصفيتها، وربط الجداول.", [
    lesson("sql_1", "easy", "SELECT و FROM", "SQL تستخدم للتعامل مع قواعد البيانات. أبسط استعلام يقرأ أعمدة من جدول.", "SELECT name, email\nFROM users;", [
      q("easy", "ما وظيفة SELECT؟", ["اختيار الأعمدة المطلوب عرضها", "حذف قاعدة البيانات", "تغيير لون الصفحة", "تشغيل JavaScript"], 0),
      q("easy", "FROM تشير إلى ماذا؟", ["الجدول الذي نقرأ منه", "لون النص", "زر الإرسال", "نوع الصورة"], 0)
    ]),
    lesson("sql_2", "easy", "WHERE و ORDER BY", "WHERE تصفي النتائج، وORDER BY ترتبها.", "SELECT *\nFROM products\nWHERE price > 100\nORDER BY price DESC;", [
      q("easy", "متى تستخدم WHERE؟", ["لتحديد شروط على النتائج", "لرسم جدول HTML", "لتشغيل إعلان", "لتغيير الخط"], 0),
      q("medium", "ماذا تعني DESC في الترتيب؟", ["تنازلي", "تصاعدي", "حذف", "نسخ"], 0)
    ]),
    lesson("sql_3", "medium", "JOIN", "JOIN يربط بيانات من جدولين عندما توجد علاقة بينهما.", "SELECT orders.id, users.name\nFROM orders\nJOIN users ON orders.user_id = users.id;", [
      q("medium", "لماذا نستخدم JOIN؟", ["لجمع بيانات مرتبطة من أكثر من جدول", "لإخفاء الأعمدة", "لتغيير لون SQL", "لإنشاء صورة"], 0),
      q("medium", "ما وظيفة ON في JOIN؟", ["تحديد شرط الربط بين الجدولين", "ترتيب النتائج فقط", "حذف جدول", "تشغيل CSS"], 0)
    ])
  ]),
  typescript: pack("TypeScript", "JavaScript مع أنواع بيانات تساعدك تكتشف الأخطاء مبكراً.", [
    lesson("typescript_1", "easy", "الأنواع الأساسية", "TypeScript تضيف types إلى JavaScript، فتجعل الكود أوضح وأسهل في الصيانة.", "let username: string = \"Ali\";\nlet age: number = 20;\nlet active: boolean = true;", [
      q("easy", "ما فائدة كتابة : string؟", ["توضيح أن القيمة يجب أن تكون نصاً", "تحويل النص لصورة", "حذف المتغير", "تشغيل HTML"], 0),
      q("easy", "ما النوع المناسب لقيمة true؟", ["boolean", "number", "string", "array"], 0)
    ]),
    lesson("typescript_2", "medium", "الدوال والأنواع", "يمكنك تحديد أنواع المدخلات ونوع القيمة الراجعة للدالة.", "function add(a: number, b: number): number {\n  return a + b;\n}", [
      q("medium", "ماذا يعني : number بعد أقواس الدالة؟", ["نوع القيمة التي ترجعها الدالة", "اسم الدالة", "نوع الملف", "عدد الأسطر"], 0),
      q("medium", "ما الخطأ الذي يساعد TypeScript على كشفه هنا؟", ["تمرير نص لدالة تنتظر رقماً", "نسيان لون CSS", "كتابة HTML طويل", "فتح المتصفح"], 0)
    ]),
    lesson("typescript_3", "medium", "Interfaces", "interface تصف شكل object متوقع في الكود.", "interface User {\n  name: string;\n  age: number;\n}\n\nconst user: User = { name: \"Ali\", age: 20 };", [
      q("medium", "متى تستخدم interface؟", ["لوصف شكل كائن وخصائصه", "لتشغيل قاعدة بيانات", "لإضافة إعلان", "لرسم صورة"], 0),
      q("medium", "ما فائدة وصف شكل User؟", ["تقليل أخطاء الخصائص الناقصة أو الخاطئة", "إلغاء JavaScript", "إخفاء البيانات", "تغيير اللغة"], 0)
    ])
  ]),
  java: pack("Java", "لغة قوية لتطبيقات الشركات، Android قديماً، والأنظمة الكبيرة.", [
    lesson("java_1", "easy", "Hello World", "Java تعتمد على classes وmain method كبداية لتشغيل البرنامج.", "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello\");\n  }\n}", [
      q("easy", "أين يبدأ تشغيل برنامج Java غالباً؟", ["داخل main method", "داخل CSS", "داخل SELECT", "داخل صورة"], 0),
      q("easy", "ما وظيفة System.out.println؟", ["طباعة نص", "حذف ملف", "إنشاء جدول", "تغيير لون"], 0)
    ]),
    lesson("java_2", "easy", "المتغيرات والشروط", "Java تحتاج تحديد نوع المتغير بوضوح مثل int وString وboolean.", "int score = 80;\nif (score >= 50) {\n  System.out.println(\"Pass\");\n}", [
      q("easy", "لماذا نكتب int قبل score؟", ["لتحديد أن القيمة رقم صحيح", "لتحديد لون", "لإنشاء رابط", "لإخفاء المتغير"], 0),
      q("medium", "ما فائدة الأقواس {} في Java؟", ["تحديد كتلة الكود", "كتابة تعليق فقط", "تشغيل HTML", "إنشاء قاعدة بيانات"], 0)
    ]),
    lesson("java_3", "medium", "الكائنات", "Java لغة كائنية. class تصف الشكل، وobject نسخة تستخدمها.", "class User {\n  String name;\n}\n\nUser user = new User();\nuser.name = \"Ali\";", [
      q("medium", "ما الفرق بين class وobject؟", ["class قالب وobject نسخة منه", "كلاهما رقم", "object لون", "class قاعدة SQL"], 0),
      q("medium", "لماذا نستخدم new؟", ["لإنشاء object جديد", "لحذف class", "لطباعة نص", "لترتيب جدول"], 0)
    ])
  ]),
  cpp: pack("C++", "لغة قوية للأداء العالي، الألعاب، والأنظمة.", [
    lesson("cpp_1", "easy", "البداية", "C++ تحتاج include وmain، وتستخدم cout للطباعة.", "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Hello\";\n  return 0;\n}", [
      q("easy", "ما وظيفة cout؟", ["طباعة مخرجات", "قراءة قاعدة بيانات", "تنسيق CSS", "إنشاء رابط"], 0),
      q("easy", "لماذا توجد main؟", ["نقطة بداية البرنامج", "اسم صورة", "نوع لون", "وسم HTML"], 0)
    ]),
    lesson("cpp_2", "medium", "الأنواع والحلقات", "C++ تعتمد على أنواع واضحة وتستخدم for للتكرار.", "for (int i = 0; i < 5; i++) {\n  cout << i << endl;\n}", [
      q("medium", "ما معنى i++؟", ["زيادة i بمقدار 1", "حذف i", "تحويل i لنص", "إيقاف الحلقة"], 0),
      q("medium", "متى تستمر الحلقة؟", ["طالما الشرط i < 5 صحيح", "دائماً بلا شرط", "إذا تغير اللون", "إذا وجد HTML"], 0)
    ]),
    lesson("cpp_3", "advanced", "الدوال والمراجع", "الدوال تنظم الكود، والمراجع تساعد على تمرير القيم بكفاءة.", "int add(int a, int b) {\n  return a + b;\n}", [
      q("advanced", "ماذا يحدد int قبل add؟", ["نوع القيمة الراجعة", "اسم الملف", "لون النص", "عدد الحلقات"], 0),
      q("advanced", "لماذا C++ مهمة في الأداء؟", ["تعطي تحكماً أكبر بالذاكرة والتنفيذ", "لأنها HTML", "لأنها تعمل بلا كود", "لأنها لغة تصميم فقط"], 0)
    ])
  ]),
  csharp: pack("C#", "لغة Microsoft المهمة لتطبيقات سطح المكتب، الويب، وUnity.", [
    lesson("csharp_1", "easy", "البداية", "C# تشبه Java في الشكل وتستخدم Main كنقطة بداية.", "Console.WriteLine(\"Hello C#\");", [
      q("easy", "ما وظيفة Console.WriteLine؟", ["طباعة نص", "حذف مشروع", "إضافة CSS", "فتح SQL"], 0),
      q("easy", "أين تستخدم C# كثيراً؟", ["Unity و.NET", "HTML فقط", "صور فقط", "قواعد CSS"], 0)
    ]),
    lesson("csharp_2", "medium", "الأنواع والشروط", "C# لغة typed، فتحدد نوع البيانات مثل string وint.", "string name = \"Ali\";\nint score = 90;\nif (score > 50) Console.WriteLine(\"Pass\");", [
      q("medium", "لماذا نحدد string أو int؟", ["لتوضيح نوع القيمة وتقليل الأخطاء", "لرسم زر", "لتغيير اللغة", "لحذف المتغير"], 0),
      q("medium", "ما وظيفة if؟", ["تنفيذ كود حسب شرط", "طباعة كل شيء", "إلغاء Main", "إنشاء صورة"], 0)
    ]),
    lesson("csharp_3", "medium", "Classes", "class في C# تصف كائناً بخصائص وسلوك.", "class Player {\n  public string Name;\n  public int Score;\n}", [
      q("medium", "ماذا تمثل class Player؟", ["قالب لكائن لاعب", "لون صفحة", "جدول SQL", "وسم HTML"], 0),
      q("medium", "ما معنى public هنا؟", ["يمكن الوصول للخاصية من خارج الكلاس", "حذف الخاصية", "إخفاء النص", "تشغيل CSS"], 0)
    ])
  ]),
  php: pack("PHP", "لغة ويب تعمل على الخادم ومشهورة مع WordPress.", [
    lesson("php_1", "easy", "البداية", "PHP تعمل غالباً داخل الخادم وتكتب بين علامات php.", "<?php\necho \"Hello PHP\";\n?>", [
      q("easy", "ما وظيفة echo؟", ["إخراج نص", "حذف قاعدة بيانات", "تلوين CSS", "إنشاء صورة"], 0),
      q("easy", "PHP تعمل غالباً في أي جانب؟", ["الخادم", "CSS فقط", "الصورة", "المتصفح فقط دائماً"], 0)
    ]),
    lesson("php_2", "medium", "المتغيرات والمصفوفات", "متغيرات PHP تبدأ بعلامة $.", "$name = \"Ali\";\n$skills = [\"HTML\", \"CSS\"];\necho $name;", [
      q("medium", "بماذا يبدأ اسم المتغير في PHP؟", ["$", "#", ".", "@"], 0),
      q("medium", "متى تستخدم array؟", ["لتخزين مجموعة قيم", "لتغيير لون", "لإنشاء وسم", "لإخفاء نص"], 0)
    ]),
    lesson("php_3", "medium", "Forms", "PHP تستطيع قراءة بيانات النماذج المرسلة من HTML.", "$email = $_POST[\"email\"];\necho $email;", [
      q("medium", "ما وظيفة $_POST؟", ["قراءة بيانات مرسلة بطريقة POST", "تنسيق زر", "رسم صورة", "إنشاء CSS"], 0),
      q("medium", "ما المهم قبل عرض بيانات المستخدم؟", ["تنظيفها والتحقق منها", "تكبير الخط فقط", "حذف النموذج", "إغلاق HTML"], 0)
    ])
  ]),
  go: pack("Go", "لغة بسيطة وسريعة للخوادم والخدمات السحابية.", [
    lesson("go_1", "easy", "Hello Go", "Go تبدأ بحزمة package main ودالة main.", "package main\n\nimport \"fmt\"\n\nfunc main() {\n  fmt.Println(\"Hello\")\n}", [
      q("easy", "ما وظيفة fmt.Println؟", ["طباعة نص", "تنسيق CSS", "تشغيل SQL", "حذف ملف"], 0),
      q("easy", "أين يبدأ برنامج Go؟", ["func main", "body", "SELECT", "style"], 0)
    ]),
    lesson("go_2", "medium", "المتغيرات", "Go يمكنه استنتاج النوع باستخدام :=.", "name := \"Ali\"\nage := 20\nfmt.Println(name, age)", [
      q("medium", "ماذا يفعل := في Go؟", ["ينشئ متغيراً مع استنتاج نوعه", "يقارن قيمتين فقط", "يحذف متغير", "يطبع نص"], 0),
      q("medium", "لماذا Go مناسبة للخوادم؟", ["بسيطة وسريعة وتتعامل جيداً مع التزامن", "لأنها CSS", "لأنها لا تحتاج كود", "لأنها خاصة بالصور"], 0)
    ]),
    lesson("go_3", "advanced", "Structs", "struct تصف شكل بيانات مركبة.", "type User struct {\n  Name string\n  Age int\n}", [
      q("advanced", "ما وظيفة struct؟", ["تجميع خصائص مرتبطة في نوع واحد", "تشغيل إعلان", "تغيير لون", "إنشاء HTML"], 0),
      q("advanced", "ما معنى Name string؟", ["خاصية اسمها Name ونوعها نص", "دالة", "حلقة", "شرط"], 0)
    ])
  ]),
  rust: pack("Rust", "لغة أنظمة حديثة تركز على الأمان والأداء.", [
    lesson("rust_1", "easy", "البداية", "Rust تبدأ بدالة main وتستخدم println! للطباعة.", "fn main() {\n  println!(\"Hello Rust\");\n}", [
      q("easy", "ما وظيفة println!؟", ["طباعة نص", "تنسيق صفحة", "تشغيل SQL", "حذف كود"], 0),
      q("easy", "أين يبدأ البرنامج؟", ["fn main", "head", "SELECT", "body"], 0)
    ]),
    lesson("rust_2", "medium", "المتغيرات", "المتغيرات في Rust ثابتة افتراضياً، وتحتاج mut لتغييرها.", "let mut score = 0;\nscore = score + 1;", [
      q("medium", "لماذا نكتب mut؟", ["للسماح بتغيير قيمة المتغير", "لمنع الطباعة", "لإنشاء صورة", "لتشغيل CSS"], 0),
      q("medium", "ما الفكرة التي تشتهر بها Rust؟", ["أمان الذاكرة بدون garbage collector تقليدي", "تصميم الألوان", "HTML فقط", "SQL فقط"], 0)
    ]),
    lesson("rust_3", "advanced", "Ownership", "Ownership نظام يمنع أخطاء ذاكرة كثيرة عبر قواعد واضحة للملكية.", "let name = String::from(\"Ali\");\nlet other = name;", [
      q("advanced", "ما هدف ownership في Rust؟", ["إدارة الذاكرة بأمان", "تغيير لون النص", "إرسال بريد", "بناء HTML"], 0),
      q("advanced", "لماذا قد يبدو Rust أصعب في البداية؟", ["لأنه يفرض قواعد أمان صارمة", "لأنه لا يطبع", "لأنه CSS", "لأنه بلا متغيرات"], 0)
    ])
  ]),
  swift: pack("Swift", "لغة Apple لتطبيقات iPhone وiPad وmacOS.", [
    lesson("swift_1", "easy", "البداية", "Swift تستخدم let للثوابت وvar للمتغيرات.", "let appName = \"Learn\"\nvar score = 0\nprint(appName)", [
      q("easy", "ما الفرق بين let وvar؟", ["let ثابت وvar قابل للتغيير", "كلاهما صور", "let حلقة وvar شرط", "لا فرق"], 0),
      q("easy", "أين تستخدم Swift كثيراً؟", ["تطبيقات Apple", "SQL فقط", "CSS فقط", "WordPress فقط"], 0)
    ]),
    lesson("swift_2", "medium", "الشروط والقوائم", "Swift تستخدم arrays وif لتنظيم البيانات والقرارات.", "let scores = [80, 90]\nif scores[0] > 50 {\n  print(\"Pass\")\n}", [
      q("medium", "كيف تصل لأول عنصر في array؟", ["scores[0]", "scores[1]", "scores.firstOnly", "scores.start()"], 0),
      q("medium", "ما وظيفة if؟", ["تنفيذ كود عند تحقق شرط", "إخفاء التطبيق", "تغيير لغة", "حذف array"], 0)
    ]),
    lesson("swift_3", "medium", "Struct", "struct في Swift تستخدم لبناء نماذج بيانات.", "struct User {\n  let name: String\n  var score: Int\n}", [
      q("medium", "متى تستخدم struct؟", ["لوصف بيانات مثل User أو Product", "لرسم CSS", "لتشغيل SQL", "لحذف تطبيق"], 0),
      q("medium", "ماذا يعني score: Int؟", ["خاصية رقم صحيح", "لون", "دالة HTML", "قاعدة بيانات"], 0)
    ])
  ]),
  kotlin: pack("Kotlin", "لغة Android الحديثة وتعمل أيضاً على الخوادم.", [
    lesson("kotlin_1", "easy", "البداية", "Kotlin تستخدم val للثابت وvar للمتغير.", "val name = \"Ali\"\nvar score = 0\nprintln(name)", [
      q("easy", "ما الفرق بين val وvar؟", ["val ثابت وvar قابل للتغيير", "val صورة وvar رابط", "لا فرق", "var ثابت فقط"], 0),
      q("easy", "أين تستخدم Kotlin كثيراً؟", ["Android", "CSS فقط", "SQL فقط", "HTML فقط"], 0)
    ]),
    lesson("kotlin_2", "medium", "الدوال", "الدوال في Kotlin مختصرة وواضحة.", "fun add(a: Int, b: Int): Int {\n  return a + b\n}", [
      q("medium", "ماذا يعني : Int بعد الدالة؟", ["نوع القيمة الراجعة", "اسم الملف", "لون", "تعليق"], 0),
      q("medium", "ما فائدة fun؟", ["تعريف دالة", "تعريف صورة", "تشغيل CSS", "حذف كود"], 0)
    ]),
    lesson("kotlin_3", "medium", "Null Safety", "Kotlin تساعد في تقليل أخطاء null باستخدام ?.", "var name: String? = null\nprintln(name?.length)", [
      q("medium", "ماذا يعني String? في Kotlin؟", ["القيمة قد تكون نصاً أو null", "القيمة رقم فقط", "القيمة لا تتغير", "القيمة HTML"], 0),
      q("medium", "ما فائدة ?. ؟", ["الوصول الآمن لو لم تكن القيمة null", "حذف النص", "إضافة CSS", "تشغيل SQL"], 0)
    ])
  ]),
  dart: pack("Dart", "لغة Flutter لبناء تطبيقات موبايل متعددة المنصات.", [
    lesson("dart_1", "easy", "البداية", "Dart تستخدم main وprint وتدعم الأنواع الواضحة والاستنتاج.", "void main() {\n  String name = \"Ali\";\n  print(name);\n}", [
      q("easy", "أين يبدأ برنامج Dart؟", ["main", "body", "SELECT", "style"], 0),
      q("easy", "أين يستخدم Dart كثيراً؟", ["Flutter", "SQL فقط", "CSS فقط", "Java فقط"], 0)
    ]),
    lesson("dart_2", "medium", "القوائم والشروط", "Dart تستخدم List لتخزين مجموعة قيم.", "List<int> scores = [80, 90];\nif (scores[0] > 50) {\n  print(\"Pass\");\n}", [
      q("medium", "ماذا يعني List<int>؟", ["قائمة أرقام صحيحة", "قائمة صور", "لون", "زر"], 0),
      q("medium", "ما وظيفة if؟", ["قرار حسب شرط", "حذف القائمة", "تشغيل إعلان", "إغلاق التطبيق"], 0)
    ]),
    lesson("dart_3", "medium", "Classes", "Dart تستخدم classes لبناء كائنات، وهذا مهم في Flutter.", "class User {\n  String name;\n  User(this.name);\n}", [
      q("medium", "ماذا تمثل class User؟", ["قالب لكائن مستخدم", "لون تطبيق", "جدول SQL", "وسم HTML"], 0),
      q("medium", "لماذا Dart مهمة مع Flutter؟", ["لأن Flutter يستخدم Dart لبناء الواجهات والمنطق", "لأنها CSS", "لأنها SQL", "لأنها لا تحتاج كود"], 0)
    ])
  ])
};

Object.assign(courses, coursePacks);

function pack(title, description, lessons) {
  return {
    title: { ar: title, en: title },
    description: { ar: description, en: description },
    lessons
  };
}

const extraQuestionBank = {
  html_1: [
    q("easy", "أنت فتحت ملفاً جديداً وكتبت فيه نصاً عادياً فقط بدون doctype وبدون html وhead وbody. المتصفح سيعرض النص، لكن لماذا لا يعتبر هذا بناءً صحيحاً لصفحة HTML قابلة للتطوير؟", ["لأن المتصفح لا يستطيع عرض أي نص", "لأن الصفحة لا تحتوي على الهيكل الذي يوضح نوع المستند ومكان البيانات ومكان المحتوى", "لأن HTML لا تعمل إلا مع CSS", "لأن العنوان الرئيسي يجب أن يكون دائماً صورة"], 1),
    q("easy", "لو أردت أن تشرح لطالب جديد الفرق بين head و body بأبسط طريقة عملية، أي وصف هو الأقرب للصواب؟", ["head للمعلومات التي تساعد المتصفح ومحركات البحث، وbody للمحتوى الذي يراه المستخدم", "head للصور فقط وbody للأكواد فقط", "head يظهر أسفل الصفحة وbody يظهر في تبويب المتصفح", "لا يوجد فرق حقيقي بينهما"], 0),
    q("medium", "عند بناء صفحة تدريبية من الصفر، ما الترتيب المنطقي الذي تبدأ به قبل إضافة أي تصميم أو JavaScript؟", ["كتابة CSS أولاً ثم حذف HTML", "بناء هيكل HTML واضح ثم إضافة المحتوى الأساسي ثم التفكير في التصميم", "إضافة إعلانات قبل كتابة المحتوى", "استخدام div فقط لكل شيء بدون عناوين"], 1)
  ],
  html_2: [
    q("easy", "طالب كتب <h1>عنوان ثم نسي إغلاق الوسم. الصفحة قد تظهر، لكن ما المشكلة التعليمية المهمة هنا؟", ["الإغلاق المنظم يساعد المتصفح والمطور على فهم بداية ونهاية العنصر", "وسم h1 لا يقبل نصاً", "كل الوسوم يجب أن تكون داخل صورة", "الإغلاق مطلوب فقط في JavaScript"], 0),
    q("medium", "لديك عنوان رئيسي، فقرة شرح، وكلمة مهمة داخل الفقرة. أي اختيار يستخدم الوسوم بمعنى صحيح؟", ["<h1> للعنوان و <p> للفقرة و <strong> للكلمة المهمة", "<p> للعنوان و <h1> للفقرة و <img> للكلمة", "<div> لكل شيء دائماً", "<span> فقط لأنه أسرع"], 0),
    q("medium", "لماذا لا نستخدم h1 فقط لكل العناوين لأنها كبيرة وواضحة؟", ["لأن h1 لا يظهر في المتصفح", "لأن ترتيب h1 وh2 وh3 يعطي معنى وهيكل للصفحة وليس مجرد حجم", "لأن h1 خاص بالصور", "لأن CSS يمنع استخدام h1 أكثر من مرة"], 1)
  ],
  html_3: [
    q("medium", "أنت تضيف صورة لمنتج في صفحة تعليمية. ما أفضل قيمة لـ alt حتى تكون الصفحة مفيدة لو الصورة لم تظهر أو استخدم الزائر قارئ شاشة؟", ["صورة", "منتج", "حقيبة ظهر زرقاء بجيب أمامي", "123"], 2),
    q("medium", "عند إنشاء رابط يفتح موقعاً خارجياً، ما الفكرة الأهم التي يجب أن تفهمها عن href؟", ["href يحدد وجهة الرابط التي سينتقل إليها المستخدم", "href يغير لون الرابط فقط", "href يستخدم مع الصور فقط", "href يمنع المستخدم من الخروج"], 0),
    q("advanced", "لو عندك رابط داخلي لقسم في نفس الصفحة مثل #pricing، ما الشرط المطلوب حتى يعمل الانتقال بشكل صحيح؟", ["وجود عنصر في الصفحة يحمل id مطابقاً مثل id=\"pricing\"", "أن يكون الرابط داخل table", "أن يكون القسم مخفياً", "أن تستخدم src بدلاً من href"], 0)
  ],
  html_4: [
    q("medium", "أنت تصمم نموذج تسجيل بسيط فيه اسم وبريد ورسالة. ما التركيب الأقرب للصواب من ناحية المعنى وسهولة التطوير؟", ["form يحتوي input للاسم وinput type=email للبريد وtextarea للرسالة وزر submit", "div يحتوي صوراً فقط", "table بدون حقول", "button فقط بدون form"], 0),
    q("medium", "لماذا نستخدم type=\"email\" بدلاً من type=\"text\" في حقل البريد عندما يكون ذلك مناسباً؟", ["لأنه يساعد المتصفح على التحقق وإظهار لوحة مفاتيح مناسبة في الموبايل", "لأنه يرسل البريد تلقائياً بدون كود", "لأنه يحول الصفحة إلى تطبيق", "لأنه يمنع كتابة الحروف"], 0),
    q("advanced", "إذا ضغط المستخدم زر الإرسال ولم تضع name أو طريقة معالجة للبيانات، ما الدرس المهم الذي تتعلمه عن النماذج؟", ["شكل النموذج وحده لا يكفي، يجب تحديد كيف ستُقرأ البيانات أو تُرسل", "النماذج لا تعمل في HTML", "textarea لا تقبل نصوصاً", "كل input يجب أن يكون password"], 0)
  ],
  html_5: [
    q("advanced", "في صفحة مقالة تعليمية فيها رأس وقائمة ومحتوى جانبي وتذييل، لماذا استخدام header وnav وmain وaside وfooter أفضل من div لكل شيء؟", ["لأنها تضيف معنى واضحاً يساعد الوصول والتنظيم ومحركات البحث", "لأن div لا يظهر أبداً", "لأن الوسوم الدلالية تضيف ألواناً تلقائياً", "لأنها تلغي الحاجة إلى المحتوى"], 0),
    q("advanced", "متى تستخدم article بدلاً من section في صفحة تعليمية؟", ["عندما يكون المحتوى قطعة مستقلة يمكن فهمها أو مشاركتها وحدها مثل مقال أو درس", "عند أي صورة فقط", "داخل زر الإرسال فقط", "عندما تريد إخفاء النص"], 0),
    q("advanced", "لو كان عندك أكثر من مجموعة روابط للتنقل في الصفحة، ما الوسم الدلالي المناسب حول هذه الروابط غالباً؟", ["nav", "main", "strong", "input"], 0)
  ],
  css_1: [
    q("easy", "طالب كتب style داخل كل عنصر في الصفحة ثم أصبح تعديل لون الموقع كله متعباً. ما الدرس الذي يتعلمه من استخدام ملف CSS خارجي؟", ["الملف الخارجي يجعل التنسيق مركزياً وأسهل في التعديل وإعادة الاستخدام", "الملف الخارجي يمنع HTML من الظهور", "CSS الخارجي يعمل للصور فقط", "لا فرق إطلاقاً في المشاريع الكبيرة"], 0),
    q("easy", "لو أردت تغيير خلفية الصفحة كلها ونصها الأساسي، أين تضع القواعد غالباً؟", ["على body", "على كل حرف داخل الصفحة", "داخل alt", "داخل href"], 0),
    q("medium", "ما الفرق العملي بين CSS وHTML في صفحة ويب؟", ["HTML يصف المحتوى والهيكل، وCSS يتحكم في الشكل والتخطيط", "CSS يكتب قواعد البيانات، وHTML يشغل الخادم", "كلاهما للصور فقط", "HTML يغير الألوان فقط"], 0)
  ],
  css_2: [
    q("easy", "عندك 10 بطاقات في الصفحة وتريد أن تعطيها نفس الشكل. هل تختار class أم id غالباً، ولماذا؟", ["class لأنها قابلة للاستخدام مع عناصر كثيرة", "id لأنه يجب تكراره على كل العناصر", "href لأنه يغير الشكل", "alt لأنه خاص بالتنسيق"], 0),
    q("medium", "إذا كتبت .card في CSS ولم يتغير شكل العنصر، ما أول شيء منطقي تراجعه في HTML؟", ["هل العنصر يحمل class=\"card\" فعلاً", "هل المتصفح متصل بالكهرباء", "هل النص طويل جداً", "هل السؤال صعب"], 0),
    q("medium", "لماذا يجب ألا تكرر نفس id لعناصر كثيرة في نفس الصفحة؟", ["لأن id يفترض أن يحدد عنصراً فريداً، وتكراره يربك CSS وJavaScript", "لأن id لا يعمل مع CSS", "لأن id خاص بالصور", "لأن class ممنوع"], 0)
  ],
  css_3: [
    q("medium", "لديك زر يبدو ملتصقاً بالنص من الداخل وقريباً جداً من العناصر حوله. أي خصائص تفكر فيها أولاً؟", ["padding للمساحة الداخلية وmargin للمسافة الخارجية", "color وfont-weight فقط", "src وhref", "alt وtitle"], 0),
    q("medium", "لو زاد عرض عنصر فجأة بعد إضافة padding وborder، ما المفهوم الذي يفسر ذلك؟", ["Box Model وكيف يتم حساب العرض", "أن HTML توقف عن العمل", "أن اللون تغير", "أن الرابط غير صحيح"], 0),
    q("advanced", "ما فائدة box-sizing: border-box في تخطيطات كثيرة؟", ["يجعل العرض يشمل المحتوى والـpadding والـborder فيسهل التحكم بالحجم", "يخفي الحدود", "يحول العنصر إلى صورة", "يجبر النص أن يكون غامقاً"], 0)
  ],
  css_4: [
    q("medium", "عندك شريط علوي فيه شعار يمين وأزرار يسار وتريد توزيعهم على خط واحد. أي حل Flexbox مناسب غالباً؟", ["display:flex مع justify-content:space-between وalign-items:center", "font-size فقط", "border-radius فقط", "حذف الشعار"], 0),
    q("medium", "ما الفرق بين justify-content وalign-items في flex بشكل مبسط؟", ["الأولى تتحكم غالباً في المحور الرئيسي والثانية في المحور المتقاطع", "كلاهما يغير لون النص فقط", "الأولى للصور والثانية للجداول", "لا يعملان إلا مع HTML"], 0),
    q("advanced", "لو تغير flex-direction إلى column، ماذا يحدث لفهمك للمحور الرئيسي؟", ["المحور الرئيسي يصبح رأسياً، فتتغير نتيجة justify-content", "Flexbox يتوقف نهائياً", "العناصر تختفي", "CSS يحذف HTML"], 0)
  ],
  css_5: [
    q("advanced", "صفحتك جميلة على الكمبيوتر لكنها ضيقة على الهاتف. ما التفكير الصحيح قبل إضافة media query؟", ["تحديد ما الذي يجب أن يتغير في التخطيط عند الشاشة الصغيرة مثل الأعمدة وحجم المسافات", "حذف كل المحتوى", "تكبير كل النصوص دائماً", "إلغاء viewport"], 0),
    q("advanced", "لماذا اختيار وحدات مرنة مثل fr أو % أو max-width قد يساعد في التصميم المتجاوب؟", ["لأنها تسمح للعناصر بالتكيف مع المساحة بدل الاعتماد على أرقام جامدة فقط", "لأنها تمنع CSS من العمل", "لأنها تستخدم للروابط فقط", "لأنها تجعل الموقع مدفوعاً"], 0),
    q("advanced", "ما الخطأ الشائع في responsive design عندما تعتمد على عرض ثابت كبير لكل العناصر؟", ["قد يسبب تمريراً أفقياً وتداخلاً على الشاشات الصغيرة", "يجعل الموقع أسرع دائماً", "يحذف الصور تلقائياً", "يمنع المستخدم من القراءة على الكمبيوتر فقط"], 0)
  ],
  js_1: [
    q("easy", "أنت تحتاج تخزين اسم الطالب ثم تغييره بعد تسجيل الدخول. أي اختيار أنسب ولماذا؟", ["let لأنه يسمح بتغيير القيمة لاحقاً", "const لأنه يجب تغييره دائماً", "style لأنه متغير", "html لأنه يخزن البيانات"], 0),
    q("easy", "متى تختار const بدلاً من let في كود JavaScript بسيط؟", ["عندما لا تنوي إعادة إسناد قيمة المتغير", "عندما تريد حذف المتصفح", "عندما تكتب HTML", "عندما لا يوجد نص"], 0),
    q("medium", "ما الفائدة العملية من console.log أثناء التعلم من الصفر؟", ["يساعدك ترى القيم وتفهم ما يحدث خطوة بخطوة أثناء تنفيذ الكود", "ينشر الموقع على الإنترنت", "يضيف إعلاناً تلقائياً", "يغير خط الصفحة"], 0)
  ],
  js_2: [
    q("easy", "لو كررت نفس كود الترحيب في 10 أماكن، ما فائدة تحويله إلى function؟", ["تكتب المنطق مرة واحدة وتعيد استخدامه بسهولة", "تمنع الصفحة من الفتح", "تجعل HTML غير مهم", "تحذف CSS"], 0),
    q("medium", "ما الفرق بين parameter وargument في مثال function greet(name) ثم greet('Ali')؟", ["name هو parameter داخل تعريف الدالة و'Ali' هي argument وقت التشغيل", "كلاهما CSS", "argument هو لون النص", "parameter لا يستخدم في JavaScript"], 0),
    q("medium", "لماذا return مهمة عندما تريد استخدام ناتج الدالة في مكان آخر؟", ["لأنها تعيد قيمة يمكن تخزينها أو عرضها أو حساب شيء آخر بها", "لأنها تغلق المتصفح", "لأنها تضيف صورة", "لأنها تعمل فقط مع alert"], 0)
  ],
  js_3: [
    q("medium", "عند ضغط المستخدم على زر Start تريد أن يبدأ الاختبار. ما الفكرة الأساسية وراء addEventListener؟", ["ربط حدث المستخدم بدالة تنفذ عند حدوثه", "تغيير HTML إلى CSS", "منع الأزرار من الظهور", "تحميل إعلان فقط"], 0),
    q("medium", "لماذا نضع كود التفاعل بعد وجود العناصر في الصفحة أو بعد تحميلها؟", ["حتى يستطيع JavaScript العثور على العناصر قبل إضافة الأحداث عليها", "حتى تختفي العناصر", "حتى يصبح CSS أسرع", "حتى لا يعمل الزر"], 0),
    q("advanced", "في event listener، لماذا نحتاج أحياناً event.target؟", ["لمعرفة العنصر الذي تسبب في الحدث وقراءة قيمته أو خصائصه", "لتغيير لغة المتصفح فقط", "لإغلاق الصفحة", "لحذف كل الأحداث"], 0)
  ],
  js_4: [
    q("medium", "إذا أردت تغيير عنوان ظاهر في الصفحة بعد اختيار لغة جديدة، أي مفهوم تستخدم؟", ["DOM لأنك تعدل عنصر موجود في الصفحة", "DNS لأنه خاص بالمواقع", "SQL لأنه تصميم", "PNG لأنه صورة"], 0),
    q("medium", "ما الفرق المهم بين textContent وinnerHTML من ناحية الأمان والبساطة؟", ["textContent يضع نصاً فقط، أما innerHTML يفسر HTML وقد يحتاج حذراً مع مدخلات المستخدم", "innerHTML لا يعرض شيئاً", "textContent خاص بالصور", "لا يوجد فرق"], 0),
    q("advanced", "لو querySelector رجعت null ثم حاولت تغيير textContent، ماذا تتوقع؟", ["سيحدث خطأ لأن العنصر غير موجود ويجب التأكد من المحدد", "سيعمل دائماً", "سيتحول النص إلى صورة", "سيتم إنشاء العنصر تلقائياً"], 0)
  ],
  js_5: [
    q("advanced", "عندك قائمة درجات وتريد تحويل كل درجة إلى نسبة مئوية جديدة بدون تغيير المصفوفة الأصلية مباشرة. أي دالة تناسب ذلك؟", ["map لأنها ترجع مصفوفة جديدة من نتائج التحويل", "filter لأنها تجمع الأرقام", "alert لأنها تعدل القائمة", "querySelector لأنها تحسب"], 0),
    q("advanced", "لو تريد استخراج الطلاب الناجحين فقط من مصفوفة درجات، أي دالة تفكر فيها ولماذا؟", ["filter لأنها ترجع العناصر التي تحقق شرطاً معيناً", "map لأنها تحذف الصفحة", "reduce لأنها دائماً تغير CSS", "parseInt لأنها تعرض إعلاناً"], 0),
    q("advanced", "متى يكون reduce مفيداً مقارنة بـ map وfilter؟", ["عندما تريد تلخيص المصفوفة إلى قيمة واحدة مثل مجموع أو متوسط", "عندما تريد اختيار عنصر HTML", "عندما تريد إضافة لون", "عندما تريد فتح رابط"], 0)
  ]
};

Object.entries(extraQuestionBank).forEach(([lessonId, questions]) => {
  const lessonData = Object.values(courses)
    .flatMap(course => course.lessons)
    .find(item => item.id === lessonId);
  if (lessonData) lessonData.questions.push(...questions);
});

const studyPlans = {
  html_1: {
    goals: ["تفهم الفرق بين صفحة ويب عادية وملف HTML منظم.", "تعرف وظيفة doctype وhtml وhead وbody.", "تبني أول صفحة كاملة بنفسك."],
    steps: ["افتح ملفاً باسم index.html واكتب الهيكل الأساسي.", "غيّر النص داخل title ثم لاحظ تغيّر اسم تبويب المتصفح.", "ضع h1 وفقرة داخل body فقط، ثم جرّب وضعها داخل head وشاهد الفرق.", "اكتب تعليقاً HTML يشرح كل جزء في الصفحة."],
    challenge: "ابنِ صفحة تعريف بنفسك فيها عنوان رئيسي، فقرتان، وتعليق داخل الكود يشرح وظيفة body."
  },
  html_2: {
    goals: ["تميّز بين الوسوم التي تعطي معنى والوسوم العامة.", "تستخدم عناوين وفقرات ونصوص مهمة بطريقة صحيحة.", "تفهم لماذا ترتيب الوسوم مهم."],
    steps: ["اكتب صفحة فيها h1 ثم h2 ثم فقرتين.", "استخدم strong لكلمة مهمة وem لكلمة تحتاج تأكيداً.", "افتح DevTools وشاهد كيف تظهر العناصر داخل DOM.", "غيّر h2 إلى p ولاحظ كيف تغير المعنى والشكل الافتراضي."],
    challenge: "اكتب درساً صغيراً من 5 أسطر عن HTML مستخدماً h1 وh2 وp وstrong وem في أماكن منطقية."
  },
  html_3: {
    goals: ["تضيف صورة بطريقة صحيحة.", "تكتب alt مفيداً وليس كلمة عامة.", "تفرق بين رابط خارجي ورابط داخلي."],
    steps: ["أضف صورة وهمية واكتب alt يصف محتوى الصورة بدقة.", "أضف رابطاً خارجياً لموقع تعليمي.", "أضف قسماً في نفس الصفحة له id ثم رابطاً ينتقل إليه.", "جرّب حذف src من الصورة وافهم لماذا يظهر alt."],
    challenge: "ابنِ بطاقة شخصية فيها صورة، اسم، وصف قصير، ورابط ينتقل إلى قسم التواصل في نفس الصفحة."
  },
  html_4: {
    goals: ["تبني نموذجاً بسيطاً لجمع بيانات.", "تختار type المناسب لكل حقل.", "تفهم أن HTML يبني شكل النموذج فقط وأن المعالجة تحتاج كوداً آخر."],
    steps: ["أنشئ form فيه اسم وبريد ورسالة.", "استخدم label لكل حقل واجعل النص واضحاً.", "جرّب type=email واكتب قيمة غير صحيحة.", "أضف زر submit وزر reset ولاحظ الفرق."],
    challenge: "ابنِ نموذج تسجيل لدورة تعليمية فيه الاسم، البريد، مستوى الطالب، ورسالة اختيارية."
  },
  html_5: {
    goals: ["تفهم معنى semantic HTML.", "تقسم الصفحة إلى header وmain وfooter.", "تستخدم article وsection عندما يكون لها معنى."],
    steps: ["حوّل صفحة div عادية إلى صفحة فيها header وnav وmain وfooter.", "ضع درساً كاملاً داخل article.", "ضع روابط التنقل داخل nav.", "راجع الصفحة بدون CSS واسأل: هل المعنى واضح؟"],
    challenge: "ابنِ صفحة مقال كاملة بعناصر دلالية، ثم اكتب بجانب كل عنصر سبب استخدامه."
  },
  css_1: {
    goals: ["تفهم دور CSS مقارنة بـ HTML.", "تربط ملف CSS خارجي بالصفحة.", "تغيّر ألوان وخطوط الصفحة من مكان واحد."],
    steps: ["أنشئ ملف style.css واربطه بـ link.", "غيّر لون body وخلفيته.", "أضف قاعدة للعناوين وقاعدة للفقرات.", "غيّر اللون مرة واحدة وشاهد تأثيره على كل الصفحة."],
    challenge: "صمّم صفحة HTML القديمة بثلاثة ألوان متناسقة وخط واضح ومسافات مريحة."
  },
  css_2: {
    goals: ["تفرق بين class وid.", "تستخدم محددات بسيطة بثقة.", "تعرف كيف تراجع سبب عدم تطبيق التنسيق."],
    steps: ["أضف class باسم card لثلاثة عناصر.", "أضف id لعنصر رئيسي واحد فقط.", "جرّب كتابة اسم class خطأ وشاهد أن CSS لا يطبق.", "استخدم DevTools لتعرف القواعد المطبقة."],
    challenge: "ابنِ ثلاث بطاقات دروس بنفس class، واجعل البطاقة الحالية لها class إضافي active."
  },
  css_3: {
    goals: ["تفهم content وpadding وborder وmargin.", "تعالج مشاكل المسافات بين العناصر.", "تستخدم box-sizing لتسهيل الحسابات."],
    steps: ["أنشئ صندوقاً بعرض ثابت.", "أضف padding ثم border ثم margin واحدة واحدة.", "راقب تغير الحجم والمسافات.", "أضف box-sizing:border-box وقارن النتيجة."],
    challenge: "صمّم زرّين وكارتاً تعليمياً بحيث تكون المسافات الداخلية والخارجية واضحة ومتوازنة."
  },
  css_4: {
    goals: ["تستخدم Flexbox لترتيب العناصر.", "تفرق بين المحور الرئيسي والمتقاطع.", "تبني شريط تنقل بسيط."],
    steps: ["ضع ثلاثة عناصر داخل container.", "أضف display:flex وشاهد ترتيبهم.", "جرّب justify-content وalign-items.", "غيّر flex-direction إلى column وافهم تغير المحاور."],
    challenge: "ابنِ header فيه شعار وقائمة أزرار، واجعله مناسباً للموبايل باستخدام flex-wrap."
  },
  css_5: {
    goals: ["تفهم مشكلة الشاشات الصغيرة.", "تكتب media query مفيدة.", "تجعل التخطيط ينتقل من أعمدة إلى عمود واحد."],
    steps: ["أنشئ grid من بطاقات.", "افتح الصفحة بعرض صغير.", "أضف media query عند 768px.", "حوّل الشبكة إلى عمود واحد وعدل المسافات."],
    challenge: "اجعل صفحة البطاقات تعمل على الموبايل بدون تمرير أفقي وبدون تداخل نصوص."
  },
  js_1: {
    goals: ["تفهم المتغيرات والقيم.", "تعرف متى تستخدم let ومتى تستخدم const.", "تراقب النتائج في console."],
    steps: ["أنشئ متغيراً لاسم الطالب ومتغيراً للعمر.", "اطبع جملة تجمع القيمتين.", "غيّر قيمة let وجرب تغيير const.", "اقرأ رسالة الخطأ وافهم معناها."],
    challenge: "اكتب برنامجاً صغيراً يحسب سنة الميلاد التقريبية من العمر الحالي."
  },
  js_2: {
    goals: ["تفهم لماذا نستخدم الدوال.", "تستقبل مدخلات داخل function.", "ترجع نتيجة باستخدام return."],
    steps: ["اكتب function اسمها greet.", "مرر لها اسماً مختلفاً أكثر من مرة.", "اجعلها ترجع النص بدلاً من طباعته مباشرة.", "خزن النتيجة في متغير واعرضها في console."],
    challenge: "اكتب دالة تحسب درجة الطالب وترجع Excellent أو Good أو Try again حسب الرقم."
  },
  js_3: {
    goals: ["تربط أفعال المستخدم بالكود.", "تستخدم click وinput.", "تفهم event.target."],
    steps: ["أنشئ زر في HTML.", "اختره في JavaScript.", "أضف addEventListener للضغط.", "أضف input واجعل الكتابة فيه تظهر فوراً في console."],
    challenge: "ابنِ عداداً يزيد عند الضغط على زر وينقص عند الضغط على زر آخر."
  },
  js_4: {
    goals: ["تعدل محتوى الصفحة من JavaScript.", "تستخدم querySelector وtextContent.", "تفهم خطر innerHTML مع مدخلات المستخدم."],
    steps: ["اختر h1 وغير نصه.", "اختر فقرة وغير لونها من style.", "أضف class لعنصر عند الضغط على زر.", "جرّب محدداً خاطئاً وشاهد خطأ null."],
    challenge: "ابنِ بطاقة رسالة تتغير حسب الاسم الذي يكتبه المستخدم في input."
  },
  js_5: {
    goals: ["تتعامل مع المصفوفات.", "تستخدم map للتحويل وfilter للاختيار.", "تستخدم reduce للتلخيص."],
    steps: ["أنشئ مصفوفة درجات.", "استخدم map لإضافة 5 درجات لكل طالب.", "استخدم filter لاستخراج الناجحين.", "استخدم reduce لحساب المتوسط."],
    challenge: "ابنِ تقرير درجات صغير يعرض عدد الناجحين والمتوسط وأعلى درجة في console."
  }
};

const state = {
  lang: localStorage.getItem("cap_lang") || "ar",
  theme: localStorage.getItem("cap_theme") || "dark",
  course: localStorage.getItem("cap_course") || "html",
  completed: new Set(JSON.parse(localStorage.getItem("cap_completed") || "[]")),
  selectedQuiz: null,
  activeQuizLessonId: null,
  quizSession: null,
  selectedOption: null
};

if (!["ar", "en"].includes(state.lang)) {
  state.lang = "ar";
  localStorage.setItem("cap_lang", state.lang);
}

function lesson(id, level, title, content, code, questions) {
  return { id, level, title, content, code, questions };
}

function q(level, question, options, correctAnswer) {
  return { level, question, options, correctAnswer };
}

function t(key) {
  return (LANGS[state.lang] && LANGS[state.lang][key]) || LANGS.en[key] || key;
}

function localize(value) {
  if (typeof value === "string") return value;
  return value[state.lang] || value.en || value.ar || "";
}

const enText = {
  "ما هي صفحة HTML؟": "What is an HTML page?",
  "HTML هي هيكل صفحة الويب. نستخدم الوسوم لوصف العناوين والفقرات والصور والروابط.": "HTML is the structure of a web page. We use tags to describe headings, paragraphs, images, and links.",
  "العناصر والوسوم": "Elements and tags",
  "الوسم يبدأ غالباً بفتح وينتهي بإغلاق. بعض الوسوم مثل img لا تحتاج إلى إغلاق.": "A tag usually has an opening and a closing part. Some tags, such as img, do not need a closing tag.",
  "الصور والروابط": "Images and links",
  "استخدم img للصور و a للروابط. خاصية alt مهمة للوصول ومحركات البحث.": "Use img for images and a for links. The alt attribute is important for accessibility and search engines.",
  "النماذج والحقول": "Forms and fields",
  "النماذج تجمع بيانات المستخدم. استخدم input و textarea و button داخل form.": "Forms collect user data. Use input, textarea, and button inside a form.",
  "الوسوم الدلالية": "Semantic tags",
  "وسوم مثل header و main و article و footer تجعل الصفحة أوضح للمتصفح وقارئات الشاشة.": "Tags such as header, main, article, and footer make the page clearer for browsers and screen readers.",
  "مقدمة CSS": "CSS introduction",
  "CSS تتحكم في شكل HTML. يمكن كتابتها في ملف خارجي وهو الأفضل للمشاريع.": "CSS controls how HTML looks. Writing it in an external file is usually best for projects.",
  "المحددات": "Selectors",
  "نستخدم . للفئات و # للمعرفات. المحدد يختار العنصر الذي سيتم تنسيقه.": "We use . for classes and # for IDs. A selector chooses the element that will be styled.",
  "Box Model": "Box Model",
  "كل عنصر له content ثم padding ثم border ثم margin. فهمها يحل مشاكل التخطيط.": "Every element has content, then padding, border, and margin. Understanding this solves many layout problems.",
  "Flexbox": "Flexbox",
  "Flexbox يجعل ترتيب العناصر ومحاذاتها أسهل داخل حاوية واحدة.": "Flexbox makes arranging and aligning items easier inside one container.",
  "Responsive Design": "Responsive Design",
  "استخدم media queries لجعل الصفحة مناسبة للموبايل والتابلت والديسكتوب.": "Use media queries to make a page work well on mobile, tablet, and desktop screens.",
  "JavaScript التفاعلية": "JavaScript Interactivity",
  "أضف تفاعلاً للصفحات باستخدام المتغيرات والدوال والأحداث و DOM.": "Add interaction to pages using variables, functions, events, and the DOM.",
  "المتغيرات": "Variables",
  "المتغير يخزن قيمة. استخدم let للقيم المتغيرة و const للقيم الثابتة.": "A variable stores a value. Use let for values that can change and const for values that should stay fixed.",
  "الدوال": "Functions",
  "الدالة تجمع أوامر يمكن تشغيلها أكثر من مرة، وقد تستقبل مدخلات وترجع نتيجة.": "A function groups commands that can run more than once. It can receive inputs and return a result.",
  "الأحداث": "Events",
  "الأحداث مثل click و input تحدث عندما يتفاعل المستخدم مع الصفحة.": "Events such as click and input happen when the user interacts with the page.",
  "DOM": "DOM",
  "DOM يسمح بتعديل عناصر الصفحة باستخدام JavaScript.": "The DOM lets JavaScript modify page elements.",
  "المصفوفات": "Arrays",
  "المصفوفة تخزن قائمة، ويمكن استخدام map و filter لمعالجة عناصرها.": "An array stores a list. You can use map and filter to process its items.",
  "البداية والمتغيرات": "Getting started and variables",
  "Python لغة سهلة ومناسبة للمبتدئين. تبدأ بتخزين البيانات في متغيرات وطباعتها.": "Python is beginner-friendly. You start by storing data in variables and printing it.",
  "الشروط والحلقات": "Conditions and loops",
  "استخدم if لاتخاذ قرار، وfor أو while لتكرار كود أكثر من مرة.": "Use if to make decisions, and for or while to repeat code.",
  "الدوال والقوائم": "Functions and lists",
  "الدوال تنظم الكود، والقوائم تخزن أكثر من قيمة في مكان واحد.": "Functions organize code, and lists store multiple values in one place.",
  "SELECT و FROM": "SELECT and FROM",
  "SQL تستخدم للتعامل مع قواعد البيانات. أبسط استعلام يقرأ أعمدة من جدول.": "SQL is used to work with databases. The simplest query reads columns from a table.",
  "WHERE و ORDER BY": "WHERE and ORDER BY",
  "WHERE تصفي النتائج، وORDER BY ترتبها.": "WHERE filters results, and ORDER BY sorts them.",
  "JOIN": "JOIN",
  "JOIN يربط بيانات من جدولين عندما توجد علاقة بينهما.": "JOIN combines data from two tables when a relationship exists between them.",
  "الأنواع الأساسية": "Basic types",
  "TypeScript تضيف types إلى JavaScript، فتجعل الكود أوضح وأسهل في الصيانة.": "TypeScript adds types to JavaScript, making code clearer and easier to maintain.",
  "الدوال والأنواع": "Functions and types",
  "يمكنك تحديد أنواع المدخلات ونوع القيمة الراجعة للدالة.": "You can define input types and the return type of a function.",
  "Interfaces": "Interfaces",
  "interface تصف شكل object متوقع في الكود.": "An interface describes the expected shape of an object in code.",
  "Hello World": "Hello World",
  "Java تعتمد على classes وmain method كبداية لتشغيل البرنامج.": "Java uses classes and a main method as the starting point for running a program.",
  "المتغيرات والشروط": "Variables and conditions",
  "Java تحتاج تحديد نوع المتغير بوضوح مثل int وString وboolean.": "Java requires clear variable types such as int, String, and boolean.",
  "الكائنات": "Objects",
  "Java لغة كائنية. class تصف الشكل، وobject نسخة تستخدمها.": "Java is object-oriented. A class describes a shape, and an object is an instance you use.",
  "البداية": "Getting started",
  "C++ تحتاج include وmain، وتستخدم cout للطباعة.": "C++ needs include and main, and uses cout for output.",
  "الأنواع والحلقات": "Types and loops",
  "C++ تعتمد على أنواع واضحة وتستخدم for للتكرار.": "C++ uses explicit types and for loops for repetition.",
  "الدوال والمراجع": "Functions and references",
  "الدوال تنظم الكود، والمراجع تساعد على تمرير القيم بكفاءة.": "Functions organize code, and references help pass values efficiently.",
  "C# تشبه Java في الشكل وتستخدم Main كنقطة بداية.": "C# looks similar to Java and uses Main as an entry point.",
  "C# لغة typed، فتحدد نوع البيانات مثل string وint.": "C# is typed, so you define data types such as string and int.",
  "Classes": "Classes",
  "class في C# تصف كائناً بخصائص وسلوك.": "A class in C# describes an object with properties and behavior.",
  "PHP تعمل غالباً داخل الخادم وتكتب بين علامات php.": "PHP usually runs on the server and is written inside PHP tags.",
  "المتغيرات والمصفوفات": "Variables and arrays",
  "متغيرات PHP تبدأ بعلامة $.": "PHP variables start with a $ sign.",
  "Forms": "Forms",
  "PHP تستطيع قراءة بيانات النماذج المرسلة من HTML.": "PHP can read form data submitted from HTML.",
  "Hello Go": "Hello Go",
  "Go تبدأ بحزمة package main ودالة main.": "Go starts with package main and a main function.",
  "Go يمكنه استنتاج النوع باستخدام :=.": "Go can infer types using :=.",
  "Structs": "Structs",
  "struct تصف شكل بيانات مركبة.": "A struct describes a compound data shape.",
  "Rust تبدأ بدالة main وتستخدم println! للطباعة.": "Rust starts with a main function and uses println! for output.",
  "المتغيرات في Rust ثابتة افتراضياً، وتحتاج mut لتغييرها.": "Rust variables are immutable by default, and need mut to be changed.",
  "Ownership": "Ownership",
  "Ownership نظام يمنع أخطاء ذاكرة كثيرة عبر قواعد واضحة للملكية.": "Ownership is a system that prevents many memory errors through clear ownership rules.",
  "Swift تستخدم let للثوابت وvar للمتغيرات.": "Swift uses let for constants and var for variables.",
  "الشروط والقوائم": "Conditions and lists",
  "Swift تستخدم arrays وif لتنظيم البيانات والقرارات.": "Swift uses arrays and if statements to organize data and decisions.",
  "Struct": "Struct",
  "struct في Swift تستخدم لبناء نماذج بيانات.": "A struct in Swift is used to build data models.",
  "Kotlin تستخدم val للثابت وvar للمتغير.": "Kotlin uses val for constants and var for variables.",
  "الدوال في Kotlin مختصرة وواضحة.": "Kotlin functions are concise and clear.",
  "Null Safety": "Null Safety",
  "Kotlin تساعد في تقليل أخطاء null باستخدام ?.": "Kotlin helps reduce null errors using ?.",
  "Dart تستخدم main وprint وتدعم الأنواع الواضحة والاستنتاج.": "Dart uses main and print, and supports explicit and inferred types.",
  "القوائم والشروط": "Lists and conditions",
  "Dart تستخدم List لتخزين مجموعة قيم.": "Dart uses List to store multiple values.",
  "Dart تستخدم classes لبناء كائنات، وهذا مهم في Flutter.": "Dart uses classes to build objects, which is important in Flutter.",
  "هتتعلم إيه؟": "What will you learn?",
  "تدريب خطوة بخطوة": "Step-by-step practice",
  "تحدي تطبيقي": "Practical challenge"
};

const enQuestionText = {
  "ما الوسم المستخدم للعنوان الرئيسي؟": "Which tag is used for the main heading?",
  "أين يظهر محتوى الصفحة الأساسي؟": "Where does the main page content appear?",
  "ما معنى nesting في HTML؟": "What does nesting mean in HTML?",
  "أي وسم يجعل النص غامقاً؟": "Which tag makes text bold?",
  "أي وسم يستخدم للفقرة؟": "Which tag is used for a paragraph?",
  "أي خاصية تحدد رابط وسم a؟": "Which attribute defines the destination of an a tag?",
  "لماذا نستخدم alt في الصور؟": "Why do we use alt on images?",
  "أي نوع input يناسب البريد الإلكتروني؟": "Which input type is suitable for email?",
  "ما فائدة button type=submit؟": "What does button type=submit do?",
  "أي وسم يمثل المحتوى الرئيسي الفريد؟": "Which tag represents the unique main content?",
  "ما أفضل سبب لاستخدام semantic HTML؟": "What is the best reason to use semantic HTML?",
  "ما الخاصية التي تغير لون النص؟": "Which property changes text color?",
  "ما أفضل مكان لـ CSS في مشروع كبير؟": "What is the best place for CSS in a large project?",
  "رمز class في CSS هو؟": "What symbol represents a class in CSS?",
  "أي محدد يختار id اسمه hero؟": "Which selector targets an id named hero?",
  "padding تعني ماذا؟": "What does padding mean?",
  "margin تقع أين؟": "Where is margin located?",
  "لتفعيل Flexbox نستخدم؟": "What do we use to enable Flexbox?",
  "أي خاصية تتحكم بالمحور الرئيسي؟": "Which property controls the main axis?",
  "ما وظيفة media query؟": "What does a media query do?",
  "ماذا تعني max-width: 768px؟": "What does max-width: 768px mean?",
  "أي كلمة تنشئ متغيراً يمكن تغييره؟": "Which keyword creates a variable that can change?",
  "أين تظهر نتيجة console.log غالباً؟": "Where does console.log output usually appear?",
  "ما الكلمة التي ترجع قيمة من دالة؟": "Which keyword returns a value from a function?",
  "ما فائدة parameter في الدالة؟": "What is the purpose of a function parameter?",
  "ما الدالة المستخدمة للاستماع لحدث؟": "Which function listens for an event?",
  "حدث click يحدث عند؟": "When does a click event happen?",
  "querySelector ترجع ماذا؟": "What does querySelector return?",
  "أي خاصية تغير النص فقط؟": "Which property changes text only?",
  "ما وظيفة map غالباً؟": "What does map usually do?",
  "كيف تصل لأول عنصر؟": "How do you access the first item?",
  "في Python، لماذا لا نحتاج غالباً إلى كتابة نوع المتغير عند إنشائه؟": "In Python, why do we usually not need to write the variable type when creating it?",
  "ما وظيفة print في المثال؟": "What does print do in the example?",
  "ما الفكرة الأساسية من if؟": "What is the main idea of if?",
  "لماذا المسافات البادئة مهمة في Python؟": "Why is indentation important in Python?",
  "متى تستخدم list في Python؟": "When do you use a list in Python?",
  "ما فائدة return داخل الدالة؟": "What is the purpose of return inside a function?",
  "ما وظيفة SELECT؟": "What does SELECT do?",
  "FROM تشير إلى ماذا؟": "What does FROM refer to?",
  "متى تستخدم WHERE؟": "When do you use WHERE?",
  "ماذا تعني DESC في الترتيب؟": "What does DESC mean in sorting?",
  "لماذا نستخدم JOIN؟": "Why do we use JOIN?",
  "ما وظيفة ON في JOIN؟": "What does ON do in a JOIN?",
  "ما فائدة كتابة : string؟": "What is the purpose of writing : string?",
  "ما النوع المناسب لقيمة true؟": "What type is suitable for true?",
  "ماذا يعني : number بعد أقواس الدالة؟": "What does : number after the function parentheses mean?",
  "ما الخطأ الذي يساعد TypeScript على كشفه هنا؟": "What error can TypeScript help catch here?",
  "متى تستخدم interface؟": "When do you use an interface?",
  "ما فائدة وصف شكل User؟": "What is the benefit of describing the shape of User?",
  "أين يبدأ تشغيل برنامج Java غالباً؟": "Where does a Java program usually start?",
  "ما وظيفة System.out.println؟": "What does System.out.println do?",
  "لماذا نكتب int قبل score؟": "Why do we write int before score?",
  "ما فائدة الأقواس {} في Java؟": "What is the purpose of braces {} in Java?",
  "ما الفرق بين class وobject؟": "What is the difference between a class and an object?",
  "لماذا نستخدم new؟": "Why do we use new?",
  "ما وظيفة cout؟": "What does cout do?",
  "لماذا توجد main؟": "Why does main exist?",
  "ما معنى i++؟": "What does i++ mean?",
  "متى تستمر الحلقة؟": "When does the loop continue?",
  "ماذا يحدد int قبل add؟": "What does int before add define?",
  "لماذا C++ مهمة في الأداء؟": "Why is C++ important for performance?",
  "ما وظيفة Console.WriteLine؟": "What does Console.WriteLine do?",
  "أين تستخدم C# كثيراً؟": "Where is C# commonly used?",
  "لماذا نحدد string أو int؟": "Why do we define string or int?",
  "ما وظيفة if؟": "What does if do?",
  "ماذا تمثل class Player؟": "What does class Player represent?",
  "ما معنى public هنا؟": "What does public mean here?",
  "ما وظيفة echo؟": "What does echo do?",
  "PHP تعمل غالباً في أي جانب؟": "Which side does PHP usually run on?",
  "بماذا يبدأ اسم المتغير في PHP؟": "What does a PHP variable name start with?",
  "متى تستخدم array؟": "When do you use an array?",
  "ما وظيفة $_POST؟": "What does $_POST do?",
  "ما المهم قبل عرض بيانات المستخدم؟": "What is important before displaying user data?",
  "ما وظيفة fmt.Println؟": "What does fmt.Println do?",
  "أين يبدأ برنامج Go؟": "Where does a Go program start?",
  "ماذا يفعل := في Go؟": "What does := do in Go?",
  "لماذا Go مناسبة للخوادم؟": "Why is Go suitable for servers?",
  "ما وظيفة struct؟": "What does a struct do?",
  "ما معنى Name string؟": "What does Name string mean?",
  "ما وظيفة println!؟": "What does println! do?",
  "أين يبدأ البرنامج؟": "Where does the program start?",
  "لماذا نكتب mut؟": "Why do we write mut?",
  "ما الفكرة التي تشتهر بها Rust؟": "What idea is Rust famous for?",
  "ما هدف ownership في Rust؟": "What is the goal of ownership in Rust?",
  "لماذا قد يبدو Rust أصعب في البداية؟": "Why can Rust feel harder at first?",
  "ما الفرق بين let وvar؟": "What is the difference between let and var?",
  "أين تستخدم Swift كثيراً؟": "Where is Swift commonly used?",
  "كيف تصل لأول عنصر في array؟": "How do you access the first item in an array?",
  "متى تستخدم struct؟": "When do you use a struct?",
  "ماذا يعني score: Int؟": "What does score: Int mean?",
  "ما الفرق بين val وvar؟": "What is the difference between val and var?",
  "ماذا يعني : Int بعد الدالة؟": "What does : Int after the function mean?",
  "ما فائدة fun؟": "What is fun used for?",
  "ماذا يعني String? في Kotlin؟": "What does String? mean in Kotlin?",
  "ما فائدة ?. ؟": "What is ?. useful for?",
  "أين يبدأ برنامج Dart؟": "Where does a Dart program start?",
  "أين يستخدم Dart كثيراً؟": "Where is Dart commonly used?",
  "ماذا يعني List<int>؟": "What does List<int> mean?",
  "ماذا تمثل class User؟": "What does class User represent?",
  "لماذا Dart مهمة مع Flutter؟": "Why is Dart important with Flutter?"
};

const enOptionText = {
  "<p>": "<p>", "<h1>": "<h1>", "<div>": "<div>", "<span>": "<span>", "head": "head", "body": "body", "title": "title", "meta": "meta",
  "إخفاء الوسوم": "Hiding tags", "وضع عنصر داخل عنصر": "Putting an element inside another element", "تلوين العنصر": "Coloring the element", "حذف العنصر": "Deleting the element",
  "<em>": "<em>", "<strong>": "<strong>", "<small>": "<small>", "<br>": "<br>", "<img>": "<img>", "<a>": "<a>",
  "src": "src", "href": "href", "alt": "alt", "target": "target", "للحجم فقط": "Only for size", "للوصف وإتاحة الوصول": "For description and accessibility", "لتغيير اللون": "To change color", "لمنع التحميل": "To prevent loading",
  "text": "text", "email": "email", "mailbox": "mailbox", "address": "address", "إرسال النموذج": "Submit the form", "مسح الصفحة": "Clear the page", "تحميل صورة": "Load an image", "إنشاء جدول": "Create a table",
  "<section>": "<section>", "<main>": "<main>", "<aside>": "<aside>", "<nav>": "<nav>", "زيادة حجم الملف": "Increasing file size", "تحسين المعنى والوصول": "Improving meaning and accessibility", "إخفاء المحتوى": "Hiding content", "إلغاء CSS": "Canceling CSS",
  "background": "background", "color": "color", "padding": "padding", "display": "display", "ملف خارجي": "External file", "داخل كل وسم": "Inside each tag", "داخل alert": "Inside alert", "داخل الصورة": "Inside the image",
  "#": "#", ".": ".", "@": "@", "&": "&", ".hero": ".hero", "#hero": "#hero", "hero": "hero", "*hero": "*hero",
  "مسافة داخلية": "Internal spacing", "مسافة خارجية": "External spacing", "لون النص": "Text color", "نوع الخط": "Font type", "داخل الحدود": "Inside the border", "خارج الحدود": "Outside the border", "داخل النص": "Inside the text",
  "display: grid": "display: grid", "display: flex": "display: flex", "position: flex": "position: flex", "float: flex": "float: flex", "align-items": "align-items", "justify-content": "justify-content", "font-weight": "font-weight", "z-index": "z-index",
  "تشغيل الصوت": "Play audio", "تغيير التصميم حسب الشاشة": "Change layout based on screen size", "حذف HTML": "Delete HTML", "ضغط الصور": "Compress images", "أكبر من 768": "Greater than 768", "حتى 768": "Up to 768", "دائماً 768": "Always 768", "لا علاقة بالشاشة": "Unrelated to screen size",
  "let": "let", "fixed": "fixed", "html": "html", "style": "style", "Console": "Console", "CSS": "CSS", "عنوان الصفحة": "Page title", "ملف الصورة": "Image file",
  "send": "send", "return": "return", "break": "break", "value": "value", "لون الدالة": "Function color", "إدخال قيمة للدالة": "Passing a value into the function", "حذف الدالة": "Deleting the function", "إيقاف الصفحة": "Stopping the page",
  "listen()": "listen()", "addEventListener()": "addEventListener()", "eventNow()": "eventNow()", "clicker()": "clicker()", "تحميل CSS": "Loading CSS", "النقر": "Clicking", "حذف عنصر": "Deleting an element", "فتح ملف": "Opening a file",
  "عنصر من الصفحة": "An element from the page", "لون": "Color", "ملف": "File", "قاعدة بيانات": "Database", "innerHTML": "innerHTML", "textContent": "textContent",
  "تعديل كل عنصر وإرجاع مصفوفة": "Transform every item and return an array", "حذف الملف": "Delete the file", "إرسال طلب": "Send a request", "تغيير CSS فقط": "Only change CSS",
  "arr[0]": "arr[0]", "arr[1]": "arr[1]", "arr.first()": "arr.first()", "arr.start": "arr.start",
  "لأن Python تحدد النوع تلقائياً وقت التشغيل": "Because Python determines the type automatically at runtime", "لأن Python لا تحتوي على أنواع": "Because Python has no types", "لأن كل شيء رقم": "Because everything is a number", "لأن print يحدد النوع": "Because print defines the type",
  "عرض قيمة على الشاشة": "Show a value on the screen", "حذف متغير": "Delete a variable", "إنشاء ملف CSS": "Create a CSS file", "إغلاق البرنامج": "Close the program",
  "تنفيذ كود عند تحقق شرط": "Run code when a condition is true", "رسم صفحة HTML": "Draw an HTML page", "تعريف لون": "Define a color", "حذف حلقة": "Delete a loop",
  "لأنها تحدد الكتل البرمجية": "Because it defines code blocks", "لأنها تغير لون النص": "Because it changes text color", "لأنها اختيارية دائماً": "Because it is always optional", "لأنها تخص SQL فقط": "Because it only belongs to SQL",
  "عندما تريد تخزين مجموعة قيم مرتبة": "When you want to store an ordered set of values", "عندما تريد لوناً": "When you want a color", "عندما تريد وسم HTML": "When you want an HTML tag", "عندما تريد قاعدة CSS": "When you want a CSS rule",
  "إرجاع نتيجة يمكن استخدامها لاحقاً": "Return a result that can be used later", "طباعة صورة": "Print an image", "إيقاف الإنترنت": "Stop the internet", "إنشاء قاعدة بيانات": "Create a database",
  "اختيار الأعمدة المطلوب عرضها": "Choose the columns to display", "حذف قاعدة البيانات": "Delete the database", "تغيير لون الصفحة": "Change page color", "تشغيل JavaScript": "Run JavaScript",
  "الجدول الذي نقرأ منه": "The table we read from", "زر الإرسال": "Submit button", "نوع الصورة": "Image type",
  "لتحديد شروط على النتائج": "To set conditions on results", "لرسم جدول HTML": "To draw an HTML table", "لتشغيل إعلان": "To run an ad", "لتغيير الخط": "To change font",
  "تنازلي": "Descending", "تصاعدي": "Ascending", "حذف": "Delete", "نسخ": "Copy",
  "لجمع بيانات مرتبطة من أكثر من جدول": "To combine related data from more than one table", "لإخفاء الأعمدة": "To hide columns", "لتغيير لون SQL": "To change SQL color", "لإنشاء صورة": "To create an image",
  "تحديد شرط الربط بين الجدولين": "Define the join condition between the tables", "ترتيب النتائج فقط": "Only sort results", "حذف جدول": "Delete a table", "تشغيل CSS": "Run CSS"
};

Object.assign(enOptionText, {
  "نسخ الكود بدون تشغيل": "Copy the code without running it",
  "كتابة المثال بيدك ثم تغيير قيمة واحدة وتجربة الناتج": "Type the example yourself, then change one value and test the result",
  "إغلاق الدرس فوراً": "Close the lesson immediately",
  "حفظ اسم الدرس فقط": "Only memorize the lesson name",
  "يمسح كل المشروع": "Delete the whole project",
  "يقرأ رسالة الخطأ ويقارن الكود بالمثال خطوة بخطوة": "Read the error message and compare the code with the example step by step",
  "يتجاهل الخطأ": "Ignore the error",
  "يغير اللغة فقط": "Only change the language",
  "لأن البرمجة مهارة تطبيقية تحتاج تجربة وتصحيح": "Because programming is a practical skill that needs testing and debugging",
  "لأن القراءة ممنوعة": "Because reading is forbidden",
  "لأن الكود يعمل وحده": "Because code works by itself",
  "لأن الأسئلة ليس لها فائدة": "Because questions are useless",
  "حل مثال واحد فقط": "Solve only one example",
  "بناء تدريب صغير ثم تعديله بثلاث طرق مختلفة": "Build a small practice task, then modify it in three different ways",
  "مشاهدة العنوان فقط": "Only look at the title",
  "تخطي الاختبار": "Skip the quiz",
  "تقدر تشرحها وتستخدمها في مثال جديد": "You can explain it and use it in a new example",
  "تقدر تكتب اسمها فقط": "You can only write its name",
  "تقدر تغير لون الصفحة فقط": "You can only change the page color",
  "تقدر تغلق المحرر": "You can close the editor",
  "التطبيق خطوة بخطوة": "Practicing step by step",
  "نسخ المثال بدون فهم سبب كل سطر": "Copying the example without understanding why each line exists",
  "تجربة قيم مختلفة": "Testing different values",
  "سؤال نفسك لماذا": "Asking yourself why"
});

function contentText(value) {
  if (state.lang !== "en") return value;
  return enText[value] || enQuestionText[value] || enOptionText[value] || autoEnglish(value);
}

function contentOptions(options) {
  return options.map(option => contentText(option));
}

function autoEnglish(value) {
  if (!/[\u0600-\u06FF]/.test(value)) return value;
  return "Practice this concept step by step, then answer based on the code example and the lesson explanation.";
}

function attemptsKey(lessonId) {
  return `cap_quiz_${lessonId}_total`;
}

function getAttempts(lessonId) {
  return Number(localStorage.getItem(attemptsKey(lessonId)) || "0");
}

function setAttempts(lessonId, count) {
  localStorage.setItem(attemptsKey(lessonId), String(count));
}

function saveCompleted() {
  localStorage.setItem("cap_completed", JSON.stringify([...state.completed]));
}

function applyLanguage() {
  const lang = LANGS[state.lang] || LANGS.ar;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = lang.dir;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById("languageSelect").value = state.lang;
}

function applyTheme() {
  document.body.classList.toggle("light-theme", state.theme === "light");
}

function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  localStorage.setItem("cap_theme", state.theme);
  applyTheme();
}

function renderCourse(courseId = state.course) {
  state.course = courseId;
  localStorage.setItem("cap_course", courseId);
  const course = courses[courseId];
  const view = document.getElementById("courseView");
  const completedInCourse = course.lessons.filter(item => state.completed.has(item.id)).length;
  const completionPercent = Math.round((completedInCourse / course.lessons.length) * 100);

  view.innerHTML = `
        <div class="course-header">
          <h1 class="course-title">${localize(course.title)}</h1>
          <p class="course-description">${localize(course.description)}</p>
          ${courseGuide(course)}
        </div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-number">${course.lessons.length}</div><div class="stat-label">${t("lessons")}</div></div>
      <div class="stat-card"><div class="stat-number">30+</div><div class="stat-label">${t("hours")}</div></div>
      <div class="stat-card"><div class="stat-number">${completionPercent}%</div><div class="stat-label">${t("completion")}</div></div>
      <div class="stat-card"><div class="stat-number">100%</div><div class="stat-label">${t("freeAccess")}</div></div>
    </div>
    ${course.lessons.map((item, index) => lessonCard(item, index)).join("")}
  `;

  updateStats();
  initializeAds();
  if (window.lucide) lucide.createIcons();
}

function courseGuide(course) {
  const title = localize(course.title);
  if (state.lang === "en") {
    return `
      <div class="course-guide">
        <strong>How to study this path:</strong>
        Move through ${title} as a practical path, not a reading list. Spend time typing the examples, solving the practice tasks, and repeating the 30-question quiz until your score improves. A good rhythm is: understand the idea, write the code, break it on purpose, fix it, then explain it in your own words.
      </div>
    `;
  }
  return `
    <div class="course-guide">
      <strong>طريقة مذاكرة المسار:</strong>
      ذاكر ${title} كمسار عملي مش كمجموعة كلام تقرأها بسرعة. اكتب الأمثلة بإيدك، حل التدريبات، وكرر اختبار الـ 30 سؤال لحد ما درجتك تتحسن. أفضل طريقة: افهم الفكرة، اكتب الكود، اكسره بإيدك، صلحه، وبعدها اشرح اللي فهمته بكلامك.
    </div>
  `;
}

function lessonCard(item, index) {
  const done = state.completed.has(item.id);
  const attempts = getAttempts(item.id);
  return `
    <article class="lesson-card">
      <div class="lesson-top">
        <h2 class="lesson-title">${index + 1}. ${contentText(item.title)}</h2>
        <span class="level-badge">${t(item.level)}</span>
      </div>
      <p class="lesson-content">${contentText(item.content)}</p>
      ${deepExplanation(item)}
      ${studyPanel(item.id)}
      <pre class="code-block"><code>${escapeHtml(item.code)}</code></pre>
      <div class="action-row">
        <button class="primary-btn" onclick="completeLesson('${item.id}')">
          <i data-lucide="${done ? "check-circle" : "play"}"></i>
          <span>${done ? t("completed") : t("markDone")}</span>
        </button>
        <button class="secondary-btn" onclick="openQuiz('${item.id}')">
          <i data-lucide="clipboard-check"></i>
          <span>${t("takeQuiz")}</span>
        </button>
        <span class="stat-label">${t("attemptsLeft")}: ${attempts}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${done ? 100 : 0}%"></div></div>
    </article>
    ${index === 1 ? `<div class="ad-slot" data-ad-slot="in-content">${t("adPlaceholder")}</div>` : ""}
  `;
}

function deepExplanation(item) {
  const title = contentText(item.title);
  if (state.lang === "en") {
    return `
      <div class="deep-explain">
        <h3>${t("deepExplanation")}</h3>
        <p>This lesson is not meant to be memorized as a definition. Treat ${title} as a small skill you build through reading, typing, changing, and testing. First understand what problem the idea solves, then look at the code example and ask what each line contributes to the final result.</p>
        <p>When you practice, do not stop after the first successful run. Change names, values, order, and small parts of the example. If the output changes, explain why. If an error appears, read the message slowly and compare your code with the example. This is where real learning happens.</p>
        <ul>
          <li>Write the example by hand once.</li>
          <li>Modify it in at least three small ways.</li>
          <li>Explain the concept in your own words.</li>
          <li>Answer the quiz, then repeat the weak questions.</li>
        </ul>
      </div>
    `;
  }

  return `
    <div class="deep-explain">
      <h3>${t("deepExplanation")}</h3>
      <p>الدرس ده مش المقصود منه إنك تحفظ تعريف ${escapeHtml(item.title)} وخلاص. اعتبره مهارة صغيرة لازم تتبني بالتدريج: تقرأ الفكرة، تكتب المثال بإيدك، تغيّر عليه، وتشوف النتيجة. أهم سؤال تسأله لنفسك هو: الفكرة دي بتحل مشكلة إيه؟ وبعدها تبص على كل سطر في الكود وتسأل: السطر ده عمل إيه؟</p>
      <p>لما تطبق، ما توقفش عند أول مرة الكود يشتغل فيها. غيّر الأسماء، غيّر القيم، بدّل ترتيب بسيط، وراقب الناتج. لو ظهر خطأ، ده جزء من التعلم مش فشل. اقرأ رسالة الخطأ بهدوء وقارن كودك بالمثال خطوة خطوة، لأن اللحظة دي غالباً هي اللي بتثبت المعلومة في دماغك.</p>
      <ul>
        <li>اكتب المثال بإيدك مرة كاملة بدون نسخ مباشر.</li>
        <li>عدّل عليه 3 تعديلات صغيرة وشوف النتيجة.</li>
        <li>اشرح الفكرة لنفسك بكلامك كأنك بتعلم شخص جديد.</li>
        <li>ادخل الاختبار، وبعد النتيجة راجع الأسئلة اللي غلطت فيها.</li>
      </ul>
    </div>
  `;
}

function studyPanel(lessonId) {
  const lessonData = getLessonById(lessonId);
  const plan = studyPlans[lessonId] || createDefaultStudyPlan(lessonData);
  if (!plan) return "";

  return `
    <div class="study-panel">
      <div class="study-block">
        <h3>هتتعلم إيه؟</h3>
        <ul>${plan.goals.map(goal => `<li>${escapeHtml(contentText(goal))}</li>`).join("")}</ul>
      </div>
      <div class="study-block">
        <h3>تدريب خطوة بخطوة</h3>
        <ol>${plan.steps.map(step => `<li>${escapeHtml(contentText(step))}</li>`).join("")}</ol>
      </div>
      <div class="study-block">
        <h3>تحدي تطبيقي</h3>
        <ul><li>${escapeHtml(contentText(plan.challenge))}</li></ul>
      </div>
    </div>
  `;
}

function createDefaultStudyPlan(lessonData) {
  if (!lessonData) return null;
  return {
    goals: [
      state.lang === "en" ? `Understand ${contentText(lessonData.title)} without blind memorization.` : `تفهم فكرة ${lessonData.title} بدون حفظ أعمى.`,
      state.lang === "en" ? "Write the example yourself and modify it more than once." : "تكتب المثال بنفسك وتغير عليه أكثر من مرة.",
      state.lang === "en" ? "Connect the idea to a small problem you can solve with code." : "تربط الفكرة بمشكلة صغيرة يمكن حلها بالكود."
    ],
    steps: [
      state.lang === "en" ? "Read the explanation, then type the example yourself without direct copy-paste." : "اقرأ الشرح ثم اكتب المثال بيدك بدون نسخ مباشر.",
      state.lang === "en" ? "Change variable names and values, then observe the new output." : "غيّر أسماء المتغيرات والقيم وشاهد الناتج الجديد.",
      state.lang === "en" ? "Write two extra lines that use the same idea." : "اكتب سطرين إضافيين يستخدمان نفس الفكرة.",
      state.lang === "en" ? "Explain to yourself why each line exists before moving to the question." : "اشرح لنفسك لماذا كل سطر موجود قبل الانتقال للسؤال."
    ],
    challenge: state.lang === "en"
      ? `Build a small practice task that uses ${contentText(lessonData.title)}, then test it with three different values.`
      : `ابنِ تدريباً صغيراً يستخدم ${lessonData.title}، ثم اختبره بثلاث قيم مختلفة.`
  };
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

window.completeLesson = function(lessonId) {
  state.completed.add(lessonId);
  saveCompleted();
  toast(t("lessonDone"));
  renderCourse();
};

window.openQuiz = function(lessonId) {
  state.activeQuizLessonId = lessonId;
  startQuizSession(lessonId);
};

function startQuizSession(lessonId) {
  state.quizSession = {
    lessonId,
    questions: buildQuizQuestions(lessonId, 30),
    index: 0,
    score: 0,
    answered: false
  };
  showQuizQuestion();
}

function showQuizQuestion() {
  const session = state.quizSession;
  if (!session) return;
  const lessonData = getLessonById(session.lessonId);
  if (!lessonData) return;
  const question = session.questions[session.index];
  state.selectedQuiz = { lessonId: session.lessonId, question };
  state.selectedOption = null;
  session.answered = false;

  document.getElementById("quizTitle").textContent = `${t("takeQuiz")}: ${contentText(lessonData.title)}`;
  document.getElementById("quizInfo").textContent = `${t(lessonData.level)} - ${t("questionProgress")} ${session.index + 1} / ${session.questions.length} - ${t("quizScore")}: ${session.score}`;
  document.getElementById("quizContent").innerHTML = `
    <div class="question-text">${contentText(question.question)}</div>
    ${contentOptions(question.options).map((option, index) => `
      <button class="quiz-option" data-index="${index}" onclick="selectOption(${index})">${escapeHtml(option)}</button>
    `).join("")}
  `;
  const result = document.getElementById("quizResult");
  result.className = "quiz-result";
  result.innerHTML = "";
  document.getElementById("submitQuizBtn").disabled = true;
  document.getElementById("submitQuizBtn").onclick = submitQuiz;
  document.querySelector("#submitQuizBtn span").textContent = t("submitAnswer");
  document.getElementById("quizModal").classList.add("active");
  if (window.lucide) lucide.createIcons();
}

window.selectOption = function(index) {
  state.selectedOption = index;
  document.querySelectorAll(".quiz-option").forEach(btn => {
    btn.classList.toggle("selected", Number(btn.dataset.index) === index);
  });
  document.getElementById("submitQuizBtn").disabled = false;
};

function submitQuiz() {
  if (!state.selectedQuiz || state.selectedOption === null) {
    toast(t("chooseAnswer"));
    return;
  }
  const { lessonId, question } = state.selectedQuiz;
  const isCorrect = state.selectedOption === question.correctAnswer;
  setAttempts(lessonId, getAttempts(lessonId) + 1);
  if (isCorrect && state.quizSession && !state.quizSession.answered) {
    state.quizSession.score += 1;
  }
  if (state.quizSession) state.quizSession.answered = true;

  document.querySelectorAll(".quiz-option").forEach(btn => {
    const index = Number(btn.dataset.index);
    btn.disabled = true;
    if (index === question.correctAnswer) btn.classList.add("correct");
    if (index === state.selectedOption && !isCorrect) btn.classList.add("incorrect");
  });

  const result = document.getElementById("quizResult");
  result.className = `quiz-result show ${isCorrect ? "success" : "failure"}`;
  result.innerHTML = isCorrect
    ? `<strong>${t("correct")}</strong>`
    : `<strong>${t("wrong")}</strong><br>${t("answerIs")}: ${escapeHtml(contentText(question.options[question.correctAnswer]))}`;

  const isLastQuestion = state.quizSession && state.quizSession.index >= state.quizSession.questions.length - 1;
  if (isLastQuestion) {
    showFinalQuizScore();
  } else {
    document.getElementById("submitQuizBtn").onclick = nextQuizQuestion;
    document.getElementById("submitQuizBtn").disabled = false;
    document.querySelector("#submitQuizBtn span").textContent = t("nextQuestion");
  }
  updateStats();
}

function nextQuizQuestion() {
  if (!state.quizSession) return;
  state.quizSession.index += 1;
  showQuizQuestion();
}

function showFinalQuizScore() {
  const session = state.quizSession;
  const result = document.getElementById("quizResult");
  result.className = "quiz-result show success";
  result.innerHTML = `
    <strong>${t("quizFinished")}</strong><br>
    ${t("quizScore")}: ${session.score} / ${session.questions.length}
  `;
  document.getElementById("quizInfo").textContent = `${t("quizFinished")} - ${t("quizScore")}: ${session.score} / ${session.questions.length}`;
  document.getElementById("submitQuizBtn").onclick = () => startQuizSession(session.lessonId);
  document.getElementById("submitQuizBtn").disabled = false;
  document.querySelector("#submitQuizBtn span").textContent = t("restartQuiz");
}

function getLessonById(lessonId) {
  for (const course of Object.values(courses)) {
    const found = course.lessons.find(item => item.id === lessonId);
    if (found) return found;
  }
  return null;
}

function getCourseByLessonId(lessonId) {
  return Object.values(courses).find(course => course.lessons.some(item => item.id === lessonId));
}

function buildQuizQuestions(lessonId, count) {
  const lessonData = getLessonById(lessonId);
  const course = getCourseByLessonId(lessonId);
  const basePool = [
    ...(lessonData?.questions || []),
    ...(course ? course.lessons.flatMap(item => item.questions || []) : [])
  ];
  const expandedPool = [...basePool, ...createPracticeQuestions(lessonData)];
  const safePool = expandedPool.length ? expandedPool : [
    q("easy", "ما أفضل طريقة للتعلم من هذا الدرس؟", ["قراءة المثال فقط", "كتابة المثال وتعديله وتجربته", "تجاهل الكود", "حفظ السؤال فقط"], 1)
  ];
  return Array.from({ length: count }, (_, index) => safePool[index % safePool.length]);
}

function createPracticeQuestions(lessonData) {
  if (!lessonData) return [];
  const title = lessonData.title;
  return [
    q(lessonData.level, `بعد قراءة درس ${title}، ما أول خطوة عملية تثبت أنك فهمت الفكرة؟`, ["نسخ الكود بدون تشغيل", "كتابة المثال بيدك ثم تغيير قيمة واحدة وتجربة الناتج", "إغلاق الدرس فوراً", "حفظ اسم الدرس فقط"], 1),
    q(lessonData.level, `لو ظهر خطأ أثناء تطبيق ${title}، ما التصرف الأفضل للطالب؟`, ["يمسح كل المشروع", "يقرأ رسالة الخطأ ويقارن الكود بالمثال خطوة بخطوة", "يتجاهل الخطأ", "يغير اللغة فقط"], 1),
    q(lessonData.level, `لماذا لا يكفي أن تقرأ شرح ${title} بدون كتابة كود؟`, ["لأن البرمجة مهارة تطبيقية تحتاج تجربة وتصحيح", "لأن القراءة ممنوعة", "لأن الكود يعمل وحده", "لأن الأسئلة ليس لها فائدة"], 0),
    q(lessonData.level, `ما أفضل طريقة لتحويل ${title} من معلومة محفوظة إلى مهارة؟`, ["حل مثال واحد فقط", "بناء تدريب صغير ثم تعديله بثلاث طرق مختلفة", "مشاهدة العنوان فقط", "تخطي الاختبار"], 1),
    q(lessonData.level, `إذا فهمت ${title}، ما العلامة الأقوى على ذلك؟`, ["تقدر تشرحها وتستخدمها في مثال جديد", "تقدر تكتب اسمها فقط", "تقدر تغير لون الصفحة فقط", "تقدر تغلق المحرر"], 0),
    q(lessonData.level, `ما الخطأ التعليمي الشائع عند دراسة ${title}؟`, ["التطبيق خطوة بخطوة", "نسخ المثال بدون فهم سبب كل سطر", "تجربة قيم مختلفة", "سؤال نفسك لماذا"], 1)
  ];
}

function updateStats() {
  document.getElementById("completedCount").textContent = state.completed.size;
  const attempts = Object.values(courses)
    .flatMap(course => course.lessons)
    .reduce((sum, item) => sum + getAttempts(item.id), 0);
  document.getElementById("attemptsCount").textContent = `${attempts}`;
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2800);
}

function initializeAds() {
  if (!ADSENSE_CLIENT) return;

  if (!document.querySelector("script[data-adsense-script]")) {
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.adsenseScript = "true";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    document.head.appendChild(script);
  }

  document.querySelectorAll(".ad-slot").forEach(slot => {
    const adName = slot.dataset.adSlot;
    const adSlot = ADSENSE_SLOTS[adName];
    if (!adSlot || slot.dataset.loaded === "true") return;

    slot.dataset.loaded = "true";
    slot.innerHTML = `
      <ins class="adsbygoogle"
        style="display:block"
        data-ad-client="${ADSENSE_CLIENT}"
        data-ad-slot="${adSlot}"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
    `;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.warn("AdSense could not load yet", error);
    }
  });
}

function closeQuiz() {
  document.getElementById("quizModal").classList.remove("active");
  state.activeQuizLessonId = null;
  state.quizSession = null;
  document.getElementById("submitQuizBtn").onclick = submitQuiz;
  document.querySelector("#submitQuizBtn span").textContent = t("submitAnswer");
  renderCourse();
}

document.querySelectorAll(".sidebar-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".sidebar-item").forEach(btn => btn.classList.remove("active"));
    item.classList.add("active");
    renderCourse(item.dataset.course);
  });
});

const languageSelect = document.getElementById("languageSelect");
if (languageSelect) {
  languageSelect.addEventListener("change", event => {
    state.lang = event.target.value;
    localStorage.setItem("cap_lang", state.lang);
    applyLanguage();
    renderCourse();
  });
}

const contactBtn = document.getElementById("contactBtn");
if (contactBtn) {
  contactBtn.addEventListener("click", () => scrollToContactSection());
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      toast("من فضلك أكمل كل الحقول");
      return;
    }

    const subject = encodeURIComponent("رسالة عبر موقع Code Academy Pro");
    const body = encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\n\n${message}`);
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
    form.reset();
    toast("تم فتح برنامج البريد لإرسال رسالتك");
  });
}

const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
  themeBtn.addEventListener("click", toggleTheme);
}

document.getElementById("submitQuizBtn").onclick = submitQuiz;
document.getElementById("closeQuizBtn").addEventListener("click", closeQuiz);
document.getElementById("quizModal").addEventListener("click", event => {
  if (event.target.id === "quizModal") closeQuiz();
});

function scrollToContactSection() {
  const section = document.getElementById("contactSection");
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  const card = section.querySelector(".contact-card");
  if (!card) return;
  card.classList.add("highlight");
  setTimeout(() => card.classList.remove("highlight"), 2000);
  toast("تم التوجيه إلى قسم التواصل");
}

function updateContactLink() {
  const contactAnchor = document.querySelector('.contact-item a[href^="mailto:"]');
  if (!contactAnchor) return;
  contactAnchor.href = `mailto:${CONTACT_EMAIL}`;
  contactAnchor.textContent = CONTACT_EMAIL;
}

applyLanguage();
applyTheme();
document.querySelectorAll(".sidebar-item").forEach(btn => btn.classList.remove("active"));
document.querySelector(`.sidebar-item[data-course="${state.course}"]`)?.classList.add("active");
renderCourse();
updateContactLink();
if (window.lucide) lucide.createIcons();
