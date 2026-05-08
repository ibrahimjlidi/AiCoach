# Component Library

## Reusable Components Quick Reference

### Button Component
```tsx
import Button from '@/components/Button';

<Button variant="primary" size="md">
  Click me
</Button>

// Variants: primary | secondary | outline | danger
// Sizes: sm | md | lg
// Props: variant, size, isLoading, disabled, onClick
```

### Card Components
```tsx
import Card, { CardHeader, CardBody, CardFooter } from '@/components/Card';

<Card>
  <CardHeader>
    <h2>Title</h2>
  </CardHeader>
  <CardBody>
    Content here
  </CardBody>
  <CardFooter>
    Footer content
  </CardFooter>
</Card>
```

### Alert Component
```tsx
import Alert from '@/components/Alert';

<Alert 
  type="success"
  title="Success!"
  message="Operation completed"
  onClose={() => {}}
/>

// Types: success | error | info
```

### Badge Component
```tsx
import Badge from '@/components/Badge';

<Badge label="Advanced" type="warning" />

// Types: default | success | warning | error | info
```

### Modal Component
```tsx
import Modal from '@/components/Modal';

<Modal 
  isOpen={isOpen}
  onClose={handleClose}
  title="Modal Title"
  footer={<button>Save</button>}
>
  Content
</Modal>
```

### ProgressBar Component
```tsx
import ProgressBar from '@/components/ProgressBar';

<ProgressBar 
  value={65}
  max={100}
  showLabel
  size="md"
  color="indigo"
/>

// Colors: blue | green | red | yellow | indigo
```

### Accordion Component
```tsx
import Accordion from '@/components/Accordion';

const items = [
  { id: '1', title: 'Item 1', content: 'Content 1' },
  { id: '2', title: 'Item 2', content: 'Content 2' }
];

<Accordion items={items} />
```

## Custom Hooks

### useToggle
```tsx
import { useToggle } from '@/hooks/useCustom';

const [isOpen, toggle] = useToggle(false);

<button onClick={toggle}>
  {isOpen ? 'Close' : 'Open'}
</button>
```

### useLocalStorage
```tsx
import { useLocalStorage } from '@/hooks/useCustom';

const [theme, setTheme] = useLocalStorage('theme', 'light');

setTheme('dark');
```

### useAsync
```tsx
import { useAsync } from '@/hooks/useCustom';

const { execute, status, value, error } = useAsync(
  () => fetch('/api/data').then(r => r.json())
);

// status: 'idle' | 'pending' | 'success' | 'error'
```

## Utility Functions

### String Utilities
```tsx
import { 
  truncateText, 
  getInitials 
} from '@/utils/helpers';

truncateText('Long text here', 10); // 'Long text...'
getInitials('John Doe'); // 'JD'
```

### Number Utilities
```tsx
import { formatNumber } from '@/utils/helpers';

formatNumber(1000000); // '1,000,000'
```

### Date Utilities
```tsx
import { formatDate, formatTime } from '@/utils/helpers';

formatDate(new Date()); // 'Jan 15, 2026'
formatTime(3665); // '1h 1m'
```

### Validation Utilities
```tsx
import { 
  validateEmail, 
  validatePassword 
} from '@/utils/helpers';

validateEmail('test@example.com'); // true
validatePassword('MyPass123'); // true
```

## Icon Usage (Lucide React)

```tsx
import { 
  LayoutDashboard,
  FileText,
  Lightbulb,
  Map,
  MessageCircle,
  BookOpen,
  GraduationCap,
  Zap
} from 'lucide-react';

// Use in components
<LayoutDashboard size={24} className="text-indigo-500" />
```

## Tailwind CSS Classes Quick Reference

### Spacing
- `p-4` (padding), `m-4` (margin)
- `px-4` (horizontal), `py-4` (vertical)
- `gap-4` (flex gap)

### Colors
- `bg-indigo-500` (background)
- `text-gray-900` (text)
- `border-gray-200` (border)

### Responsive
- `grid-cols-3` (desktop)
- `md:grid-cols-2` (tablet)
- `sm:grid-cols-1` (mobile)

### States
- `hover:bg-gray-50`
- `focus:outline-none focus:ring-2`
- `disabled:opacity-50`

### Layout
- `flex` (flexbox)
- `grid` (CSS grid)
- `flex-1` (flex grow)

---

For more components and examples, check the `/src/components` and `/src/pages` directories.
