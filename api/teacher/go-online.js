// api/teacher/go-online.js
import { createClient } from '@supabase/supabase-js';
import { createJaaSRoom } from '../../src/lib/jaas';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { teacherId } = req.body;
  if (!teacherId) {
    return res.status(400).json({ error: 'teacherId required' });
  }

  try {
    // Check if teacher already has a current lesson (i.e., already online)
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('current_lesson_id')
      .eq('id', teacherId)
      .single();

    if (profileError) throw profileError;

    if (profile.current_lesson_id) {
      // Teacher is already online; return the existing lesson
      return res.status(200).json({ 
        lessonId: profile.current_lesson_id,
        alreadyOnline: true
      });
    }

    // Create JaaS room
    const room = await createJaaSRoom({ roomNamePrefix: `teacher-${teacherId}` });

    // Insert new lesson with status 'standby'
    const { data: lesson, error: lessonError } = await supabase
      .from('lessons')
      .insert({
        teacher_id: teacherId,
        status: 'standby', // Make sure this status exists (see migration note)
        room_url: room.url,
        room_name: room.name,
        // If you store a JWT, add it here
      })
      .select()
      .single();

    if (lessonError) throw lessonError;

    // Update teacher's profile with current_lesson_id
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ current_lesson_id: lesson.id })
      .eq('id', teacherId);

    if (updateError) throw updateError;

    res.status(200).json({ 
      lessonId: lesson.id,
      roomUrl: room.url,
      roomName: room.name
    });
  } catch (error) {
    console.error('Error in go-online:', error);
    res.status(500).json({ error: error.message });
  }
}