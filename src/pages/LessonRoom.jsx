import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export default function LessonRoom() {
  const params = useParams()
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const [status, setStatus] = useState('Loading lesson...')
  const [error, setError] = useState('')
  const [lesson, setLesson] = useState(null)
  const [isTeacher, setIsTeacher] = useState(false)
  const [joined, setJoined] = useState(false)
  const [lessonLoaded, setLessonLoaded] = useState(false)

  const lessonId = params.lessonId ||
    window.location.pathname.split('/').filter(Boolean).pop()

  const stopAudio = () => {
    if (window._lessonAudio) {
      window._lessonAudio.pause()
      window._lessonAudio.currentTime = 0
      window._lessonAudio = null
    }
  }

  const pollForActive = () => {
    const poll = setInterval(async () => {
      const { data } = await supabase
        .from('lessons')
        .select('status, teacher_token, room_url, room_name, student_token')
        .eq('id', lessonId)
        .single()

      if (data?.status === 'active') {
        clearInterval(poll)
        const domain = import.meta.env.VITE_DAILY_DOMAIN || 'prime-talk.daily.co'
        const roomName = data.room_name || `lesson-${lessonId}`
        const roomUrl = data.room_url || `https://${domain}/${roomName}`
        const token = data.student_token
        setLesson(prev => ({ ...prev, ...data }))
        loadDailyAndJoin(roomUrl, token)
      } else if (data?.status === 'declined') {
        clearInterval(poll)
        setError('Teacher declined. Please go back and try again.')
      }
    }, 2000)
  }

  const initLesson = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate('/student/login'); return }

      const { data: profile } = await supabase
        .from('profiles').select('role').eq('id', user.id).single()
      const teacher = profile?.role === 'teacher'
      setIsTeacher(teacher)

      const { data: lessonData, error: e } = await supabase
        .from('lessons').select('*').eq('id', lessonId).single()

      if (e || !lessonData) {
        setError('Lesson not found. ID: ' + lessonId)
        return
      }

      setLesson(lessonData)
      setLessonLoaded(true)
    } catch (e) {
      setError('Error: ' + e.message)
    }
  }

  const loadDailyAndJoin = (roomUrl, token) => {
    setStatus('Connecting to video...')

    const doJoin = () => {
      // Wait for container to be in DOM
      const tryJoin = (attempts = 0) => {
        if (!containerRef.current) {
          if (attempts < 10) {
            setTimeout(() => tryJoin(attempts + 1), 300)
          } else {
            setError('Video container not ready. Please refresh.')
          }
          return
        }
        joinRoom(roomUrl, token)
      }
      tryJoin()
    }

    if (window.DailyIframe) {
      doJoin()
    } else {
      // Remove existing script if any
      const existing = document.querySelector('script[src*="daily-js"]')
      if (existing) {
        doJoin()
        return
      }
      const script = document.createElement('script')
      script.src = 'https://unpkg.com/@daily-co/daily-js'
      script.async = true
      script.onload = () => doJoin()
      script.onerror = () => setError('Failed to load video library. Check your internet connection.')
      document.head.appendChild(script)
    }
  }

  const joinRoom = (roomUrl, token) => {
    try {
      if (!containerRef.current) {
        setError('Video container not ready.')
        return
      }
      // Destroy existing call if any
      if (window._dailyCall) {
        window._dailyCall.destroy().catch(() => {})
        window._dailyCall = null
      }
      const callFrame = window.DailyIframe.createFrame(
        containerRef.current,
        {
          iframeStyle: {
            position: 'absolute',
            top: 0, left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
          },
          showLeaveButton: false,
          showFullscreenButton: true,
        }
      )
      window._dailyCall = callFrame

      callFrame.on('joined-meeting', () => {
        setStatus('')
        setJoined(true)
      })

      callFrame.on('error', (e) => {
        setError('Video error: ' + (e?.errorMsg || 'Unknown error'))
      })

      callFrame.on('left-meeting', () => {
        handleEndLesson()
      })

      const opts = { url: roomUrl }
      if (token) opts.token = token

      callFrame.join(opts).catch(err => {
        setError('Could not join video: ' + err.message)
      })
    } catch (e) {
      setError('Video setup error: ' + e.message)
    }
  }

  const handleEndLesson = async () => {
    if (window._dailyCall) {
      await window._dailyCall.leave().catch(() => {})
      await window._dailyCall.destroy().catch(() => {})
      window._dailyCall = null
    }
    try {
      await supabase.from('lessons')
        .update({ status: 'finished' }).eq('id', lessonId)
    } catch (e) {}
    navigate(isTeacher ? '/teacher/dashboard' : '/student/dashboard')
  }

  useEffect(() => {
    if (!lessonId || lessonId === 'lesson') {
      setError('No lesson ID found.')
      return
    }
    initLesson()
    return () => {
      stopAudio()
      if (window._dailyCall) {
        window._dailyCall.leave().catch(() => {})
        window._dailyCall.destroy().catch(() => {})
        window._dailyCall = null
      }
    }
  }, [lessonId])

  // Once lesson is loaded and container exists, start video
  useEffect(() => {
    if (!lessonLoaded || joined) return
    if (!lesson) return
    const domain = import.meta.env.VITE_DAILY_DOMAIN || 'prime-talk.daily.co'
    const roomName = lesson.room_name || `lesson-${lessonId}`
    const roomUrl = lesson.room_url || `https://${domain}/${roomName}`
    const token = isTeacher ? lesson.teacher_token : lesson.student_token

    if (isTeacher || lesson.status === 'active') {
      loadDailyAndJoin(roomUrl, token)
    } else {
      setStatus('⏳ Waiting for teacher to accept...')
      pollForActive()
    }
  }, [lessonLoaded])

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: '#0D1117',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: 'system-ui, sans-serif',
    }}>
      {/* Header */}
      <div style={{
        height: '56px',
        background: '#0F172A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        flexShrink: 0,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        zIndex: 10,
      }}>
        <span style={{ color: '#0EA5A0', fontWeight: 700, fontSize: '16px' }}>
          🎓 Prime Talk
        </span>
        {lesson && (
          <span style={{ color: '#94A3B8', fontSize: '12px' }}>
            {lesson.duration}min · {lesson.textbook}
          </span>
        )}
        <button onClick={handleEndLesson} style={{
          background: '#EF4444', color: 'white', border: 'none',
          borderRadius: '8px', padding: '8px 14px',
          cursor: 'pointer', fontWeight: 600, fontSize: '13px',
        }}>
          End Lesson
        </button>
      </div>

      {/* Video container */}
      <div style={{
        flex: 1,
        position: 'relative',
        overflow: 'hidden',
        background: '#0D1117',
      }}>
        {/* Status overlay */}
        {(status || error) && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: '16px',
            zIndex: 5, background: '#0D1117', padding: '20px',
          }}>
            {error ? (
              <>
                <div style={{ fontSize: '48px' }}>❌</div>
                <p style={{
                  color: '#EF4444', fontSize: '15px',
                  textAlign: 'center', maxWidth: '300px', margin: 0,
                }}>
                  {error}
                </p>
                <button onClick={() => navigate(-1)} style={{
                  background: '#0EA5A0', color: 'white', border: 'none',
                  borderRadius: '8px', padding: '10px 24px',
                  cursor: 'pointer', fontWeight: 600,
                }}>
                  ← Go Back
                </button>
              </>
            ) : (
              <>
                <div style={{ fontSize: '48px' }}>
                  {status.includes('Waiting') ? '⏳' : '📡'}
                </div>
                <p style={{
                  color: '#94A3B8', fontSize: '16px',
                  margin: 0, textAlign: 'center',
                }}>
                  {status}
                </p>
                {status.includes('Waiting') && (
                  <p style={{ color: '#475569', fontSize: '13px', margin: 0 }}>
                    Stay on this page — you'll join automatically
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* Daily.co iframe mounts here */}
        <div
          ref={containerRef}
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%',
            height: '100%',
          }}
        />
      </div>
    </div>
  )
}
