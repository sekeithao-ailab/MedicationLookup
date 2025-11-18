# Design Guidelines: Hope Street Health Medication Lookup Tool

## Design Approach
**Utility-First Design System**: This healthcare tool prioritizes accessibility, readability, and efficiency over aesthetic flourishes. Following principles of accessible healthcare design with a focus on clarity for users with limited digital literacy, vision impairments, and high-stress situations.

## Color System
- **Primary Blue**: `#2C5F8D` - Headers, primary buttons, trust elements
- **Warning Red**: `#C41E3A` - Warning sections with light red background (`#FEE`) for warnings text
- **Success Green**: `#2D7D46` - Positive confirmations, safe information indicators
- **Background**: `#F5F5F5` - Page background for reduced eye strain
- **Text Primary**: `#1A1A1A` - High contrast for body text
- **Card Background**: `#FFFFFF` - Medication cards and search containers

## Typography Hierarchy
- **System Font Stack**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, Helvetica, sans-serif`
- **Page Title**: 32px, bold, #2C5F8D
- **Section Headings**: 24px, bold, #1A1A1A
- **Medication Name**: 28px, bold, #2C5F8D
- **Field Labels**: 14px, uppercase, semibold, #666 (e.g., "BRAND NAMES:", "WARNINGS:")
- **Body Text**: 18px, regular, #1A1A1A (all medication information)
- **Mobile Body**: 16px minimum for all text

## Layout System
**Spacing Scale**: Use Tailwind units of 4, 5, 6, 8, and 12 for consistent rhythm (p-4, mb-6, space-y-8, py-12)

**Container Structure**:
- Max width: 800px (`max-w-3xl`) centered on all viewports
- Page padding: 20px (p-5) on mobile, 32px (p-8) on desktop
- Card padding: 24px (p-6)
- Spacing between sections: 24px (space-y-6)

## Component Library

### Search Interface
- **Search Container**: White card with subtle shadow, rounded corners (rounded-lg)
- **Search Input**: Large (h-14), full width, 18px text, 1px border (#DDD), focus ring in primary blue
- **Placeholder**: "Type medication name..." in gray (#999)
- **Example Text**: Below search, 14px, gray, "Try: Lisinopril, Metformin, Zoloft"

### Medication Card
**Structure** (appears after search selection):
1. Generic Name (top, 28px bold, primary blue)
2. Six information sections, each with:
   - Label (uppercase, 14px, semibold, gray)
   - Content (18px, black, generous line-height 1.6)
   - Spacing: 20px between sections

**Warning Section Styling**:
- Light red background (#FEE2E2)
- Red text (#C41E3A)
- Padding: 16px
- Rounded corners
- Bold text with ⚠️ emoji prefix

### Buttons
- **Primary Button**: Full width mobile / auto desktop, h-12 minimum (48px for accessibility), primary blue background, white text, 16px, rounded-lg, bold
- **Button Text**: "Search Again" / "Reset Search"
- **Hover State**: Slightly darker blue (#1E4A6F)

### Results List (if showing multiple matches)
- Stack vertically (space-y-3)
- Each result: White card, padding p-4, clickable, hover effect (light blue background #EEF6FF)
- Show generic name (18px bold) and brand names (16px gray) in each result

### Error State
- Centered text, 18px
- Gray color (#666)
- Suggestion text below in primary blue
- Show clickable list of all available medications

## Accessibility Requirements
- **Touch Targets**: All interactive elements minimum 44px × 44px
- **Contrast Ratios**: Maintain WCAG AA (4.5:1 for body text, 3:1 for large text)
- **Focus Indicators**: 2px solid blue outline on all interactive elements
- **No Horizontal Scroll**: All content fits viewport width at all breakpoints
- **Clear Visual Hierarchy**: Use size, weight, and spacing (not just color) to communicate importance

## Responsive Breakpoints
- **Mobile** (320px-767px): Single column, full-width search, stacked information, large touch targets
- **Tablet** (768px-1023px): Centered 800px container, slightly larger text
- **Desktop** (1024px+): Same 800px container centered, comfortable white space

## Visual Design Principles
1. **Minimal Decoration**: No gradients, shadows only for depth, no animations
2. **Generous White Space**: Breathing room between all elements
3. **Information Density**: Clear but not cramped - prioritize scannability
4. **Color Coding**: Consistent use of red for warnings, blue for information, green sparingly for confirmations
5. **Single-Column Layout**: All content stacks vertically for simplicity
6. **High Legibility**: Strong contrast, large text, clear font rendering

## Images
**No images required** - This is a pure utility interface focused on text-based medication information. The design relies on typography, spacing, and color-coding for visual hierarchy and clarity.