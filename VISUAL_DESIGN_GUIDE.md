# 🎨 Visual UI Guide - New Design System

## Color Palette

```
Primary Gradient:
┌─────────────────────────────────────┐
│ #667eea (Purple)  →  #764ba2 (Violet) │
└─────────────────────────────────────┘

Accent Colors:
┌──────────────────────────────────────────────────────┐
│ Success:  #2e7d32 (Green)                           │
│ Error:    #d32f2f (Red)                             │
│ Warning:  #f57c00 (Orange)                          │
│ Info:     #1967d2 (Blue)                            │
│ Neutral:  #999 (Gray)                               │
└──────────────────────────────────────────────────────┘
```

## Typography Hierarchy

```
Page Title
├─ Font Size: 32-36px
├─ Font Weight: 800 (Bold)
├─ Color: #667eea (Gradient)
└─ Margin Bottom: 8px

Section Title
├─ Font Size: 20-22px
├─ Font Weight: 800
├─ Color: #1967d2
└─ Display: Flex with icon

Body Text
├─ Font Size: 14px
├─ Font Weight: 500
├─ Color: #333
└─ Line Height: 1.5

Label
├─ Font Size: 13px
├─ Font Weight: 700
├─ Color: #333
├─ Text Transform: Uppercase
└─ Letter Spacing: 0.5px

Badge
├─ Font Size: 12px
├─ Font Weight: 600
├─ Padding: 4px 12px
└─ Border Radius: 20px
```

## Component Styles

### Cards
```
┌─────────────────────────────────┐
│  Background: #fff               │
│  Border Radius: 16px            │
│  Padding: 24-32px               │
│  Box Shadow: 0 8px 32px         │
│  Transition: all 0.3s           │
│  Hover: translateY(-8px)        │
└─────────────────────────────────┘
```

### Buttons
```
Primary Button:
┌─────────────────────────────────┐
│  Background: Gradient           │
│  Color: #fff                    │
│  Padding: 12px 20px             │
│  Border Radius: 8px             │
│  Font Weight: 700               │
│  Hover: translateY(-2px)        │
│  Hover Shadow: 0 8px 16px       │
└─────────────────────────────────┘

Delete Button:
┌─────────────────────────────────┐
│  Background: #ff6b6b            │
│  Color: #fff                    │
│  Padding: 8px 16px              │
│  Border Radius: 6px             │
│  Font Weight: 600               │
│  Hover: #ff5252                 │
└─────────────────────────────────┘
```

### Input Fields
```
┌─────────────────────────────────┐
│  Padding: 12px 14px             │
│  Border: 2px solid #e0e0e0      │
│  Border Radius: 8px             │
│  Background: #f8f9fa            │
│  Font Size: 14px                │
│  Focus Border: #667eea          │
│  Focus Background: #fff         │
└─────────────────────────────────┘
```

### Tables
```
Header Row:
┌─────────────────────────────────┐
│  Background: Gradient           │
│  Color: #fff                    │
│  Padding: 14px                  │
│  Font Weight: 700               │
│  Font Size: 13px                │
└─────────────────────────────────┘

Data Row:
┌─────────────────────────────────┐
│  Padding: 14px                  │
│  Border Bottom: 1px solid       │
│  Font Size: 14px                │
│  Hover: Light background        │
└─────────────────────────────────┘
```

## Layout Patterns

### Header Section
```
┌──────────────────────────────────────────┐
│  Gradient Background                     │
│  Padding: 40px 32px                      │
│  ┌────────────────────────────────────┐  │
│  │ Title (32px, Bold)                 │  │
│  │ Subtitle (14px, Light)             │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

### Statistics Grid
```
┌─────────────────────────────────────────────────────┐
│  Display: Grid                                      │
│  Columns: repeat(auto-fit, minmax(240px, 1fr))     │
│  Gap: 20px                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Stat 1   │  │ Stat 2   │  │ Stat 3   │          │
│  │ 📊 42    │  │ 🚨 3     │  │ ⛔ 2     │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────────────────────────────────────┘
```

### Two-Column Layout
```
┌──────────────────────────────────────────────────────┐
│  Display: Grid                                       │
│  Columns: 1fr 1fr                                    │
│  Gap: 32px                                           │
│  ┌──────────────────┐  ┌──────────────────┐         │
│  │   Left Column    │  │   Right Column   │         │
│  │                  │  │                  │         │
│  │  • Create Form   │  │  • Add Questions │         │
│  │  • Item List     │  │  • Questions     │         │
│  │                  │  │                  │         │
│  └──────────────────┘  └──────────────────┘         │
└──────────────────────────────────────────────────────┘
```

## Spacing System

```
Micro:    4px
Small:    8px
Medium:   12px
Base:     16px
Large:    20px
XL:       24px
2XL:      32px
3XL:      40px
```

## Shadow System

```
Subtle:   0 2px 8px rgba(0,0,0,0.08)
Medium:   0 4px 12px rgba(0,0,0,0.1)
Large:    0 8px 32px rgba(0,0,0,0.1)
XL:       0 16px 48px rgba(0,0,0,0.2)
```

## Animation System

```
Transitions:
├─ Duration: 0.3s
├─ Timing: ease
└─ Properties: all, transform, color, background

Hover Effects:
├─ Cards: translateY(-8px)
├─ Buttons: translateY(-2px)
├─ Links: color change
└─ Inputs: border color change

Loading:
├─ Spinner animation
├─ Fade in/out
└─ Skeleton screens
```

## Responsive Breakpoints

```
Mobile:     < 640px
Tablet:     640px - 1024px
Desktop:    > 1024px

Grid Columns:
├─ Mobile:  1 column
├─ Tablet:  2 columns
└─ Desktop: 3-4 columns
```

## Icon System

```
Page Icons:
├─ 📝 Exams
├─ 📊 Dashboard
├─ 🔒 Security
├─ 📋 Manage
├─ ❓ Questions
└─ 📚 Courses

Status Icons:
├─ ✅ Passed
├─ ❌ Failed
├─ 🔜 Upcoming
├─ 🚨 Critical
└─ ⛔ Flagged

Action Icons:
├─ ➕ Add
├─ ✏️ Edit
├─ 🗑️ Delete
├─ 👁️ View
└─ ⚙️ Settings
```

## Badge Styles

```
Success Badge:
┌─────────────────────────────────┐
│  Background: #e8f5e9            │
│  Color: #2e7d32                 │
│  Text: ✅ PASSED                │
└─────────────────────────────────┘

Error Badge:
┌─────────────────────────────────┐
│  Background: #ffebee            │
│  Color: #d32f2f                 │
│  Text: ❌ FAILED                │
└─────────────────────────────────┘

Warning Badge:
┌─────────────────────────────────┐
│  Background: #fff3e0            │
│  Color: #f57c00                 │
│  Text: ⚠️ WARNING               │
└─────────────────────────────────┘

Info Badge:
┌─────────────────────────────────┐
│  Background: #e3f2fd            │
│  Color: #1967d2                 │
│  Text: ℹ️ INFO                  │
└─────────────────────────────────┘
```

## Form Patterns

```
Form Group:
┌─────────────────────────────────┐
│  Display: Flex (column)         │
│  Gap: 6px                       │
│  ┌─────────────────────────────┐│
│  │ Label (uppercase)           ││
│  ├─────────────────────────────┤│
│  │ Input Field                 ││
│  └─────────────────────────────┘│
└─────────────────────────────────┘

Form:
├─ Display: Flex (column)
├─ Gap: 16px
└─ Max Width: 100%
```

## Empty States

```
┌──────────────────────────────────┐
│  Text Align: Center              │
│  Padding: 40px                   │
│  ┌────────────────────────────┐  │
│  │ Icon (48px)                │  │
│  │ 📭                         │  │
│  ├────────────────────────────┤  │
│  │ Message (14px)             │  │
│  │ "No data available"        │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

## Progress Bars

```
┌──────────────────────────────────┐
│ Container:                       │
│ ├─ Height: 8px                  │
│ ├─ Background: #f0f0f0          │
│ ├─ Border Radius: 4px           │
│ └─ Overflow: hidden             │
│                                  │
│ Fill:                            │
│ ├─ Background: Gradient         │
│ ├─ Height: 100%                 │
│ └─ Transition: width 0.3s       │
└──────────────────────────────────┘
```

## Data Visualization

### Bar Charts
```
┌─────────────────────────────────┐
│ Item 1  ████████░░░░░░░░░░░░░░  │
│ Item 2  ██████░░░░░░░░░░░░░░░░░  │
│ Item 3  ████████████░░░░░░░░░░░  │
│ Item 4  ██░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────┘
```

### Statistics Cards
```
┌──────────────────────────────────┐
│  Icon (32px)                     │
│  📊                              │
│                                  │
│  Value (36px, Bold)              │
│  42                              │
│                                  │
│  Label (13px, Gray)              │
│  TOTAL VIOLATIONS                │
└──────────────────────────────────┘
```

---

**This design system ensures consistency, professionalism, and excellent user experience across all pages!**
