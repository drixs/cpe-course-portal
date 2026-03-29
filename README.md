# Course Portal Frontend

A clean, purposeful course management portal built with Next.js, TypeScript, and Tailwind CSS. Designed for quick file access, studying, interview prep, and organization with a Stripe/Arc-level polish.

## Features

- **Responsive Two-Pane Layout**: Fixed sidebar on desktop, hamburger overlay on mobile/tablet
- **Course Management**: Browse 12 sample courses with multiple sort options
- **File Grid**: Google Drive-style grid view with responsive columns (3 desktop, 2 tablet, 1 mobile)
- **File Preview Modal**: View file details in a beautiful modal (full-screen on mobile)
- **Multiple Sort Options**:
  - Courses: Default (Year → Semester → Code), Code A-Z, Title A-Z, Year
  - Files: Date (Newest), Name A-Z, Type, Size (Largest)
- **Persistent State**: localStorage saves selected course and sort preferences
- **Neutral Design**: Stripe/Arc-inspired minimalism with grays, blacks, and whites
- **Empty State**: Helpful visual guide when no course is selected

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui-inspired custom components
- **Icons**: Lucide React
- **State Management**: React hooks (useState, useMemo, useCallback)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
# or
yarn install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

### Production Build

Build for production:

```bash
npm run build
npm run start
```

## Project Structure

```
app/
├── layout.tsx              # Root layout
├── page.tsx                # Main page (state management, layout)
├── data/
│   ├── courses.ts         # Course data (12 sample courses)
│   └── files.ts           # File data (54 dummy files)
└── globals.css            # Global Tailwind styles

components/
├── ui/                    # shadcn/ui-inspired components
│   ├── button.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   ├── dialog.tsx
│   ├── dropdown-menu.tsx
│   └── scroll-area.tsx
├── CourseSidebar.tsx      # Left sidebar with course list
├── CourseHeader.tsx       # Course info header
├── FileGrid.tsx           # File grid display
├── FileCard.tsx           # Individual file card
├── FilePreviewModal.tsx   # File preview modal
└── EmptyState.tsx         # Initial empty state

lib/
└── utils.ts              # Utility functions (cn for className merging)
```

## Key Components

### CourseSidebar
- Displays list of all courses
- Course sort dropdown (4 sort options)
- Scrollable list with hover/selected states
- Auto-closes on selection on mobile

### FileGrid
- Responsive grid layout
- File sort dropdown (4 sort options)
- Individual file cards with icons, name, type, size, date
- Empty state if no files for course

### FilePreviewModal
- Shows file details when clicked
- Full-screen on mobile, centered modal on desktop
- Displays: name, type, size, upload date
- Fake "Download" button (disabled)

## Data

### Sample Courses
The app includes 12 CPE courses across 5 years:
- Year 1: CPE-01TN, CPE-02TN, CPE-03TN
- Year 2: CPE-311N, CPE-312N, CPE-314N
- Year 3: CPE-331N, CPE-332N, CPE-334N
- Year 4: CPE-411N, CPE-412N
- Year 5: CPE-511N

### Sample Files
54 realistic dummy files distributed across all courses:
- File types: PDF, DOCX, ZIP, PPTX, PNG, JPG, XLSX
- Realistic names: Lecture slides, lab activities, assignments, exams
- Dates: Within last 6-12 months
- Sizes: 500 KB to 35 MB range

## Responsive Design

### Breakpoints
- **Desktop (> 768px)**: Fixed sidebar, 3-column file grid
- **Tablet (480-768px)**: Hamburger overlay sidebar, 2-column file grid
- **Mobile (< 480px)**: Hamburger overlay sidebar, 1-column file grid

### Mobile Behavior
- Hamburger menu in top-left
- Sidebar slides from left as overlay
- File grid dims when sidebar is open
- Sidebar auto-closes when course is selected
- Full-screen file preview modal

## Color Palette

All neutral, no accent colors:
- Background: White (#ffffff), Very light gray (#f9f9f9)
- Text: Dark gray (#1a1a1a), Medium gray (#666666), Light gray (#999999)
- Borders: Light gray (#e5e5e5, #efefef)
- Interactive: Dark gray buttons (#222222) with white text
- Hover: Light gray background (#f5f5f5) with subtle shadow

## localStorage Persistence

The app automatically saves to localStorage:
- Selected course ID
- Course sort preference
- File sort preference

Data persists across page reloads.

## Future Enhancements (Phase 2+)

- Search/filter functionality
- Backend integration with real database
- File upload capability
- User authentication
- Actual file preview (PDF viewer, image gallery)
- File download tracking
- Notes/annotations on files
- Dark mode

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel deploy

# For production
vercel deploy --prod
```

### Other Platforms

The app is a static Next.js application ready to deploy on:
- Netlify
- GitHub Pages
- AWS Amplify
- Any Node.js hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized with `useMemo` for sorting logic
- `useCallback` for event handlers
- Modular components for tree-shaking
- TypeScript strict mode
- Zero console errors

## License

MIT

## Notes

This is a frontend-only MVP. All data is static and stored in memory. For Phase 2, connect to a real backend API and database.

Built with ❤️ for efficient course material management.
