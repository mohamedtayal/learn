import { useState } from 'react'
import { Search, Filter, Grid, List } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { courses } from '../data/courses'

const categories = ["الكل", "تطوير الويب", "البرمجة", "التصميم", "التسويق", "تطوير التطبيقات", "الذكاء الاصطناعي"]
const levels = ["الكل", "مبتدئ", "متوسط", "متقدم"]

function Courses() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [selectedLevel, setSelectedLevel] = useState('الكل')
  const [showFreeOnly, setShowFreeOnly] = useState(false)

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.includes(searchTerm) || course.description.includes(searchTerm)
    const matchesCategory = selectedCategory === 'الكل' || course.category === selectedCategory
    const matchesLevel = selectedLevel === 'الكل' || course.level === selectedLevel
    const matchesFree = !showFreeOnly || course.isFree
    return matchesSearch && matchesCategory && matchesLevel && matchesFree
  })

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">استكشف الدورات</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            اختر من بين أكثر من 200 دورة في مختلف المجالات وابدأ رحلة التعلم
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-gray-800/50 rounded-2xl p-6 mb-8 border border-gray-700/50">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="ابحث عن دورة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl pr-12 pl-4 py-3 focus:outline-none focus:border-primary"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Level Filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            >
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>

          {/* Free Only Toggle */}
          <div className="mt-4 flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showFreeOnly}
                onChange={(e) => setShowFreeOnly(e.target.checked)}
                className="w-5 h-5 rounded border-gray-600 text-primary focus:ring-primary"
              />
              <span className="text-gray-300">عرض الدورات المجانية فقط</span>
            </label>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-400">
            عرض <span className="text-white font-bold">{filteredCourses.length}</span> دورة
          </p>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">لم يتم العثور على دورات مطابقة</p>
            <button 
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('الكل')
                setSelectedLevel('الكل')
                setShowFreeOnly(false)
              }}
              className="mt-4 text-primary hover:underline"
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Courses
