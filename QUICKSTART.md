# Quick Start Guide

## Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## What You'll See

1. **Empty state** on load with message "Select a course to get started"
2. **Desktop**: Fixed left sidebar showing course list
3. **Mobile**: Hamburger menu in top-left corner
4. Click a course to view its files

## Key Interactions

### Course Selection
- Click on any course in the sidebar
- Course becomes highlighted
- Files appear in the main grid on the right
- On mobile, sidebar auto-closes

### File Sorting
- Click the sort dropdown above the file grid
- Choose: Date (Newest), Name A-Z, Type, Size (Largest)
- Grid updates instantly

### Course Sorting
- Click the sort dropdown in the sidebar
- Choose: Default, Code A-Z, Title A-Z, Year
- Course list reorders, selection preserved

### File Preview
- Click any file card
- Modal pops up with file details
- Download button is disabled (for demo)
- Close with X button or click outside

### Mobile View
- Hamburger menu toggles sidebar
- File grid dims when sidebar is open
- Click a course to close sidebar automatically
- Modal takes up most of screen

## Build for Production

```bash
npm run build
npm run start
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel deploy --prod
```

## Test Different Devices

Use Chrome DevTools to test:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

## Sample Data

- **12 courses** from CPE program
- **54 files** with realistic names and sizes
- **File types**: PDF, DOCX, ZIP, PPTX, PNG, JPG, XLSX

## Customization

### Add More Courses
Edit `app/data/courses.ts`:
```typescript
{
  id: "CPE-NEW",
  code: "CPE NEW",
  title: "Your Course Title",
  units: 3.0,
  year: 2,
  semester: "1st",
}
```

### Add More Files
Edit `app/data/files.ts`:
```typescript
{
  id: "file-new",
  courseId: "CPE-NEW",
  fileName: "Your_File_Name.pdf",
  fileType: "pdf",
  uploadedDate: "2025-03-30",
  size: "1.5 MB",
}
```

### Change Colors
Edit `tailwind.config.ts` or use Tailwind's color utilities in components.

## Notes

- All data is stored in memory (no database)
- localStorage persists your course and sort selections
- No backend or authentication needed for MVP
- Ready to add real data in Phase 2

---

**Need help?** Check `README.md` for detailed documentation.
