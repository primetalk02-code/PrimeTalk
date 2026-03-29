import { useEffect, useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/authContext'

const StudentDashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  
  // State
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isMobile, setIsMobile] = useState(false)
  const [activeTab, setActiveTab] = useState('vocabulary')

  // Mock data
  const mockStudent = {
    name: "Alex Johnson",
    level: "B2",
    streak: 12,
    totalLessons: 47,
    totalHours: 19.5,
    avgRating: 4.8
  }

  const mockUpcomingLessons = []
  const mockRecentLessons = []
  const mockFavoriteTeachers = []

  const mockWeeklyActivity = { Mon: 1, Tue: 2, Wed: 0, Thu: 1, Fri: 2, Sat: 1, Sun: 0 }
  const mockSkills = { speaking: 75, grammar: 62, vocabulary: 80 }

  // Effects
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 1024) {
        setSidebarOpen(false)
      } else {
        setSidebarOpen(true)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Helper functions
  const getTimeGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  const getCurrentDate = () => {
    return currentTime.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg transform transition-transform duration-300 z-50 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Logo area */}
        <div className="p-6 border-b border-gray-200">
          <span className="text-xl font-bold text-gray-900">Prime</span>
          <span className="text-xl font-bold text-teal-500">Talk</span>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {[
            { icon: '🏠', label: 'Dashboard', active: true },
            { icon: '🔍', label: 'Browse Teachers' },
            { icon: '📅', label: 'My Lessons' },
            { icon: '📚', label: 'Textbooks' },
            { icon: '💬', label: 'Messages' },
            { icon: '⚙️', label: 'Settings' }
          ].map((item, index) => (
            <div
              key={index}
              onClick={() => {
                if (item.label === "Browse Teachers") navigate("/student/online-teachers")
                if (item.label === "My Lessons") navigate("/student/lessons")
                if (item.label === "Textbooks") navigate("/student/book-lesson")
                if (item.label === "Messages") navigate("/student/messages")
                if (item.label === "Settings") navigate("/student/account")
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                item.active ? 'bg-teal-50 text-teal-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </nav>

        {/* User section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-teal-500 rounded-full flex items-center justify-center text-white font-semibold">
              {(user?.user_metadata?.full_name || 'S').split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 truncate">
                {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student'}
              </div>
              <div className="text-xs text-gray-500">Student</div>
            </div>
            <button 
              onClick={async () => {
                await supabase.auth.signOut()
                navigate('/login')
              }}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              🔒
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* HEADER */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              {/* Mobile menu button */}
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                ☰
              </button>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">{getCurrentDate()}</span>
              <button className="p-2 text-gray-600 hover:text-gray-900">🔔</button>
              <div className="w-9 h-9 bg-teal-500 rounded-full flex items-center justify-center text-white font-semibold">
                {(user?.user_metadata?.full_name || 'S').split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="p-6">
          {/* WELCOME BANNER */}
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-6 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {getTimeGreeting()}, {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student'} 👋
                </h2>
                <p className="text-teal-100">
                  Ready to improve your English? Start with an instant lesson or browse our teachers.
                </p>
              </div>
              <div className="hidden md:block">
                <div className="text-right">
                  <div className="text-3xl font-bold">{mockStudent.streak}</div>
                  <div className="text-teal-100 text-sm">Day Streak</div>
                </div>
              </div>
            </div>
          </div>

          {/* PRIMARY ACTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Start Instant Lesson */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">⚡</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Start Instant Lesson</h3>
                  <p className="text-gray-600 text-sm">Connect with available teachers right now</p>
                </div>
              </div>
              <button
                onClick={() => navigate("/student/online-teachers")}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-teal-600 hover:to-teal-700 transition-all"
              >
                Find Available Teachers
              </button>
            </div>

            {/* Book a Teacher */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">📅</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Book a Teacher</h3>
                  <p className="text-gray-600 text-sm">Schedule lessons in advance</p>
                </div>
              </div>
              <button
                onClick={() => navigate("/student/book-lesson")}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all"
              >
                Browse All Teachers
              </button>
            </div>
          </div>

          {/* STATS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {/* Learning Streak */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <span className="text-yellow-600 text-xl">🔥</span>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Day Streak</div>
                  <div className="text-2xl font-bold text-gray-900">{mockStudent.streak}</div>
                </div>
              </div>
              <div className="text-green-600 text-sm font-medium">+2 this week</div>
            </div>

            {/* Total Lessons */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <span className="text-teal-600 text-xl">📚</span>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Lessons</div>
                  <div className="text-2xl font-bold text-gray-900">{mockStudent.totalLessons}</div>
                </div>
              </div>
              <div className="text-green-600 text-sm font-medium">+3 this week</div>
            </div>

            {/* Learning Hours */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <span className="text-indigo-600 text-xl">⏱️</span>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Learning Time</div>
                  <div className="text-2xl font-bold text-gray-900">{mockStudent.totalHours}h</div>
                </div>
              </div>
              <div className="text-green-600 text-sm font-medium">+1.5h</div>
            </div>

            {/* Avg Rating */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <span className="text-yellow-600 text-xl">⭐</span>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Avg Rating</div>
                  <div className="text-2xl font-bold text-gray-900">{mockStudent.avgRating}</div>
                </div>
              </div>
              <div className="text-green-600 text-sm font-medium">From your reviews</div>
            </div>
          </div>

          {/* TWO COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Lessons */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Upcoming Lessons</h3>
                  <button
                    onClick={() => navigate('/student/lessons')}
                    className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                  >
                    View all →
                  </button>
                </div>
                
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📅</div>
                  <p className="font-semibold text-gray-900 mb-2">No upcoming lessons</p>
                  <p className="text-sm">Book a lesson to get started!</p>
                  <button 
                    onClick={() => navigate('/student/book-lesson')}
                    className="mt-4 bg-teal-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-teal-600"
                  >
                    Browse Teachers
                  </button>
                </div>
              </div>

              {/* Recent Lessons */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Lessons</h3>
                  <button
                    onClick={() => navigate('/student/lessons')}
                    className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                  >
                    View all →
                  </button>
                </div>
                
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📚</div>
                  <p className="font-semibold text-gray-900 mb-2">No recent lessons</p>
                  <p className="text-sm">Your lessons will appear here after you complete them</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              {/* My Teachers */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">My Teachers</h3>
                
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">👥</div>
                  <p className="font-semibold text-gray-900 mb-2">No favorite teachers yet</p>
                  <p className="text-sm">Book lessons with teachers to add them here</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => navigate('/student/online-teachers')}
                    className="p-4 border border-gray-200 rounded-lg hover:border-teal-300 hover:bg-teal-50 transition-all text-left"
                  >
                    <div className="text-2xl mb-2">⚡</div>
                    <div className="font-semibold text-gray-900 text-sm">Instant Lesson</div>
                  </button>
                  
                  <button 
                    onClick={() => navigate('/student/book-lesson')}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="text-2xl mb-2">📅</div>
                    <div className="font-semibold text-gray-900 text-sm">Schedule</div>
                  </button>
                  
                  <button 
                    onClick={() => navigate('/student/book-lesson')}
                    className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-left"
                  >
                    <div className="text-2xl mb-2">📚</div>
                    <div className="font-semibold text-gray-900 text-sm">Textbooks</div>
                  </button>
                  
                  <button 
                    onClick={() => navigate('/student/lessons')}
                    className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-all text-left"
                  >
                    <div className="text-2xl mb-2">📊</div>
                    <div className="font-semibold text-gray-900 text-sm">Progress</div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* PROGRESS SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            {/* Weekly Activity */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">This Week</h3>
              
              <div className="flex items-end gap-2 h-20 mt-4">
                {Object.entries(mockWeeklyActivity).map(([day, count], index) => (
                  <div key={day} className="flex flex-col items-center flex-1">
                    <div 
                      className="w-full bg-teal-500 rounded-t"
                      style={{ height: Math.max(count * 20, 4) }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">{day}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center text-gray-600 mt-4 text-sm">
                7 lessons · 3h 45min total
              </div>
            </div>

            {/* Level & Progress */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Level</h3>
              
              <div className="space-y-4">
                <span className="inline-block px-4 py-2 bg-teal-100 text-teal-800 rounded-full font-semibold text-sm">
                  B2 — Upper Intermediate
                </span>
                
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Progress toward C1</span>
                  <span className="font-medium text-gray-900">68%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div className="bg-teal-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>
                
                <div className="space-y-3">
                  {Object.entries(mockSkills).map(([skill, percentage]) => (
                    <div key={skill} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 capitalize">{skill}</span>
                        <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                      </div>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile overlay when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  )
}

export default StudentDashboard