import { Link } from 'react-router-dom'
import { Menu, X, GraduationCap } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-dark/95 backdrop-blur-sm fixed w-full z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold gradient-text">المنصة التعليمية</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-white transition">الرئيسية</Link>
            <Link to="/courses" className="text-gray-300 hover:text-white transition">الدورات</Link>
            <a href="#paths" className="text-gray-300 hover:text-white transition">المسارات</a>
            <a href="#about" className="text-gray-300 hover:text-white transition">من نحن</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-gray-300 hover:text-white transition px-4 py-2">تسجيل الدخول</button>
            <button className="gradient-bg text-white px-6 py-2 rounded-lg hover:opacity-90 transition">ابدأ الآن</button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark border-t border-gray-800">
          <div className="px-4 py-4 space-y-3">
            <Link to="/" className="block text-gray-300 hover:text-white">الرئيسية</Link>
            <Link to="/courses" className="block text-gray-300 hover:text-white">الدورات</Link>
            <a href="#paths" className="block text-gray-300 hover:text-white">المسارات</a>
            <a href="#about" className="block text-gray-300 hover:text-white">من نحن</a>
            <button className="w-full gradient-bg text-white px-6 py-2 rounded-lg mt-4">ابدأ الآن</button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
