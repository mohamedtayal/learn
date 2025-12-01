import { Link } from 'react-router-dom'
import { ArrowLeft, Play, CheckCircle, BookOpen, Award, Users, Sparkles } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { courses, paths, stats } from '../data/courses'

function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                <span>أكثر من 50,000 طالب يثقون بنا</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                تعلم البرمجة والتصميم
                <span className="gradient-text block">باللغة العربية</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                منصة تعليمية عربية متكاملة تقدم لك دورات احترافية في البرمجة والتصميم والتسويق الرقمي مع شهادات معتمدة
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/courses" className="gradient-bg text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition flex items-center gap-2">
                  ابدأ التعلم مجاناً
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <button className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  شاهد الفيديو التعريفي
                </button>
              </div>
            </div>
            <div className="relative hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600" 
                alt="Students learning"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gray-800 p-4 rounded-xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold">+200 دورة</p>
                    <p className="text-sm text-gray-400">في مختلف المجالات</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">لماذا تختار منصتنا؟</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">نقدم لك تجربة تعليمية فريدة مع أفضل المدربين والمحتوى العربي الاحترافي</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "محتوى عربي احترافي", desc: "دورات مصممة خصيصاً للمتعلم العربي بأعلى جودة" },
              { icon: Users, title: "مجتمع داعم", desc: "انضم لمجتمع من آلاف المتعلمين والمدربين" },
              { icon: Award, title: "شهادات معتمدة", desc: "احصل على شهادات معترف بها في سوق العمل" }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700/50 card-hover">
                <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">الدورات الأكثر شعبية</h2>
              <p className="text-gray-400">اكتشف أفضل الدورات التي يتعلمها الآلاف</p>
            </div>
            <Link to="/courses" className="hidden md:flex items-center gap-2 text-primary hover:underline">
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.slice(0, 6).map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section id="paths" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">مسارات التعلم</h2>
            <p className="text-gray-400">اختر مسارك وابدأ رحلتك نحو الاحتراف</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {paths.map(path => (
              <div key={path.id} className="relative group overflow-hidden rounded-2xl card-hover">
                <img src={path.image} alt={path.title} className="w-full h-64 object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-t ${path.color} opacity-80`}></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-xl font-bold mb-2">{path.title}</h3>
                  <p className="text-white/80 text-sm mb-4">{path.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span>{path.courses} دورات</span>
                    <span>•</span>
                    <span>{path.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="gradient-bg rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">ابدأ رحلة التعلم اليوم</h2>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">انضم لأكثر من 50,000 طالب يتعلمون معنا واحصل على وصول مجاني لأكثر من 20 دورة</p>
              <Link to="/courses" className="inline-block bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
                سجل مجاناً الآن
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
