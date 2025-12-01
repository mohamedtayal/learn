import { GraduationCap, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold">المنصة التعليمية</span>
            </div>
            <p className="text-gray-400 text-sm">
              منصة تعليمية عربية متخصصة في تقديم دورات احترافية في البرمجة والتصميم والتسويق الرقمي.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-primary transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-white transition">الرئيسية</Link></li>
              <li><Link to="/courses" className="hover:text-white transition">الدورات</Link></li>
              <li><a href="#" className="hover:text-white transition">المسارات</a></li>
              <li><a href="#" className="hover:text-white transition">المدونة</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">الدعم</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">مركز المساعدة</a></li>
              <li><a href="#" className="hover:text-white transition">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-white transition">تواصل معنا</a></li>
              <li><a href="#" className="hover:text-white transition">الشروط والأحكام</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">النشرة البريدية</h4>
            <p className="text-gray-400 text-sm mb-4">اشترك للحصول على آخر الدورات والعروض</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary"
              />
              <button className="gradient-bg px-4 py-2 rounded-lg text-sm">اشترك</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 المنصة التعليمية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
