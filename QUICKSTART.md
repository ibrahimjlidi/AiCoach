# 🚀 Quick Start Guide

## What's Included

✅ **11 Complete Pages**
- Landing page with hero, features, testimonials
- Authentication (Login/Signup)
- Dashboard with analytics
- CV Upload & Analysis
- Career Recommendations
- Learning Roadmap
- AI Chatbot Assistant
- Course Browser
- Learning Progress Tracker
- Skill Assessments
- User Profile & Settings

✅ **Reusable Component Library**
- Button (4 variants)
- Card (Header/Body/Footer)
- Modal Dialog
- Alert/Toast
- Badge/Label
- Progress Bar
- Accordion
- And more...

✅ **Custom Hooks**
- useToggle - Boolean state management
- useLocalStorage - Persistent state
- useAsync - Async data fetching

✅ **Utility Functions**
- String formatting & truncation
- Date/time formatting
- Email & password validation
- Number formatting

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Server runs on: **http://localhost:5173/**

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## 📁 Folder Structure

```
src/
├── pages/              # 11 complete pages
├── components/         # Reusable UI components
├── layouts/           # App layout wrapper
├── hooks/             # Custom React hooks
├── utils/             # Helper functions
├── constants.ts       # App constants
├── App.tsx            # Router configuration
├── main.tsx           # React entry point
└── index.css          # Global styles + Tailwind
```

## 🎯 Key Features by Page

### Landing Page `/`
- Hero section with CTA
- Features showcase (6 features)
- How it works timeline
- Testimonials carousel
- CTA section
- Footer with links

### Dashboard `/dashboard`
- 4 summary stat cards
- Line chart (learning progress)
- Radar chart (skill distribution)
- Skill progress grid

### CV Analysis `/cv-analysis`
- Drag-and-drop upload
- Automatic skill extraction
- Skills grouped by category
- Loading/success states

### Recommendations `/recommendations`
- Career suggestions with match %
- Curated course cards
- Portfolio project ideas
- "View Roadmap" CTAs

### Roadmap `/roadmap`
- Vertical timeline
- Progress indicators
- Status tracking
- Expandable sections

### Chatbot `/chatbot`
- Message history
- User/AI message bubbles
- Suggested prompts
- Real-time chat input

### Browse Courses `/browse-courses`
- Course search
- Category filters
- Difficulty levels
- Course ratings & details
- Course grid display

### My Learning `/my-learning`
- Learning hours tracking
- Completion stats
- Course progress bars
- "Continue Learning" buttons

### Skill Assessment `/skill-assessment`
- Skill testing interface
- Proficiency levels
- Category breakdown
- Test launch buttons

### Profile `/profile`
- Profile information edit
- Account settings
- Security options
- Notification preferences

## 🎨 Design System

### Colors
```
Primary:     #4F46E5 (Indigo)
Success:     #10B981 (Green)
Warning:     #F59E0B (Amber)
Error:       #EF4444 (Red)
Info:        #3B82F6 (Blue)
Background: #F9FAFB (Gray-50)
Text:        #111827 (Gray-900)
```

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: 12px → 48px
- **Weights**: 400, 500, 600, 700

### Spacing
- Grid: 4px units (4, 8, 12, 16, 20, 24, 32...)
- Cards: 24px padding (p-6 in Tailwind)
- Gap: 16-24px (gap-4 to gap-6)

## 📱 Responsive Design
- Desktop: 3-4 column grids
- Tablet: 2 column grids
- Mobile: 1 column grids

All components are mobile-ready!

## 🔧 Tech Stack

- **React** 19.2.5 - UI Library
- **TypeScript** 6.0 - Type Safety
- **Vite** 8.0.10 - Build Tool
- **Tailwind CSS** 4.x - Styling
- **React Router** 7.15 - Navigation
- **Lucide React** - Icons
- **Recharts** 3.8.1 - Charts/Graphs

## 💡 Usage Examples

### Using Button Component
```tsx
import Button from '@/components/Button';

<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

### Using Custom Hook
```tsx
import { useToggle } from '@/hooks/useCustom';

const [isOpen, toggle] = useToggle();

return <button onClick={toggle}>{isOpen ? 'Close' : 'Open'}</button>;
```

### Using Helper Function
```tsx
import { formatNumber, truncateText } from '@/utils/helpers';

const formatted = formatNumber(1000000); // "1,000,000"
const truncated = truncateText("Long text", 5); // "Long..."
```

### Using Chart (Recharts)
```tsx
import { LineChart, Line, CartesianGrid } from 'recharts';

<LineChart data={data}>
  <CartesianGrid />
  <Line dataKey="value" />
</LineChart>
```

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Docs](https://www.typescriptlang.org)
- [Recharts](https://recharts.org)
- [Lucide Icons](https://lucide.dev)

## 🐛 Troubleshooting

### Port 5173 Already in Use
```bash
# Kill the process and restart
npm run dev
```

### Build Errors
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run build
```

### CSS Not Applying
Make sure `index.css` is imported in `main.tsx` and contains Tailwind directives.

## 📞 Support

For issues or questions:
1. Check the component documentation in `COMPONENTS.md`
2. Review component examples in `/src/pages`
3. Check the constants in `src/constants.ts`

## 🚀 Next Steps

1. **Add Authentication**
   - Integrate Firebase/Auth0
   - Protect routes with PrivateRoute component

2. **Connect API**
   - Replace mock data with real API calls
   - Use custom `useAsync` hook for data fetching

3. **Add Testing**
   - Setup Vitest
   - Write component tests
   - Add E2E tests with Cypress

4. **Optimize Performance**
   - Code splitting with dynamic imports
   - Lazy load routes
   - Implement caching

5. **Deploy**
   - Build: `npm run build`
   - Deploy to Vercel, Netlify, or GitHub Pages

---

**Ready to go!** 🎉 Start building with your new AI Coach platform.
