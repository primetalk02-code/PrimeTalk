# Key English 1 Lesson Management Workflow

This document provides step-by-step instructions for managing Key English 1 lessons in the React + Vite + Supabase tutoring platform.

## Directory Structure

```
src/features/textbooks/lessons/ke1/
├── lesson01.json
├── lesson02.json
├── lesson03.json
└── ...

public/media/ke1/
├── lesson01/
│   ├── hello.mp3
│   ├── good_morning.mp3
│   ├── my_name_is.mp3
│   ├── dialogue1_line1.mp3
│   ├── dialogue1_line2.mp3
│   ├── dialogue1_line3.mp3
│   ├── lesson_intro.mp3
│   ├── vocabulary.mp3
│   ├── dialogues.mp3
│   └── lesson_video.mp4
└── lesson02/
    ├── one.mp3
    ├── two.mp3
    ├── three.mp3
    ├── dialogue1_line1.mp3
    ├── dialogue1_line2.mp3
    ├── dialogue1_line3.mp3
    ├── lesson_intro.mp3
    ├── numbers.mp3
    ├── counting.mp3
    └── lesson_video.mp4
```

## Lesson JSON Structure

Each lesson file follows this structure:

```json
{
  "id": "ke1-lesson01",
  "title": "Lesson Title",
  "level": "beginner",
  "duration": 30,
  "textbook": "Key English 1",
  "unit": 1,
  "lessonNumber": 1,
  "objectives": ["Objective 1", "Objective 2"],
  "vocabulary": [
    {
      "word": "English word",
      "translation": "Chinese translation",
      "pronunciation": "/phonetic/",
      "example": "Example sentence",
      "audio": "/media/ke1/lessonXX/word.mp3"
    }
  ],
  "dialogues": [
    {
      "id": "dialogue1",
      "title": "Dialogue Title",
      "lines": [
        {
          "speaker": "A",
          "text": "Dialogue text",
          "audio": "/media/ke1/lessonXX/dialogue1_line1.mp3"
        }
      ]
    }
  ],
  "exercises": [
    {
      "type": "matching|fill_in_the_blank|multiple_choice",
      "title": "Exercise Title",
      "instructions": "Exercise instructions",
      "questions": [...]
    }
  ],
  "media": {
    "audio": {
      "lesson_intro": "/media/ke1/lessonXX/lesson_intro.mp3",
      "vocabulary": "/media/ke1/lessonXX/vocabulary.mp3",
      "dialogues": "/media/ke1/lessonXX/dialogues.mp3"
    },
    "video": {
      "lesson_video": "/media/ke1/lessonXX/lesson_video.mp4"
    }
  },
  "metadata": {
    "created_at": "2026-03-16T11:00:00Z",
    "updated_at": "2026-03-16T11:00:00Z",
    "version": "1.0.0"
  }
}
```

## Adding a New Lesson

### Step 1: Create Lesson Directory and JSON File

```bash
# Create lesson directory
mkdir -p src/features/textbooks/lessons/ke1
mkdir -p public/media/ke1/lessonXX

# Create lesson JSON file
# (Use the template below or copy from an existing lesson)
```

### Step 2: Create Lesson JSON Template

```json
{
  "id": "ke1-lessonXX",
  "title": "Your Lesson Title",
  "level": "beginner",
  "duration": 30,
  "textbook": "Key English 1",
  "unit": 1,
  "lessonNumber": XX,
  "objectives": [
    "Objective 1",
    "Objective 2",
    "Objective 3"
  ],
  "vocabulary": [
    {
      "word": "English word",
      "translation": "Chinese translation",
      "pronunciation": "/phonetic/",
      "example": "Example sentence",
      "audio": "/media/ke1/lessonXX/word.mp3"
    }
  ],
  "dialogues": [
    {
      "id": "dialogue1",
      "title": "Dialogue Title",
      "lines": [
        {
          "speaker": "A",
          "text": "Dialogue text",
          "audio": "/media/ke1/lessonXX/dialogue1_line1.mp3"
        }
      ]
    }
  ],
  "exercises": [
    {
      "type": "matching",
      "title": "Exercise Title",
      "instructions": "Exercise instructions",
      "questions": [
        {
          "english": "English word",
          "chinese": "Chinese translation",
          "options": ["Option 1", "Option 2", "Option 3"]
        }
      ]
    }
  ],
  "media": {
    "audio": {
      "lesson_intro": "/media/ke1/lessonXX/lesson_intro.mp3",
      "vocabulary": "/media/ke1/lessonXX/vocabulary.mp3",
      "dialogues": "/media/ke1/lessonXX/dialogues.mp3"
    },
    "video": {
      "lesson_video": "/media/ke1/lessonXX/lesson_video.mp4"
    }
  },
  "metadata": {
    "created_at": "2026-03-16T11:00:00Z",
    "updated_at": "2026-03-16T11:00:00Z",
    "version": "1.0.0"
  }
}
```

### Step 3: Upload Media Files

1. **Audio Files**: Upload to `public/media/ke1/lessonXX/`
   - Vocabulary words: `word1.mp3`, `word2.mp3`, etc.
   - Dialogue lines: `dialogue1_line1.mp3`, `dialogue1_line2.mp3`, etc.
   - Lesson sections: `lesson_intro.mp3`, `vocabulary.mp3`, `dialogues.mp3`

2. **Video Files**: Upload to `public/media/ke1/lessonXX/`
   - Lesson video: `lesson_video.mp4`

### Step 4: Update JSON References

Ensure all audio and video file paths in the JSON match the actual file names in the media directory.

## Git Workflow for Adding Lessons

### Complete Git Command Sequence

```bash
# 1. Navigate to project directory
cd "c:\Users\King Jhay\Desktop\Prime Talk"

# 2. Check current status
git status

# 3. Add new lesson files
git add src/features/textbooks/lessons/ke1/lessonXX.json
git add public/media/ke1/lessonXX/

# 4. Commit changes with descriptive message
git commit -m "Add Key English 1 Lesson XX: [Lesson Title]"

# 5. Push to GitHub
git push origin main

# Alternative: If working on a feature branch
git checkout -b feature/add-ke1-lessonXX
git add src/features/textbooks/lessons/ke1/lessonXX.json public/media/ke1/lessonXX/
git commit -m "Add Key English 1 Lesson XX: [Lesson Title]"
git push origin feature/add-ke1-lessonXX
# Then create pull request on GitHub
```

### Git Commands for Updating Existing Lessons

```bash
# 1. Navigate to project directory
cd "c:\Users\King Jhay\Desktop\Prime Talk"

# 2. Check current status
git status

# 3. Add updated files
git add src/features/textbooks/lessons/ke1/lessonXX.json
git add public/media/ke1/lessonXX/

# 4. Commit changes
git commit -m "Update Key English 1 Lesson XX: [Description of changes]"

# 5. Push to GitHub
git push origin main
```

## Vercel Deployment

### Initial Setup (One-time)

```bash
# 1. Install Vercel CLI (if not already installed)
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Initialize Vercel project (if not already done)
vercel init

# 4. Link to existing project
vercel link
```

### Deploying Changes

```bash
# 1. Navigate to project directory
cd "c:\Users\King Jhay\Desktop\Prime Talk"

# 2. Build the project
npm run build

# 3. Deploy to Vercel
vercel

# 4. For production deployment
vercel --prod

# 5. View deployment URL
vercel --url
```

### Automatic Deployment (Recommended)

1. **Connect GitHub to Vercel**:
   - Go to Vercel dashboard
   - Import your GitHub repository
   - Configure build settings:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

2. **Automatic Deployment**:
   - Every push to `main` branch automatically deploys to production
   - Every push to feature branches creates preview deployments

## Media File Organization

### Audio File Naming Convention

```
public/media/ke1/lessonXX/
├── [vocabulary_word].mp3          # Individual vocabulary words
├── dialogue[dialogue_number]_line[line_number].mp3  # Dialogue lines
├── lesson_intro.mp3               # Lesson introduction
├── vocabulary.mp3                 # Vocabulary section
├── dialogues.mp3                  # Dialogues section
└── exercises.mp3                  # Exercises section
```

### Video File Naming Convention

```
public/media/ke1/lessonXX/
└── lesson_video.mp4               # Main lesson video
```

### Media File Requirements

- **Audio Format**: MP3, 128kbps minimum
- **Video Format**: MP4, H.264 codec
- **File Size**: Keep audio files under 5MB, video files under 50MB
- **Naming**: Use lowercase with underscores, no special characters

## React Integration

### Loading Lessons in Components

```javascript
// Example: Loading a lesson in a React component
import { useEffect, useState } from 'react';

function LessonComponent({ lessonId }) {
  const [lesson, setLesson] = useState(null);

  useEffect(() => {
    fetch(`/api/lessons/${lessonId}.json`)
      .then(response => response.json())
      .then(data => setLesson(data));
  }, [lessonId]);

  if (!lesson) return <div>Loading...</div>;

  return (
    <div>
      <h1>{lesson.title}</h1>
      <div>Vocabulary:</div>
      {lesson.vocabulary.map(word => (
        <div key={word.word}>
          <span>{word.word}</span>
          <audio src={word.audio} controls />
        </div>
      ))}
    </div>
  );
}
```

### API Endpoint for Lessons

Create an API endpoint to serve lesson files:

```javascript
// src/api/lessons/[lessonId].js
export async function getLesson(lessonId) {
  const response = await fetch(`/api/lessons/${lessonId}.json`);
  return response.json();
}
```

## Best Practices

1. **Consistent Naming**: Use consistent naming conventions for all files
2. **Version Control**: Always commit changes with descriptive messages
3. **Media Optimization**: Compress audio/video files to reduce load times
4. **Testing**: Test lessons in development before deploying
5. **Backup**: Keep backups of all media files
6. **Documentation**: Update this workflow document as needed

## Troubleshooting

### Common Issues

1. **404 Errors for Media Files**:
   - Check file paths in JSON match actual file locations
   - Ensure files are in the correct directory
   - Verify file names don't contain special characters

2. **Build Failures**:
   - Check JSON syntax is valid
   - Ensure all required fields are present
   - Verify media files are accessible

3. **Vercel Deployment Issues**:
   - Check build logs in Vercel dashboard
   - Verify environment variables are set
   - Ensure package.json scripts are correct

### Getting Help

- Check Vercel deployment logs for build errors
- Use `git status` and `git diff` to verify changes
- Test locally with `npm run dev` before deploying