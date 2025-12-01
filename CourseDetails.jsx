import { useParams, Link } from 'react-router-dom'
import { Clock, Users, Star, PlayCircle, CheckCircle, Award, BookOpen, ArrowRight } from 'lucide-react'
import { courses } from '../data/courses'

function CourseDetails() {
  const { id } = useParams()
  const course = courses.find(c => c.id === parseInt(id))

  if (!course) {
    return (
      <div className="pt-24 pb-16 text-center">
        <h1 className="text-2xl font-bold mb-4">الدورة غير موجودة</h1>
        <Link to="/courses" className="text-primary hover:underline">العودة للدورات</Link>
      </div>
    )
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-900 to-dark py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <Link to="/courses" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6">
                <ArrowRight className="w-4 h-4" />
                العودة للدورات
              </Link>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">{course.category}</span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">{course.level}</span>
                {course.isFree && <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">مجاني</span>}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-gray-400 mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-white font-bold">{course.rating}</span>
                  <span>(2,450 تقييم)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{course.students} طالب</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  <span>{course.lessons} درس</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl">
                <img src={course.instructor.avatar} alt={course.instructor.name} className="w-16 h-16 rounded-full" />
                <div>
                  <p className="text-sm text-gray-400">المدرب</p>
                  <p className="font-bold text-lg">{course.instructor.name}</p>
                  <p className="text-sm text-gray-400">{course.instructor.bio}</p>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 rounded-2xl overflow-hidden sticky top-24">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="mb-6">
                    {course.isFree ? (
                      <p className="text-3xl font-bold text-green-400">مجاني</p>
                    ) : (
                      <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-bold">${course.price}</p>
                        <p className="text-gray-400 line-through">${course.price + 100}</p>
                      </div>
                    )}
                  </div>

                  <button className="w-full gradient-bg text-white py-4 rounded-xl font-bold hover:opacity-90 transition mb-4">
                    {course.isFree ? 'ابدأ التعلم مجاناً' : 'اشترك الآن'}
                  </button>

                  <button className="w-full bg-gray-700 text-white py-4 rounded-xl font-bold hover:bg-gray-600 transition mb-6">
                    أضف للمفضلة
                  </button>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span>وصول مدى الحياة</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span>شهادة إتمام معتمدة</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span>ملفات ومشاريع للتحميل</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span>دعم فني مباشر</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="lg:w-2/3">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-primary" />
              محتوى الدورة
            </h2>

            <div className="space-y-4">
              {course.curriculum.map((section, index) => (
                <div key={index} className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden">
                  <div className="p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <h3 className="font-bold">{section.title}</h3>
                    </div>
                    <span className="text-gray-400 text-sm">{section.lessons} درس</span>
                  </div>
                </div>
              ))}
            </div>

            {/* What You'll Learn */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Award className="w-6 h-6 text-primary" />
                ماذا ستتعلم؟
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "فهم أساسيات المجال بشكل متعمق",
                  "بناء مشاريع حقيقية من الصفر",
                  "أفضل الممارسات والمعايير العالمية",
                  "حل المشكلات بطريقة احترافية",
                  "العمل مع الأدوات الحديثة",
                  "الاستعداد لسوق العمل"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CourseDetails
