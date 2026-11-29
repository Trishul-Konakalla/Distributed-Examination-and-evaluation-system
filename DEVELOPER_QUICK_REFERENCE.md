# Quick Reference - New Features & Components

## 🔔 Toast Notifications

### Import
```javascript
import { ToastContainer, useToast } from '../components/Toast';
```

### Usage
```javascript
const { toasts, addToast, removeToast } = useToast();

// Add toast
addToast('Operation successful', 'success');
addToast('Something went wrong', 'error');
addToast('Please note this', 'info');
addToast('Be careful', 'warning');

// Render container
<ToastContainer toasts={toasts} removeToast={removeToast} />
```

### Toast Types
- `'success'` - Green, checkmark icon
- `'error'` - Red, X icon
- `'info'` - Blue, info icon
- `'warning'` - Orange, warning icon

---

## 🔄 Refresh Button Pattern

### Basic Implementation
```javascript
const [loading, setLoading] = useState(false);

const loadData = async () => {
  try {
    setLoading(true);
    const res = await getDataAPI();
    setData(res.data);
    addToast('Data refreshed', 'success');
  } catch (err) {
    addToast('Failed to load data', 'error');
  } finally {
    setLoading(false);
  }
};

// In JSX
<button style={s.btn} onClick={loadData}>🔄 Refresh</button>
```

---

## 🔍 Search Implementation

### State Setup
```javascript
const [search, setSearch] = useState('');
const [items, setItems] = useState([]);
const [filtered, setFiltered] = useState([]);

useEffect(() => {
  const result = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );
  setFiltered(result);
}, [items, search]);
```

### Search Input
```javascript
<input 
  style={s.searchBox}
  type="text"
  placeholder="🔍 Search..."
  value={search}
  onChange={e => setSearch(e.target.value)}
/>
```

### Display Results
```javascript
{filtered.length > 0 ? (
  <div>{filtered.map(item => <div key={item.id}>{item.name}</div>)}</div>
) : (
  <div>No results found</div>
)}
```

---

## ↕️ Sorting Implementation

### State Setup
```javascript
const [sortBy, setSortBy] = useState('id');
const [sortAsc, setSortAsc] = useState(false);

const handleSort = (field) => {
  if (sortBy === field) {
    setSortAsc(!sortAsc);
  } else {
    setSortBy(field);
    setSortAsc(false);
  }
};

const getSorted = () => {
  const sorted = [...data];
  sorted.sort((a, b) => {
    const aVal = a[sortBy];
    const bVal = b[sortBy];
    return sortAsc ? aVal - bVal : bVal - aVal;
  });
  return sorted;
};
```

### Table Header with Sort
```javascript
<th style={s.th} onClick={() => handleSort('score')}>
  Score {sortBy === 'score' && (sortAsc ? '↑' : '↓')}
</th>
```

### Render Sorted Data
```javascript
{getSorted().map(item => (
  <tr key={item.id}>
    <td>{item.name}</td>
    <td>{item.score}</td>
  </tr>
))}
```

---

## 📊 FacultyAudit API Endpoints

### Available Endpoints
```javascript
// Get all violations
const violations = await getViolations();

// Get flagged students
const flagged = await getFlaggedStudents();

// Get audit logs
const logs = await getAuditLogs();

// Get violations for specific student
const studentViolations = await getStudentViolations('username');
```

### Response Format - Violations
```javascript
{
  id: 1,
  studentUsername: 'john_doe',
  violationType: 'COPY_PASTE',
  severity: 'CRITICAL',
  timestamp: '2024-01-15T10:30:00',
  examId: 5
}
```

### Response Format - Flagged Students
```javascript
{
  id: 1,
  username: 'john_doe',
  violations: 5,
  lastViolationTime: '2024-01-15T10:30:00',
  status: 'FLAGGED'
}
```

---

## 🎨 Styling Reference

### Common Styles
```javascript
const s = {
  btn: { 
    padding: '8px 16px', 
    background: '#fff', 
    color: '#667eea', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontSize: 14, 
    fontWeight: 700 
  },
  searchBox: { 
    padding: '10px 14px', 
    border: '2px solid #e0e0e0', 
    borderRadius: '8px', 
    fontSize: 14, 
    fontFamily: 'inherit', 
    background: '#f8f9fa' 
  },
  th: { 
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
    color: '#fff', 
    padding: '16px', 
    textAlign: 'left', 
    fontSize: 13, 
    fontWeight: 700, 
    cursor: 'pointer', 
    userSelect: 'none' 
  }
};
```

---

## 🚀 Common Patterns

### Loading State
```javascript
if (loading) return <div>Loading...</div>;
if (!data) return <div>No data</div>;
return <div>{/* render data */}</div>;
```

### Error Handling
```javascript
try {
  const res = await apiCall();
  setData(res.data);
  addToast('Success', 'success');
} catch (err) {
  console.error(err);
  addToast('Error occurred', 'error');
}
```

### Parallel API Calls
```javascript
const [data1, data2] = await Promise.all([
  api1().catch(() => ({ data: [] })),
  api2().catch(() => ({ data: [] }))
]);
```

---

## 📝 Component Checklist

When creating a new page, include:
- [ ] Toast hook integration
- [ ] Refresh button in header
- [ ] Search functionality (if applicable)
- [ ] Sorting on tables (if applicable)
- [ ] Loading state
- [ ] Empty state
- [ ] Error handling
- [ ] Toast notifications for all operations
- [ ] Responsive design
- [ ] Accessibility (alt text, labels)

---

## 🐛 Debugging Tips

### Toast Not Showing?
- Ensure `<ToastContainer>` is rendered at page level
- Check `toasts` array is being populated
- Verify `removeToast` callback is passed

### Search Not Working?
- Check field names match data structure
- Ensure `toLowerCase()` is used for case-insensitive search
- Verify filter logic in useEffect dependency array

### Sorting Not Toggling?
- Check `handleSort` function is called on header click
- Verify `getSorted()` is called in render
- Ensure sort state updates trigger re-render

### API Not Loading?
- Check endpoint URL in api.js
- Verify token is in localStorage
- Check browser console for CORS errors
- Ensure backend service is running

---

## 📚 File Locations

- Toast Component: `src/components/Toast.js`
- API Endpoints: `src/services/api.js`
- StudentDashboard: `src/pages/StudentDashboard.js`
- ExamList: `src/pages/ExamList.js`
- ManageExams: `src/pages/admin/ManageExams.js`
- FacultyAudit: `src/pages/admin/FacultyAudit.js`

---

## ✅ Testing Checklist

- [ ] Toast appears on success
- [ ] Toast appears on error
- [ ] Toast auto-dismisses after 3s
- [ ] Refresh button reloads data
- [ ] Search filters in real-time
- [ ] Sort toggles ascending/descending
- [ ] Sort indicator shows direction
- [ ] Empty state displays when no data
- [ ] Loading state shows during fetch
- [ ] Error toast shows on API failure

---

## 🎯 Performance Tips

1. Use `Promise.all()` for parallel API calls
2. Debounce search input for large datasets
3. Memoize sorted/filtered results with `useMemo`
4. Lazy load tables with pagination
5. Use `useCallback` for event handlers

---

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Verify API endpoints are correct
3. Check backend service is running
4. Review component props and state
5. Test with sample data first
