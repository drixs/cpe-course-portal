# Course Portal Frontend - Refined Prompt for Drix
**Based on comprehensive user interview + UX context**

---

## Project Vision

A **Stripe/Arc-level polished, minimalist course management portal** built for **50/50 desktop/mobile usage**. Drix needs fast access to files for quick reference, studying, interview prep, and organization. Clean, neutral design (grays, blacks, whites) with equal balance between aesthetics and function. Empty state on load → hamburger-accessible course list (mobile) or fixed sidebar (desktop) → select a course → grid of files with preview modals. Built for frequent sorting interactions, quick context-switching, and interview prep/study use. No rush to ship — quality and polish matter.

---

## Core Requirements

### 1. Layout Architecture
**Adaptive two-pane design (50/50 desktop/mobile usage):**
- **Desktop (> 768px)**: Fixed left sidebar (~250px), scrollable course list + right pane with file grid
- **Mobile/Tablet (≤ 768px)**: 
  - Hamburger menu (top-left) that toggles sidebar overlay
  - Sidebar slides in from left, overlays the file grid
  - When sidebar is open: Sidebar takes ~80% of screen, file grid behind it dimmed
  - When sidebar is closed: Full-screen file grid
  - Tapping a course closes sidebar automatically, showing that course's files
- **Both views**: Right pane (file grid + course header) independently scrollable

### 2. Initial Load State (Empty State)
- **Right pane shows**: Visual + message combination
- **Visual**: Simple icon or illustration (e.g., folder icon, book icon, or minimal graphic suggesting "select a course")
- **Message**: "Select a course to get started" or "Choose a course from the sidebar"
- **Tone**: Minimal but inviting, no excessive decoration
- **Layout**: Center the visual + message vertically and horizontally in the pane

### 3. Course Sidebar

#### Appearance
- **List items**: Show `CODE` - `Title` with units in smaller gray text
- **Visual hierarchy**: 
  - Course code: Bold or slightly larger (e.g., "CPE 311N")
  - Title: Regular weight (e.g., "Introduction to Programming")
  - Units: Small, gray, secondary (e.g., "4.0 units")
  - Year badge: Small colored badge showing year (1st, 2nd, 3rd, 4th, 5th) OR colored left border
- **Selected state**: Highlighted background (subtle color) + border or indicator
- **Hover state**: Light background change, cursor pointer

#### Sorting Controls
- **Placement**: Above course list, in sidebar header
- **Type**: Dropdown or radio button group (your choice for UX)
- **Sort options**:
  1. **Default**: Year → Semester (1st) → Code (alphabetical)
  2. **By Code**: A-Z (e.g., CPE 01TN, CPE 02TN, CPE 02TN, etc.)
  3. **By Title**: A-Z (course title alphabetical)
  4. **By Year**: 1st → 5th year (then by semester within each year)
- **Frequent switching**: User will switch often, so make it quick/accessible
- **Visual feedback**: Show current sort method clearly

#### Data Display
- Populate with **10-15 courses** from the prospectus (representative sample, not comprehensive)
- Mix of years and course types to demonstrate functionality
- Easy to expand later, but MVP stays lean

#### Behavior
- Click course → highlight it, load its files in the right pane
- Maintain selection when sorting changes
- Independent vertical scroll (doesn't scroll page)

---

### 4. File Grid (Right Pane)

#### Layout
- **Grid view** (like Google Drive): 2-3 columns on desktop, responsive to screen size
- **Card/cell per file**:
  - File icon (based on type: PDF, DOCX, ZIP, IMG, etc.)
  - File name (truncate if too long, show tooltip on hover)
  - File type badge or label (e.g., "PDF", "DOCX")
  - Upload date (smaller, secondary text, e.g., "Mar 15, 2025")
  - File size (smaller, secondary text, e.g., "2.4 MB")

#### File Information Structure
```typescript
interface CourseFile {
  id: string;
  courseId: string;
  fileName: string;
  fileType: "pdf" | "docx" | "zip" | "pptx" | "jpg" | "png" | "xlsx";
  uploadedDate: string;     // ISO date
  size: string;             // e.g., "3.2 MB"
}
```

#### Behavior on File Click
- **Modal/preview popup**: Opens a modal showing:
  - File name (large)
  - File type and size
  - Date uploaded
  - "Download" button (disabled/fake for now, or just for show)
  - "Close" button or click-outside to dismiss
- No actual download, just UX simulation

#### File Sorting
- **YES**: Files within a course should be sortable (frequent switching use case)
- **Options**:
  1. **Default**: By date uploaded (newest first)
  2. **By name**: A-Z
  3. **By type**: Group by file type, then alphabetical
  4. **By size**: Largest to smallest
- **Location**: Above the grid or in a dropdown near "Files" header (make it quick/accessible)

#### Dummy Files
- **Per course**: 4-8 realistic files
- **Realistic names**: 
  - "Lecture_01_Fundamentals.pdf"
  - "Lab_Activity_Loops.zip"
  - "Assignment_01_Solution.docx"
  - "Exam_Review_Notes.pdf"
  - "Presentation_Slides.pptx"
  - "Code_Examples.zip"
- **Dates**: Within last 6-12 months (realistic)
- **Sizes**: 500 KB to 50 MB range
- **Variety**: Mix of PDFs, DOCXs, ZIPs, etc.

#### Empty Files State
- If a course has no files (edge case): "No files available for this course"

---

### 5. Course Header (Right Pane Top)
- **Display selected course**:
  - Code: Bold (e.g., "CPE 311N")
  - Title: Regular (e.g., "Introduction to Programming")
  - Units: Gray, secondary (e.g., "4.0 units")
  - Year & Semester: Gray, secondary (e.g., "3rd Year, 1st Semester")
- **Visual separator**: Divider line below course header
- **Spacing**: Adequate whitespace between header and file grid

---

## Design Guidelines

**Philosophy**: Stripe/Arc-level polish — clean, simple, and intentional. Equal balance between beauty and function. No trendy aesthetics, no unnecessary decoration. Every visual element serves a purpose.

### Color Palette
- **Neutral, timeless design** — Grays, blacks, whites only (no accent colors)
- **Background**: White or very light gray (#f9f9f9 or #ffffff)
- **Text**: Dark gray or charcoal (#1a1a1a or #222222)
- **Secondary text**: Medium gray (#666666 or #757575)
- **Borders**: Light gray (#e5e5e5 or #efefef)
- **Interactive elements** (buttons, hover states): Subtle color shift or shadow
  - Buttons: Dark gray background with white text
  - Hover: Slightly darker background, subtle shadow
  - Selected states: Light gray background with border or bold indicator
- **No accent colors** — Keep everything neutral and understated

### Typography
- **Font**: System fonts (Inter, Helvetica, or San Francisco) via Tailwind
- **Hierarchy**:
  - Course code: 14-16px, bold/semi-bold
  - Course title: 14px, regular
  - File name: 13-14px, regular
  - Secondary info: 12px, gray
  - Labels/badges: 11-12px

### Spacing
- Sidebar padding: 12-16px
- Course list item padding: 10-12px
- File grid gap: 12-16px between cards
- Section margin: 16-20px

### States
- **Hover (course)**: Light background (#f5f5f5), subtle shadow
- **Selected (course)**: Colored background or left border (accent color)
- **Hover (file)**: Slight shadow or background lift
- **Disabled**: Reduced opacity (50-60%)

---

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **UI Library**: shadcn/ui (Button, Card, Badge, ScrollArea, DropdownMenu, Dialog/Modal)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **State**: React hooks (useState, useMemo, useCallback)
- **Persistence**: Optional (not required for MVP)

---

## Data Structures

### Course Interface
```typescript
interface Course {
  id: string;                               // e.g., "CPE-311N"
  code: string;                             // e.g., "CPE 311N"
  title: string;                            // e.g., "Introduction to Programming"
  units: number;                            // e.g., 4.0
  year: 1 | 2 | 3 | 4 | 5;
  semester: "1st" | "2nd" | "Summer";
}
```

### File Interface
```typescript
interface CourseFile {
  id: string;
  courseId: string;
  fileName: string;
  fileType: "pdf" | "docx" | "zip" | "pptx" | "jpg" | "png" | "xlsx";
  uploadedDate: string;                     // ISO date, e.g., "2025-03-15"
  size: string;                             // e.g., "2.4 MB"
}
```

### App State
```typescript
interface AppState {
  selectedCourseId: string | null;
  courseSort: "year-semester-code" | "code-az" | "title-az" | "year";
  fileSort: "date-newest" | "name-az" | "type" | "size-largest";
}
```

---

## File Structure
```
app/
├── layout.tsx
├── page.tsx
├── data/
│   ├── courses.ts                          # All ~40-50 courses
│   └── files.ts                            # All dummy files
├── components/
│   ├── CourseSidebar.tsx                   # Left sidebar with sorting
│   ├── CourseHeader.tsx                    # Right pane course title
│   ├── FileGrid.tsx                        # Right pane file grid
│   ├── FileCard.tsx                        # Individual file card
│   ├── FilePreviewModal.tsx                # Modal on file click
│   ├── SortDropdown.tsx                    # Sort controls
│   └── EmptyState.tsx                      # Empty state on load
├── hooks/
│   └── useCourseStore.ts                   # or inline useState
└── globals.css
```

---

## shadcn/ui Components to Use

- **Button**: Sort buttons, close modal, etc.
- **Card**: File cards in the grid (optional; can be custom divs)
- **Badge**: Year indicator, file type indicator
- **ScrollArea**: Scrollable sidebar and file grid
- **DropdownMenu**: Sort dropdown (course or files)
- **Dialog** or **Modal**: File preview modal
- **Separator**: Visual dividers (optional)

---

## Key Behaviors & Interactions

### On Page Load
1. **Desktop**: Empty state in right pane, sidebar visible with course list
2. **Mobile**: Empty state in right pane, hamburger menu visible (sidebar hidden)
3. Course list uses default sort (Year → Semester → Code)
4. No course selected yet

### On Course Selection
1. Highlight course in sidebar
2. Right pane shows course header + file grid
3. **Mobile only**: Sidebar closes automatically after selection
4. Save selection to localStorage
5. Populate files for that course

### On Hamburger Toggle (Mobile/Tablet)
1. Sidebar slides in from left (smooth animation)
2. File grid behind sidebar gets dimmed/darkened
3. Clicking outside sidebar closes it
4. Selecting a course auto-closes sidebar, shows files

### On Sort Change (Course)
1. Reorder course list smoothly
2. Maintain selection if still visible
3. Save sort preference to localStorage
4. Sidebar updates, selection state preserved

### On Sort Change (Files)
1. Reorder grid
2. Smooth transition (fade or instant)
3. Save preference to localStorage
4. **Mobile behavior**: User can see sorting quickly without reopening sidebar

### On File Click
1. Modal pops up with file details
2. Show file name, type, size, upload date
3. Fake "Download" button (optional)
4. Click outside or "Close" button to dismiss
5. **Mobile**: Modal should be full-screen or very large (not tiny)

### Responsive Behavior
- **Desktop** (> 768px): Two-pane layout (fixed sidebar, content area)
  - Sidebar always visible
  - Both panes independently scrollable
  - Optimal for extended browsing sessions
  
- **Tablet** (480-768px): 
  - Hamburger toggle (top-left corner)
  - Sidebar slides in as overlay when toggled
  - File grid visible by default
  - Tapping a course in sidebar auto-closes sidebar
  - Dimmed overlay behind sidebar
  
- **Mobile** (< 480px): 
  - Hamburger toggle (top-left)
  - Sidebar takes full screen or ~85% width with dim overlay
  - Single-column file grid (1-2 columns depending on orientation)
  - Fast course switching via hamburger
  
- **File grid responsive**: 
  - Desktop: 3 columns
  - Tablet: 2 columns
  - Mobile: 1 column (full width with padding)

---

## Performance & Code Quality

- Use `useMemo()` for sorting logic to prevent unnecessary re-renders
- Use `useCallback()` for event handlers
- Keep components modular and reusable
- No external API calls (all data is static)
- Zero console errors or warnings
- TypeScript strict mode

---

## Use Cases to Keep in Mind

Drix's actual workflow:
1. **Quick reference** (frequent): "I need CPE 311N files NOW" → fast course lookup, scan files
2. **Studying** (regular): "Let me review materials for this course" → open course, browse files, maybe preview one or two
3. **Interview prep** (important): "I need to review old assignments/exams for interview" → sort by year, find relevant courses, access files quickly
4. **Organization** (baseline): "Better than Google Drive" → everything in one place, sorted logically

**Speed matters.** Drix uses this 50/50 on mobile and desktop, context-switching frequently. Quick access to files is critical.

---

## What NOT to Do

- ❌ No heavy animations or transitions (keep it snappy)
- ❌ No chat, search, or advanced filtering (keep MVP simple)
- ❌ No file uploading (yet)
- ❌ No authentication or user accounts
- ❌ No database or backend (frontend-only)
- ❌ Avoid over-designing; simplicity > beauty
- ❌ No dark mode (not needed yet)

---

## Planned Future Enhancements (Phase 2+)

**Roadmap (in priority order)**:
1. **Search/filter functionality** — Search by course code, title, file name; filter by year/semester
2. **Backend integration** — Connect to real database, sync with Google Drive or upload actual files
3. **File upload capability** — Upload files directly from browser, manage storage
4. **Optional later**:
   - User authentication (if sharing with others)
   - Actual file preview (PDF viewer, image gallery)
   - File download tracking
   - Notes/annotations on files
   - Dark mode
   - Sharing files with classmates

---

## Notes on Extensibility for Phase 2

This MVP frontend is built with **Phase 2 in mind**:
- Clean component separation (easy to add search bar)
- State management pattern ready for API integration
- Data structures designed to accept backend data
- No hardcoded paths—prepared for dynamic routes
- localStorage pattern can transition to server-side persistence
- Modular sorting/filtering logic ready to accept more options

**Phase 1 (Current)**: Hardcoded data, localStorage, no backend  
**Phase 2 (Next)**: Real backend, search, upload, auth

---

## Example Course Data

```typescript
{
  id: "CPE-311N",
  code: "CPE 311N",
  title: "Introduction to Programming",
  units: 4.0,
  year: 3,
  semester: "1st",
}

{
  id: "CPE-02TN",
  code: "CPE 02TN",
  title: "CISCO Certified Network Administrator 1",
  units: 3.0,
  year: 1,
  semester: "2nd",
}
```

---

## Example File Data

```typescript
{
  id: "file-001",
  courseId: "CPE-311N",
  fileName: "Lecture_01_Fundamentals.pdf",
  fileType: "pdf",
  uploadedDate: "2025-03-15",
  size: "3.2 MB",
}

{
  id: "file-002",
  courseId: "CPE-311N",
  fileName: "Lab_Activity_Loops.zip",
  fileType: "zip",
  uploadedDate: "2025-03-10",
  size: "15.8 MB",
}
```

---

## Deliverables

✅ Fully functional React component (modular breakdown)  
✅ Empty state on initial load  
✅ Course sidebar with sorting (4 sort options)  
✅ File grid with file preview modal  
✅ File sorting (4 sort options within each course)  
✅ Responsive design (desktop-first, hamburger on mobile)  
✅ localStorage persistence (selected course + sort preferences)  
✅ All shadcn/ui components properly integrated  
✅ Clean Tailwind CSS styling (no custom CSS)  
✅ TypeScript types for all data  
✅ No console errors  
✅ Ready to deploy on Vercel  

---

## Design Inspiration & References

- **Stripe**: Clean, polished minimalism with purpose (desktop inspiration)
- **Arc Browser**: Smart layout, good use of white space
- **Google Drive**: Grid layout for files, familiar interaction
- **Notion**: Polished but not overdesigned
- **Linear**: Mobile-first approach with overlay sidebars
- **Slack mobile app**: Fast course/channel switching with hamburger nav

---

## Notes for Claude Code

1. **Start with the data**: Define course and file arrays first
2. **Build responsive layout first**: Desktop sidebar + mobile hamburger (both critical)
3. **Build EmptyState & CourseSidebar together**: Get selection working on both views
4. **Add FileGrid**: Grid layout with responsive columns (3 desktop, 2 tablet, 1 mobile)
5. **Add hamburger toggle & overlay**: Sidebar slide-in, auto-close on selection, dimmed overlay
6. **Add modals**: File preview on click (full-screen on mobile, normal modal on desktop)
7. **Add sorting**: Course sort first, then file sort (accessible on mobile without sidebar)
8. **Polish**: Hover states, spacing, responsive breakpoints, smooth animations
9. **Test heavily on mobile**: Half the traffic will be mobile, make sure it's smooth

---

## Key Personality Notes

- **Drix is a UX Engineer**: Clean, intentional design matters deeply. Stripe/Arc aesthetic, not Apple. Function AND beauty, equal weight.
- **Drix is a learner + builder**: This is both a functional tool AND a learning exercise. Will use it regularly + master Next.js/shadcn patterns.
- **Drix values polish AND iteration**: No rush to ship. Will tweak design after build. Quality, not speed. Code should be clean enough to learn from.
- **Drix is pragmatic but design-conscious**: Neutral colors, no trends. Every pixel has purpose. Modular code for future features.
- **Drix plans Phase 2**: After MVP, will add search, backend, file upload. Code must be extensible without overcomplicated now.
- **Drix might share**: If polished enough, will share with classmates/portfolio. Design should reflect this possibility.
- **Drix needs this for multiple use cases**: Quick reference, studying, interview prep, organization. Speed + clarity are critical.
- **Drix will iterate**: Design doesn't need to be perfect on day one; should be solid, polished, and improvable. Build to refine.

---

## Final Vision

A **clean, purposeful portal** that lets Drix quickly browse courses and files. Grid view feels modern without being trendy. Sorting options give flexibility. Modal previews are satisfying. Responsive design works on mobile but desktop is primary. No JavaScript surprises—just smooth, predictable interactions. Ready to ship, ready to extend.
