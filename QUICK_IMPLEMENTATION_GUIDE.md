# 🚀 QUICK IMPLEMENTATION GUIDE

## Step 1: Import Global CSS

Add to your `public/index.html`:
```html
<link rel="stylesheet" href="/global.css">
```

Or in your `src/index.js`:
```javascript
import '../public/global.css';
```

---

## Step 2: Use Toast Notifications

### Basic Usage
```jsx
import { useToast, ToastContainer } from '../components/Toast';

function MyComponent() {
  const { toasts, addToast, removeToast } = useToast();

  return (
    <>
      <button onClick={() => addToast('Success!', 'success')}>
        Show Toast
      </button>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}
```

### With Options
```jsx
// Show error toast that doesn't auto-dismiss
addToast('Error occurred', 'error', {
  autoDismiss: false
});

// Show info toast for 5 seconds
addToast('Information', 'info', {
  duration: 5000
});
```

---

## Step 3: Use CSS Utility Classes

### Buttons
```jsx
<button className="btn-base btn-primary">Primary Button</button>
<button className="btn-base btn-secondary btn-small">Small Secondary</button>
<button className="btn-base btn-success btn-large">Large Success</button>
```

### Cards
```jsx
<div className="card shadow-lg">
  <h2 className="text-bold">Card Title</h2>
  <p className="text-muted">Card description</p>
</div>
```

### Grids
```jsx
<div className="grid-3 gap-20">
  <div className="card">Item 1</div>
  <div className="card">Item 2</div>
  <div className="card">Item 3</div>
</div>
```

### Flex Layouts
```jsx
<div className="flex-between gap-12">
  <span>Left</span>
  <span>Right</span>
</div>
```

### Badges
```jsx
<span className="badge badge-success">Active</span>
<span className="badge badge-error">Failed</span>
<span className="badge badge-warning">Pending</span>
```

---

## Step 4: Optimize Notifications

### Disable Throttling (if needed)
```javascript
notificationService.updatePreferences({
  throttle: false
});
```

### Change Throttle Time
```javascript
notificationService.updatePreferences({
  throttleTime: 10000  // 10 seconds
});
```

### Disable Auto-dismiss for Important Notifications
```javascript
addToast('Important message', 'error', {
  autoDismiss: false
});
```

---

## Step 5: Use Animations

### In CSS
```css
.my-element {
  animation: slideIn 0.3s ease-out;
}

.my-element:hover {
  animation: glow 1s ease-in-out;
}
```

### In Inline Styles
```jsx
<div style={{
  animation: 'slideInUp 0.3s ease-out'
}}>
  Animated Content
</div>
```

---

## Common Patterns

### Loading State
```jsx
<div className="flex-center">
  <div className="spinner spinner-large"></div>
  <p className="text-muted">Loading...</p>
</div>
```

### Empty State
```jsx
<div className="text-center p-24">
  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
  <p className="text-muted">No data available</p>
</div>
```

### Header with Button
```jsx
<div className="flex-between gap-12">
  <div>
    <h1 className="text-bold">Title</h1>
    <p className="text-muted">Subtitle</p>
  </div>
  <button className="btn-base btn-primary">Action</button>
</div>
```

### Stat Cards
```jsx
<div className="grid-4 gap-20">
  {stats.map(stat => (
    <div key={stat.id} className="card shadow-md">
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>
        {stat.icon}
      </div>
      <div className="text-bold" style={{ fontSize: '24px' }}>
        {stat.value}
      </div>
      <div className="text-muted text-small">
        {stat.label}
      </div>
    </div>
  ))}
</div>
```

### Table with Sorting
```jsx
<table className="w-full">
  <thead>
    <tr>
      <th 
        className="bg-gradient-primary text-white p-4 cursor-pointer"
        onClick={() => handleSort('name')}
      >
        Name {sortBy === 'name' && (sortAsc ? '↑' : '↓')}
      </th>
    </tr>
  </thead>
  <tbody>
    {data.map(item => (
      <tr key={item.id}>
        <td className="p-4 border-b">{item.name}</td>
      </tr>
    ))}
  </tbody>
</table>
```

---

## Responsive Design

### Mobile-First Approach
```jsx
<div className="grid-4">
  {/* Automatically becomes 3 columns on tablet, 1 on mobile */}
</div>
```

### Custom Breakpoints
```css
@media (max-width: 768px) {
  .my-element {
    font-size: 14px;
    padding: 12px;
  }
}
```

---

## Dark Mode

### Automatic Support
The CSS system automatically supports dark mode via:
```css
@media (prefers-color-scheme: dark) {
  /* Dark mode styles */
}
```

### Manual Toggle (Optional)
```javascript
document.documentElement.style.colorScheme = 'dark';
```

---

## Accessibility

### Keyboard Navigation
- Tab: Navigate elements
- Enter: Activate buttons
- Escape: Close modals

### Focus Visible
```css
.btn-base:focus-visible {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}
```

### ARIA Labels
```jsx
<button aria-label="Close notification">×</button>
```

---

## Performance Tips

### 1. Use CSS Classes Instead of Inline Styles
```jsx
// ❌ Avoid
<div style={{ padding: '20px', borderRadius: '12px' }}>

// ✅ Prefer
<div className="card p-20">
```

### 2. Memoize Components
```jsx
const StatCard = React.memo(({ stat }) => (
  <div className="card">
    <div>{stat.value}</div>
  </div>
));
```

### 3. Use CSS Variables
```css
:root {
  --primary: #667eea;
}

.my-element {
  color: var(--primary);
}
```

### 4. Lazy Load Images
```jsx
<img loading="lazy" src="image.jpg" alt="Description" />
```

---

## Troubleshooting

### CSS Not Loading
- Check if `global.css` is in `public/` folder
- Verify import path in HTML
- Clear browser cache

### Animations Not Working
- Check if animations are enabled in browser
- Verify animation names match CSS
- Check for `prefers-reduced-motion` setting

### Notifications Not Showing
- Check if `ToastContainer` is rendered
- Verify `toasts` array is populated
- Check browser console for errors

### Dark Mode Not Working
- Check browser's color scheme preference
- Verify CSS media query is correct
- Test in browser DevTools

---

## Best Practices

### 1. Consistent Spacing
Use the spacing scale: 8px, 12px, 16px, 20px, 24px, 32px, 40px

### 2. Color Consistency
Use CSS variables for colors, not hardcoded values

### 3. Shadow Hierarchy
- sm: Subtle elements
- md: Cards and containers
- lg: Elevated elements
- xl: Modals and overlays

### 4. Typography
- Headers: 800 weight
- Body: 500 weight
- Labels: 600 weight

### 5. Animation Timing
- Fast interactions: 0.15s
- Normal transitions: 0.3s
- Slow animations: 1s

---

## Examples

### Complete Dashboard Component
```jsx
import { useToast, ToastContainer } from '../components/Toast';

export default function Dashboard() {
  const { toasts, addToast, removeToast } = useToast();
  const [data, setData] = useState(null);

  const handleRefresh = async () => {
    try {
      const res = await fetchData();
      setData(res.data);
      // Only show on explicit refresh, not on load
    } catch (err) {
      addToast('Failed to load data', 'error');
    }
  };

  return (
    <div className="gradient-primary" style={{ minHeight: '100vh' }}>
      <div className="flex-between gap-12 p-24">
        <div>
          <h1 className="text-bold">Dashboard</h1>
          <p className="text-muted">Welcome back!</p>
        </div>
        <button 
          className="btn-base btn-primary"
          onClick={handleRefresh}
        >
          🔄 Refresh
        </button>
      </div>

      <div className="grid-3 gap-20 p-24">
        {data?.stats.map(stat => (
          <div key={stat.id} className="card shadow-lg hover-lift">
            <div style={{ fontSize: '32px' }}>{stat.icon}</div>
            <div className="text-bold" style={{ fontSize: '24px' }}>
              {stat.value}
            </div>
            <div className="text-muted text-small">{stat.label}</div>
          </div>
        ))}
      </div>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
```

---

## Summary

✅ Global CSS system ready to use
✅ Optimized notifications with throttling
✅ Enhanced Toast component
✅ Responsive design built-in
✅ Dark mode support
✅ Accessibility features
✅ Performance optimized

**Status**: 🟢 **READY TO USE**

Start using the new CSS system and optimized notifications in your components!
