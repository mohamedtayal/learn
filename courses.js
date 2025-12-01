export const courses = [
  {
    id: 1,
    title: "دورة تطوير الويب الشاملة - من الصفر للاحتراف",
    description: "تعلم HTML, CSS, JavaScript, React وNode.js من البداية حتى بناء مشاريع حقيقية",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=500",
    category: "تطوير الويب",
    duration: "45 ساعة",
    students: "12,500",
    rating: 4.9,
    isFree: false,
    price: 199,
    lessons: 156,
    level: "مبتدئ",
    instructor: {
      name: "أحمد محمد",
      avatar: "https://i.pravatar.cc/150?img=11",
      bio: "مطور ويب محترف بخبرة 10 سنوات"
    },
    curriculum: [
      { title: "مقدمة في تطوير الويب", lessons: 8 },
      { title: "HTML5 الأساسيات", lessons: 12 },
      { title: "CSS3 والتصميم المتجاوب", lessons: 15 },
      { title: "JavaScript من الصفر", lessons: 25 },
      { title: "React.js", lessons: 30 },
      { title: "Node.js و Express", lessons: 20 },
      { title: "مشاريع تطبيقية", lessons: 10 }
    ]
  },
  {
    id: 2,
    title: "دورة تصميم واجهات المستخدم UI/UX",
    description: "احترف تصميم التطبيقات والمواقع باستخدام Figma وأدوات التصميم الحديثة",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
    category: "التصميم",
    duration: "30 ساعة",
    students: "8,200",
    rating: 4.8,
    isFree: false,
    price: 149,
    lessons: 98,
    level: "مبتدئ",
    instructor: {
      name: "سارة أحمد",
      avatar: "https://i.pravatar.cc/150?img=5",
      bio: "مصممة UI/UX في شركات عالمية"
    },
    curriculum: [
      { title: "أساسيات التصميم", lessons: 10 },
      { title: "نظرية الألوان", lessons: 8 },
      { title: "Figma من الصفر", lessons: 20 },
      { title: "تصميم التطبيقات", lessons: 25 },
      { title: "تجربة المستخدم UX", lessons: 15 },
      { title: "مشاريع عملية", lessons: 20 }
    ]
  },
  {
    id: 3,
    title: "أساسيات البرمجة بلغة Python",
    description: "ابدأ رحلتك في عالم البرمجة مع لغة Python السهلة والقوية",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500",
    category: "البرمجة",
    duration: "25 ساعة",
    students: "15,800",
    rating: 4.9,
    isFree: true,
    price: 0,
    lessons: 75,
    level: "مبتدئ",
    instructor: {
      name: "محمد علي",
      avatar: "https://i.pravatar.cc/150?img=12",
      bio: "مهندس برمجيات في Google"
    },
    curriculum: [
      { title: "مقدمة في Python", lessons: 10 },
      { title: "المتغيرات والأنواع", lessons: 12 },
      { title: "الشروط والحلقات", lessons: 15 },
      { title: "الدوال والكلاسات", lessons: 18 },
      { title: "مشاريع تطبيقية", lessons: 20 }
    ]
  },
  {
    id: 4,
    title: "التسويق الرقمي الشامل",
    description: "تعلم استراتيجيات التسويق الرقمي وإدارة الحملات الإعلانية",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    category: "التسويق",
    duration: "35 ساعة",
    students: "9,400",
    rating: 4.7,
    isFree: false,
    price: 179,
    lessons: 110,
    level: "متوسط",
    instructor: {
      name: "ليلى حسن",
      avatar: "https://i.pravatar.cc/150?img=9",
      bio: "خبيرة تسويق رقمي بخبرة 8 سنوات"
    },
    curriculum: [
      { title: "أساسيات التسويق الرقمي", lessons: 15 },
      { title: "التسويق عبر السوشيال ميديا", lessons: 20 },
      { title: "إعلانات Google", lessons: 25 },
      { title: "إعلانات Facebook", lessons: 20 },
      { title: "تحليل البيانات", lessons: 15 },
      { title: "استراتيجيات النمو", lessons: 15 }
    ]
  },
  {
    id: 5,
    title: "تطوير تطبيقات الموبايل بـ React Native",
    description: "ابنِ تطبيقات iOS و Android باستخدام React Native",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500",
    category: "تطوير التطبيقات",
    duration: "40 ساعة",
    students: "6,700",
    rating: 4.8,
    isFree: false,
    price: 229,
    lessons: 130,
    level: "متوسط",
    instructor: {
      name: "خالد عمر",
      avatar: "https://i.pravatar.cc/150?img=8",
      bio: "مطور تطبيقات موبايل محترف"
    },
    curriculum: [
      { title: "مقدمة في React Native", lessons: 10 },
      { title: "المكونات الأساسية", lessons: 20 },
      { title: "التنقل والـ Navigation", lessons: 15 },
      { title: "إدارة الحالة", lessons: 20 },
      { title: "الاتصال بالـ APIs", lessons: 25 },
      { title: "نشر التطبيقات", lessons: 10 }
    ]
  },
  {
    id: 6,
    title: "الذكاء الاصطناعي وتعلم الآلة",
    description: "تعلم أساسيات AI و Machine Learning مع مشاريع عملية",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500",
    category: "الذكاء الاصطناعي",
    duration: "50 ساعة",
    students: "5,200",
    rating: 4.9,
    isFree: false,
    price: 299,
    lessons: 145,
    level: "متقدم",
    instructor: {
      name: "د. فاطمة الزهراء",
      avatar: "https://i.pravatar.cc/150?img=20",
      bio: "دكتوراه في الذكاء الاصطناعي من MIT"
    },
    curriculum: [
      { title: "مقدمة في الذكاء الاصطناعي", lessons: 12 },
      { title: "Python للـ AI", lessons: 15 },
      { title: "تعلم الآلة Machine Learning", lessons: 30 },
      { title: "الشبكات العصبية", lessons: 25 },
      { title: "التعلم العميق Deep Learning", lessons: 30 },
      { title: "مشاريع متقدمة", lessons: 20 }
    ]
  }
]

export const paths = [
  {
    id: 1,
    title: "مسار مطور الويب الكامل",
    description: "من الصفر إلى مطور Full Stack محترف",
    courses: 8,
    duration: "6 أشهر",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "مسار مصمم UI/UX",
    description: "احترف تصميم واجهات المستخدم وتجربة المستخدم",
    courses: 6,
    duration: "4 أشهر",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "مسار علم البيانات",
    description: "تعلم تحليل البيانات والذكاء الاصطناعي",
    courses: 7,
    duration: "5 أشهر",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
    color: "from-green-500 to-emerald-500"
  }
]

export const stats = [
  { value: "50,000+", label: "طالب مسجل" },
  { value: "200+", label: "دورة تدريبية" },
  { value: "50+", label: "مدرب محترف" },
  { value: "95%", label: "نسبة الرضا" }
]
