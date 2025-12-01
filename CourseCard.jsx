import { Link } from 'react-router-dom'
import { Clock, Users, Star, PlayCircle } from 'lucide-react'

function CourseCard({ course }) {
  return (
    <Link to={`/course/${course.id}`} className="block">
      <div className="bg-gray-800/50 rounded-2xl overflow-hidden card-hover border border-gray-700/50">
        <div className="relative">
          <img 
            src={course.image} 
            alt={course.title} 
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-3 right-3 bg-primary/90 text-white text-xs px-3 py-1 rounded-full">
            {course.category}
          </div>
          {course.isFree && (
            <div className="absolute top-3 left-3 bg-green-500/90 text-white text-xs px-3 py-1 rounded-full">
              مجاني
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center">
            <PlayCircle className="w-16 h-16 text-white" />
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="font-bold text-lg mb-2 line-clamp-2">{course.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{course.students}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>{course.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <img 
              src={course.instructor.avatar} 
              alt={course.instructor.name}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm text-gray-300">{course.instructor.name}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard
