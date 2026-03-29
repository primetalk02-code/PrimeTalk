import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { JaaSMeeting } from '@jitsi/react-sdk';
import { supabase } from '../lib/supabaseClient';

export default function LessonRoom() {
  const params = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [isTeacher, setIsTeacher] = useState(false);
  const [error, setError] = useState('');
  const [isJitsiReady, setIsJitsiReady] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [vocabularyWords, setVocabularyWords] = useState([]);
  const [participantCount, setParticipantCount] = useState(1); // Start with 1 (teacher)

  const lessonId = params.lessonId || params.reservationId ||
    window.location.pathname.split('/').filter(Boolean).pop();

  // Check if user is teacher or student
  useEffect(() => {
    const initUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          navigate('/student/login');
          return;
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        setIsTeacher(profile?.role === 'teacher');
      } catch (e) {
        setError('Error loading user: ' + e.message);
      }
    };

    initUser();
  }, [navigate]);

  // Load lesson data
  useEffect(() => {
    const loadLesson = async () => {
      if (!lessonId || lessonId === 'lesson') {
        setError('No lesson ID found.');
        return;
      }

      try {
        const { data: lessonData, error: e } = await supabase
          .from('lessons')
          .select('*')
          .eq('id', lessonId)
          .single();

        if (e || !lessonData) {
          setError('Lesson not found. ID: ' + lessonId);
          return;
        }

        setLesson(lessonData);
      } catch (e) {
        setError('Error loading lesson: ' + e.message);
      }
    };

    loadLesson();
  }, [lessonId]);

  // Handle Jitsi API ready
  const handleJitsiApiReady = (api) => {
    console.log('Jitsi API ready:', api);
    setIsJitsiReady(true);
    
    // Store API instance globally for controls
    window.jaasInstance = api;
    
    api.addEventListener('videoConferenceJoined', () => {
      console.log('User joined the conference');
    });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, {
        id: Date.now(),
        text: newMessage,
        user: 'You',
        timestamp: new Date().toLocaleTimeString()
      }]);
      setNewMessage('');
    }
  };

  const handleEndLesson = async () => {
    try {
      if (window.jaasInstance) {
        window.jaasInstance.executeCommand('hangup');
      }
      
      await supabase.from('lessons')
        .update({ status: 'finished' })
        .eq('id', lessonId);
    } catch (e) {
      console.error('Error ending lesson:', e);
    }
    
    navigate(isTeacher ? '/teacher/dashboard' : '/student/dashboard');
  };

  const handleControlAction = (action) => {
    if (!window.jaasInstance) return;
    
    switch (action) {
      case 'toggleAudio':
        window.jaasInstance.executeCommand('toggleAudio');
        break;
      case 'toggleVideo':
        window.jaasInstance.executeCommand('toggleVideo');
        break;
      case 'nextPage':
        setCurrentPage(prev => prev + 1);
        break;
      case 'vocabulary':
        // Add sample vocabulary for demonstration
        setVocabularyWords(prev => [...prev, {
          word: 'Conversation',
          definition: 'A talk, especially an informal one, between two or more people.'
        }]);
        break;
      case 'saveNotes':
        // Save notes functionality
        console.log('Notes saved');
        break;
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col">
        <div className="h-14 bg-gray-800 flex items-center justify-between px-4 border-b border-gray-700">
          <span className="text-blue-400 font-bold">🎓 Prime Talk</span>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded"
          >
            ← Go Back
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">❌</div>
            <p className="text-red-400 text-lg mb-4">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col">
        <div className="h-14 bg-gray-800 flex items-center justify-between px-4 border-b border-gray-700">
          <span className="text-blue-400 font-bold">🎓 Prime Talk</span>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">⏳</div>
            <p className="text-gray-400">Loading lesson...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="h-14 bg-gray-800 flex items-center justify-between px-4 border-b border-gray-700 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <span className="text-blue-400 font-bold">🎓 Prime Talk</span>
          <span className="text-gray-400 text-sm">
            {lesson.duration}min · {lesson.textbook || 'Lesson'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm">
            {isTeacher ? 'Teacher View' : 'Student View'}
          </span>
          <button
            onClick={handleEndLesson}
            className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded text-sm font-medium"
          >
            End Lesson
          </button>
        </div>
      </div>

      {/* Main Content Area - Responsive Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop: Video on left, Mobile: Video on top */}
        <div className="flex-1 bg-black relative">
          <JaaSMeeting
            domain="meet.jitsi.si"
            roomName={lesson.room_name || `lesson-${lessonId}`}
            jwt={isTeacher ? lesson.teacher_token : lesson.student_token}
            configOverwrite={{
              toolbarButtons: ['microphone', 'camera', 'hangup'],
              filmstrip: { disabled: false, height: 60 },
              videoQuality: { standard: { maxBitrate: 200000 } },
              prejoinPageEnabled: false,
              disableDeepLinking: true,
              disableInviteFunctions: true,
              disableRemoteMute: true,
              disableModeratorIndicator: true
            }}
            interfaceConfigOverwrite={{
              TOOLBAR_ALWAYS_VISIBLE: false,
              SHOW_JITSI_WATERMARK: false,
              VERTICAL_FILMSTRIP: true,
              FILM_STRIP_MAX_HEIGHT: 60,
              SHOW_WATERMARK_FOR_GUESTS: false,
              SHOW_BRAND_WATERMARK: false,
              SHOW_POWERED_BY: false,
              TOOLBAR_BUTTONS: ['microphone', 'camera', 'hangup'],
              VIDEO_LAYOUT_FIT: 'height'
            }}
            onApiReady={handleJitsiApiReady}
            onParticipantJoined={() => setParticipantCount(prev => prev + 1)}
            onParticipantLeft={() => setParticipantCount(prev => Math.max(1, prev - 1))}
            style={{
              height: '100%',
              width: '100%',
              border: 'none'
            }}
          />
          
          {/* Waiting State Overlay */}
          {participantCount < 2 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <p className="text-white text-xl">Waiting for student to join...</p>
            </div>
          )}
          
          {/* Compact Controls Overlay */}
          <div className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-50 rounded p-2">
            <div className="flex justify-center space-x-2">
              <button
                onClick={() => handleControlAction('toggleAudio')}
                className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm"
              >
                Mic
              </button>
              <button
                onClick={() => handleControlAction('toggleVideo')}
                className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm"
              >
                Cam
              </button>
              <button
                onClick={handleEndLesson}
                className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded text-sm"
              >
                End
              </button>
            </div>
          </div>
        </div>

        {/* Lesson Materials - Desktop: Right side, Mobile: Below video */}
        <div className="w-96 bg-gray-800 border-l border-gray-700 overflow-hidden flex flex-col">
          {/* Lesson Content Area */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="max-w-md mx-auto">
              <h1 className="text-xl font-bold mb-4">Lesson Materials</h1>
              
              {/* Lesson Content */}
              <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-4">
                <h2 className="text-lg font-semibold mb-2">Today's Topic</h2>
                <p className="text-gray-700 mb-4">
                  Welcome to your English lesson! This is the textbook area where you can view 
                  lesson materials, read passages, and follow along with the content.
                </p>
                
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="text-md font-semibold mb-2">Learning Objectives</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>Practice everyday conversation phrases</li>
                      <li>Improve pronunciation and intonation</li>
                      <li>Build confidence in speaking</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-md font-semibold mb-2">Conversation Practice</h3>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-gray-800 font-medium">Teacher:</p>
                      <p className="text-gray-700">"How was your weekend?"</p>
                      <p className="text-gray-800 font-medium mt-2">Student:</p>
                      <p className="text-gray-700">"It was great, thank you! I went to the park."</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vocabulary Section */}
              <div className="bg-gray-700 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Vocabulary</h3>
                  <button
                    onClick={() => handleControlAction('vocabulary')}
                    className="text-gray-400 hover:text-white text-sm"
                  >
                    Add Word
                  </button>
                </div>
                
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {vocabularyWords.length === 0 ? (
                    <p className="text-gray-400 text-sm">No vocabulary saved yet. Click "Add Word" to start building your vocabulary list.</p>
                  ) : (
                    vocabularyWords.map((word, index) => (
                      <div key={index} className="bg-gray-600 p-2 rounded">
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span className="font-medium">{word.word}</span>
                        </div>
                        <p className="text-sm">{word.definition}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Chat Section */}
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Chat</h3>
                </div>
                
                <div className="space-y-2 max-h-32 overflow-y-auto mb-3">
                  {chatMessages.map((message) => (
                    <div key={message.id} className="bg-gray-600 p-2 rounded">
                      <div className="flex justify-between text-xs text-gray-300 mb-1">
                        <span>{message.user}</span>
                        <span>{message.timestamp}</span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-gray-600 text-white px-2 py-1 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-sm"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Controls Bar */}
      <div className="h-16 bg-gray-800 border-t border-gray-700 flex items-center justify-center space-x-4 sticky bottom-0 z-50">
        <button
          onClick={() => handleControlAction('saveNotes')}
          className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded text-sm font-medium"
        >
          Save Notes
        </button>
        <button
          onClick={() => handleControlAction('nextPage')}
          className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded text-sm font-medium"
        >
          Next Page
        </button>
        <button
          onClick={() => handleControlAction('vocabulary')}
          className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded text-sm font-medium"
        >
          Vocabulary
        </button>
        <button
          onClick={handleEndLesson}
          className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded text-sm font-medium"
        >
          End Lesson
        </button>
      </div>
    </div>
  );
}