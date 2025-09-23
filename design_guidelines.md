# Mobile-First Savings Tracker Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern fintech apps like Mint, YNAB, and banking apps that excel at financial visualization and user engagement for young professionals.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: 220 85% 25% (deep blue for trust and financial stability)
- Dark Mode: 220 80% 15% (darker blue maintaining brand consistency)

**Secondary Colors:**
- Success Green: 142 71% 45% (for goal achievements and positive progress)
- Warning Orange: 38 92% 58% (for encouragement alerts and milestones)
- Neutral Gray: 220 15% 25% (for text and secondary elements)

**Background Colors:**
- Light Mode: 0 0% 98% (soft white)
- Dark Mode: 220 20% 8% (deep charcoal)

### B. Typography
**Primary Font**: Inter via Google Fonts CDN
- Headers: 600-700 weight, 24-32px for goal titles
- Body Text: 400-500 weight, 16-18px for readable content
- Numbers/Amounts: 600 weight, 20-24px for financial figures
- Labels: 500 weight, 14px for form labels and secondary text

### C. Layout System
**Tailwind Spacing Units**: Primarily use 2, 4, 6, and 8 units
- Card padding: p-6
- Section spacing: space-y-8
- Button padding: px-6 py-3
- Icon spacing: gap-4

### D. Component Library

**Navigation:**
- Bottom tab navigation for mobile-first approach
- Clean icons with labels for Dashboard, Goals, Friends, Profile

**Cards:**
- Goal cards with rounded corners (rounded-lg)
- Subtle shadows for depth without overwhelming
- Progress bars integrated into card design

**Forms:**
- Large touch-friendly inputs (min-height: 48px)
- Clear labels above inputs
- Primary action buttons with high contrast

**Progress Visualization:**
- Animated progress bars using CSS transitions
- Percentage indicators prominently displayed
- Visual milestone markers at 25%, 50%, 75% completion

**Data Displays:**
- Currency formatting with proper spacing
- Goal timelines with visual indicators
- Achievement badges for completed goals

**Overlays:**
- Modal dialogs for goal creation and editing
- Toast notifications for encouragement alerts
- Confirmation dialogs for important actions

### E. Mobile-First Considerations

**Touch Interactions:**
- Minimum 44px touch targets for all interactive elements
- Swipe gestures for goal card navigation
- Pull-to-refresh on main dashboard

**Visual Hierarchy:**
- Large, bold numbers for savings amounts and progress
- Clear visual separation between different goals
- Prominent call-to-action buttons for adding progress

**Responsive Behavior:**
- Single-column layout on mobile
- Card-based design that stacks vertically
- Expandable sections for detailed goal information

## Key Design Principles

1. **Trust & Security**: Use blue color palette and clean typography to convey financial reliability
2. **Progress Motivation**: Prominent progress bars and achievement indicators to encourage continued saving
3. **Social Engagement**: Simple sharing interfaces that don't overwhelm the core savings experience
4. **Accessibility**: High contrast ratios and large touch targets for inclusive design
5. **Simplicity**: Clean, uncluttered interface focusing on essential savings tracking features

## Images
No large hero images required. Use simple icons from Heroicons for:
- Goal categories (car, vacation, piggy bank)
- Navigation elements (home, target, users, user-circle)
- Progress indicators (check-circle, trending-up)
- Social features (share, user-plus)

The design should feel trustworthy yet approachable, encouraging young professionals to engage with their financial goals through clear visual feedback and gentle gamification elements.