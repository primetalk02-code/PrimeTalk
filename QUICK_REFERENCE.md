# Quick Reference: Adding Key English 1 Lessons

## One-Command Git Workflow

```bash
# Add new lesson (replace XX with lesson number)
cd "c:\Users\King Jhay\Desktop\Prime Talk"
git add src/features/textbooks/lessons/ke1/lessonXX.json public/media/ke1/lessonXX/
git commit -m "Add Key English 1 Lesson XX: [Lesson Title]"
git push origin main
```

## Vercel Deployment Commands

```bash
# Quick deploy
cd "c:\Users\King Jhay\Desktop\Prime Talk"
npm run build && vercel --prod
```

## Directory Creation Commands

```bash
# Create lesson structure
mkdir -p src/features/textbooks/lessons/ke1
mkdir -p public/media/ke1/lessonXX
```

## Essential File Paths

- **Lesson JSON**: `src/features/textbooks/lessons/ke1/lessonXX.json`
- **Media Files**: `public/media/ke1/lessonXX/`
- **Workflow Docs**: `LESSON_WORKFLOW.md`

## Media File Examples

```
public/media/ke1/lesson01/
├── hello.mp3
├── good_morning.mp3
├── my_name_is.mp3
├── dialogue1_line1.mp3
├── lesson_intro.mp3
└── lesson_video.mp4
```

## JSON Template (Copy-Paste)

```json
{
  "id": "ke1-lessonXX",
  "title": "Your Lesson Title",
  "level": "beginner",
  "duration": 30,
  "textbook": "Key English 1",
  "unit": 1,
  "lessonNumber": XX,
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
  "media": {
    "audio": {
      "lesson_intro": "/media/ke1/lessonXX/lesson_intro.mp3"
    },
    "video": {
      "lesson_video": "/media/ke1/lessonXX/lesson_video.mp4"
    }
  }
}