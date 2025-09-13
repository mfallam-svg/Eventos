# Figma Design Specification - Gestor de Voluntarios

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--primary-50: #f0f4f8
--primary-500: #0B2545  /* Main Primary */
--primary-600: #092039
--primary-900: #031115

/* Secondary Colors */
--secondary-50: #e6f3ff
--secondary-500: #0A74DA  /* Main Secondary */
--secondary-600: #0866c2
--secondary-900: #043e7a

/* Accent Colors */
--accent-50: #fef9e7
--accent-500: #F2C94C  /* Main Accent */
--accent-600: #e6b843
--accent-900: #bf8528

/* Neutral Colors */
--background: #F8FAFC
--text: #111827
--gray-50: #f9fafb
--gray-100: #f3f4f6
--gray-200: #e5e7eb
--gray-300: #d1d5db
--gray-400: #9ca3af
--gray-500: #6b7280
--gray-600: #4b5563
--gray-700: #374151
--gray-800: #1f2937
--gray-900: #111827
```

### Typography
```css
/* Font Families */
--font-display: 'Playfair Display', serif
--font-body: 'Inter', sans-serif

/* Font Sizes */
--text-xs: 12px
--text-sm: 14px
--text-base: 16px
--text-lg: 18px
--text-xl: 20px
--text-2xl: 24px
--text-3xl: 30px
--text-4xl: 36px

/* Font Weights */
--font-light: 300
--font-normal: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
```

### Spacing Scale
```css
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-5: 20px
--space-6: 24px
--space-8: 32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
--space-24: 96px
```

### Border Radius
```css
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
--radius-full: 9999px
```

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)
```

## 📱 Component Library

### 1. Buttons

#### Primary Button
```
Background: #0B2545
Text: White
Padding: 8px 16px
Border Radius: 8px
Font: Inter Medium 14px
Hover: #092039
Focus: Ring 2px #0B2545 with 2px offset
Transition: 180ms
```

#### Secondary Button
```
Background: #0A74DA
Text: White
Padding: 8px 16px
Border Radius: 8px
Font: Inter Medium 14px
Hover: #0866c2
Focus: Ring 2px #0A74DA with 2px offset
Transition: 180ms
```

#### Accent Button
```
Background: #F2C94C
Text: #0B2545
Padding: 8px 16px
Border Radius: 8px
Font: Inter Medium 14px
Hover: #e6b843
Focus: Ring 2px #F2C94C with 2px offset
Transition: 180ms
```

#### Outline Button
```
Background: Transparent
Border: 1px solid #0B2545
Text: #0B2545
Padding: 8px 16px
Border Radius: 8px
Font: Inter Medium 14px
Hover: Background #0B2545, Text White
Focus: Ring 2px #0B2545 with 2px offset
Transition: 180ms
```

### 2. Input Fields

#### Text Input
```
Background: White
Border: 1px solid #d1d5db
Padding: 8px 12px
Border Radius: 8px
Font: Inter Regular 14px
Focus: Border transparent, Ring 2px #0A74DA
Transition: 180ms
```

#### Select Dropdown
```
Background: White
Border: 1px solid #d1d5db
Padding: 8px 12px
Border Radius: 8px
Font: Inter Regular 14px
Icon: ChevronDown 16px
Focus: Border transparent, Ring 2px #0A74DA
Transition: 180ms
```

#### Textarea
```
Background: White
Border: 1px solid #d1d5db
Padding: 8px 12px
Border Radius: 8px
Font: Inter Regular 14px
Min Height: 80px
Resize: Vertical
Focus: Border transparent, Ring 2px #0A74DA
Transition: 180ms
```

### 3. Cards

#### Standard Card
```
Background: White
Border: 1px solid #e5e7eb
Border Radius: 8px
Padding: 24px
Shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)
Hover: Shadow 0 4px 6px -1px rgb(0 0 0 / 0.1)
Transition: 260ms
```

### 4. Modal

#### Modal Overlay
```
Background: rgba(0, 0, 0, 0.5)
Position: Fixed full screen
Z-index: 50
Transition: 260ms opacity
```

#### Modal Container
```
Background: White
Border Radius: 8px
Shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1)
Max Width: 512px (md), 672px (lg), 896px (xl)
Margin: 16px
Transform: Scale and opacity transition 260ms
```

#### Modal Header
```
Padding: 24px 24px 16px 24px
Border Bottom: 1px solid #e5e7eb
Title: Playfair Display Semibold 20px #111827
Close Button: 32px × 32px, hover bg #f3f4f6
```

#### Modal Content
```
Padding: 24px
```

### 5. Navigation

#### Sidebar (Desktop)
```
Width: 256px
Background: White
Border Right: 1px solid #e5e7eb
Height: 100vh
Position: Fixed
Z-index: 50
```

#### Sidebar Header
```
Padding: 24px
Border Bottom: 1px solid #e5e7eb
Logo: 32px × 32px circle, bg #0B2545
Title: Playfair Display Semibold 18px #0B2545
Subtitle: Inter Regular 14px #6b7280
```

#### Sidebar Item
```
Padding: 12px 16px
Margin: 4px 16px
Border Radius: 8px
Font: Inter Medium 14px #374151
Icon: 20px × 20px
Hover: Background #f3f4f6, Text #0B2545
Active: Background #f0f4f8, Text #0B2545, Border Right 2px #0B2545
Transition: 180ms
```

#### Mobile Menu
```
Width: 256px
Background: White
Border Right: 1px solid #e5e7eb
Height: 100vh
Position: Fixed
Z-index: 50
Transform: translateX(-100%) when closed
Transition: 260ms transform
```

### 6. Status Indicators

#### Status Badge
```
Padding: 2px 10px
Border Radius: 9999px
Font: Inter Medium 12px

Active: Background #dcfce7, Text #166534
Inactive: Background #f3f4f6, Text #374151
Pending: Background #fef3c7, Text #92400e
Approved: Background #dcfce7, Text #166534
Rejected: Background #fee2e2, Text #991b1b
```

### 7. Data Display

#### Table Header
```
Background: #f9fafb
Padding: 12px 16px
Font: Inter Medium 12px #374151
Text Transform: Uppercase
Letter Spacing: 0.05em
```

#### Table Cell
```
Padding: 16px
Border Bottom: 1px solid #f3f4f6
Font: Inter Regular 14px #111827
```

#### Empty State
```
Padding: 48px 24px
Text Align: Center
Icon: 48px × 48px #9ca3af
Title: Inter Medium 18px #111827
Description: Inter Regular 14px #6b7280
Action Button: Primary or Outline
```

## 📐 Layout Specifications

### Grid System
```
Columns: 12
Gutter: 24px
Max Width: 1200px
Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
```

### Page Layout

#### Desktop Layout
```
Sidebar: 256px fixed left
Main Content: calc(100% - 256px) margin-left
Padding: 32px
```

#### Mobile Layout
```
Header: 60px fixed top
Mobile Menu: 256px overlay
Main Content: 100% width
Padding: 16px
```

### Content Spacing
```
Page Title: margin-bottom 32px
Section Spacing: margin-bottom 32px
Card Grid Gap: 24px
Form Field Gap: 16px
Button Group Gap: 12px
```

## 🎯 Interactive States

### Hover States
```
Buttons: Background color change + slight scale (1.02)
Cards: Shadow elevation increase
Links: Color change to primary
Icons: Color change + slight scale (1.1)
Transition: 180ms ease-out
```

### Focus States
```
All Interactive Elements: 2px ring with 2px offset
Ring Color: Matches element's primary color
Outline: none (replaced by ring)
Transition: 180ms ease-out
```

### Active States
```
Buttons: Slight scale down (0.98) + darker background
Navigation Items: Background + border indicator
Transition: 180ms ease-out
```

### Loading States
```
Buttons: Spinner icon + disabled state
Forms: Skeleton placeholders
Lists: Shimmer effect
Color: #e5e7eb for placeholders
```

## 📱 Responsive Behavior

### Mobile Adaptations
```
Navigation: Sidebar → Hamburger menu
Grid: 3 columns → 2 columns → 1 column
Forms: Side-by-side → Stacked
Buttons: Full width on mobile
Font Sizes: Slightly smaller on mobile
Touch Targets: Minimum 44px × 44px
```

### Tablet Adaptations
```
Navigation: Sidebar remains
Grid: 3 columns → 2 columns
Forms: Mixed layout (some stacked)
Buttons: Maintain desktop sizing
```

## 🔧 Animation Specifications

### Transition Durations
```
Fast: 180ms (hover, focus, small changes)
Medium: 260ms (modal, drawer, larger changes)
Slow: 400ms (page transitions, complex animations)
```

### Easing Functions
```
Standard: ease-out (most interactions)
Entrance: ease-out (elements appearing)
Exit: ease-in (elements disappearing)
Bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55) (playful interactions)
```

### Animation Types
```
Fade: opacity 0 ↔ 1
Slide: transform translateX/Y
Scale: transform scale 0.95 ↔ 1
Rotate: transform rotate (loading spinners)
```

## 📋 Figma File Structure

### Pages
1. **🎨 Design System** - Colors, typography, components
2. **📱 Mobile Screens** - All mobile layouts
3. **💻 Desktop Screens** - All desktop layouts
4. **🧩 Components** - Reusable component library
5. **🔄 User Flows** - Interaction flows
6. **📐 Wireframes** - Low-fidelity layouts

### Artboard Sizes
```
Mobile: 375px × 812px (iPhone 12 Pro)
Tablet: 768px × 1024px (iPad)
Desktop: 1440px × 900px (Standard desktop)
Component: Variable (auto-layout)
```

### Layer Organization
```
📁 Page
  📁 Header
  📁 Navigation
  📁 Main Content
    📁 Section 1
    📁 Section 2
  📁 Modals
  📁 Overlays
```

### Component Variants
```
Button: [Type: Primary/Secondary/Accent/Outline] × [Size: Small/Medium/Large] × [State: Default/Hover/Focus/Disabled]
Input: [Type: Text/Email/Password/Select] × [State: Default/Focus/Error/Disabled]
Card: [Type: Default/Hover/Selected] × [Size: Small/Medium/Large]
```

---

**Note**: This specification serves as a comprehensive guide for implementing the design in Figma. Each component should be created as a reusable component with proper variants and auto-layout for maximum flexibility and consistency.