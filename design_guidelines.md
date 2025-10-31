# ToneSnap Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Experience-Focused Learning App)

**Primary References:**
- **Duolingo:** Gamified progression system, achievement celebrations, playful micro-interactions
- **Imprint:** Clean card-based microlearning, beautiful minimalist illustrations, focused content delivery
- **Linear:** Modern typography hierarchy, crisp UI elements, sophisticated spacing
- **ToneGym:** Music-specific interactive elements, clear audio feedback patterns

**Design Philosophy:** Create an inviting, approachable learning environment that makes complex music theory feel accessible through visual clarity, purposeful interactions, and rewarding progression feedback.

---

## Typography System

**Font Stack:**
- **Primary (Interface):** Inter (Google Fonts) - Headings, buttons, labels, body text
- **Accent (Music Notation):** Instrument Serif (Google Fonts) - Music terminology, theory concepts

**Type Scale:**
- **Display (Module Titles):** text-3xl md:text-4xl, font-bold
- **Heading 1 (Section Headers):** text-2xl md:text-3xl, font-semibold
- **Heading 2 (Card Titles):** text-xl md:text-2xl, font-semibold
- **Heading 3 (Component Labels):** text-lg, font-medium
- **Body Large (Primary Content):** text-base md:text-lg, font-normal
- **Body (Default):** text-sm md:text-base, font-normal
- **Caption (Metadata, Progress):** text-xs md:text-sm, font-medium

---

## Layout System

**Spacing Primitives (Tailwind Units):**
- **Core Set:** 2, 4, 6, 8, 12, 16, 24
- **Component Padding:** p-4 (mobile), p-6 (tablet), p-8 (desktop)
- **Section Spacing:** space-y-6 (mobile), space-y-8 (desktop)
- **Card Gaps:** gap-4 (lists), gap-6 (grids)

**Container Strategy:**
- **App Shell:** max-w-7xl mx-auto px-4 md:px-6
- **Learning Content:** max-w-4xl mx-auto (optimal reading width)
- **Mobile Cards:** Full-width with px-4 margins
- **Interactive Builders:** max-w-2xl mx-auto (focused interaction)

**Grid Patterns:**
- **Module Cards:** grid-cols-1 md:grid-cols-2 gap-4 md:gap-6
- **Progress Dashboard:** grid-cols-2 md:grid-cols-4 gap-4
- **Quiz Options:** grid-cols-1 gap-3 (stack for clarity)

---

## Component Library

### Navigation
**Bottom Tab Bar (Mobile Primary):**
- Fixed bottom navigation with 4-5 tabs
- Icon + label for each tab
- Active state with visual indicator
- Height: h-16, safe area padding

**Top Header:**
- Minimal height (h-14 md:h-16)
- Streak counter (prominent, right-aligned)
- Back button (contextual)
- Language toggle (settings icon)

### Learning Cards
**Module Card:**
- Rounded corners (rounded-2xl)
- Illustration/icon at top (h-32 md:h-40)
- Title + brief description
- Progress bar at bottom (h-2)
- Completion badge (absolute top-right)
- Tap target: min-h-48

**Concept Explanation Card:**
- Full-width content area
- Animated diagram/illustration (h-48 md:h-64)
- Text explanation below (max 2-3 lines)
- "Next" button bottom-right
- Swipe gesture support

### Interactive Elements
**Visual Chord Builder:**
- Piano keyboard interface (scrollable horizontally)
- Note selection with immediate audio feedback
- Current chord name display above
- Visual highlighting of selected notes
- Clear/reset button

**Interval Builder:**
- Two-note selector with draggable staff notation
- Visual arc showing interval distance
- Immediate name display ("Perfect Fifth")
- Audio playback button (harmonic + melodic)

### Quiz Components
**Listening Quiz Card:**
- Large play button (centered, w-20 h-20)
- Waveform visualization during playback
- 3-4 answer options as buttons below
- Immediate feedback (correct/incorrect animation)
- "Play Again" mini-button

**Multiple Choice Options:**
- Stacked buttons (h-14 each)
- Clear tap targets with spacing (gap-3)
- Disabled state post-answer
- Success/error state with icon

### Progress & Gamification
**Streak Meter:**
- Horizontal flame/fire icon sequence
- Current streak number (large, bold)
- Progress to next milestone
- Subtle glow effect on active streak
- Placement: Dashboard top or header

**Module Progress:**
- Circular progress ring (w-16 h-16)
- Percentage inside
- Completion checkmark overlay at 100%

**Achievement Badge:**
- Circular or shield shape (w-12 h-12)
- Icon representation
- Tooltip on hover/tap
- Grouped in collections (grid-cols-3 md:grid-cols-5)

### Forms & Inputs
**Text Input:**
- Height: h-12
- Rounded: rounded-lg
- Clear label above (text-sm font-medium)
- Focus state with ring

**Button Hierarchy:**
- **Primary CTA:** h-12 md:h-14, rounded-xl, w-full on mobile, font-semibold
- **Secondary:** h-10 md:h-12, rounded-lg
- **Icon Button:** w-10 h-10 md:w-12 h-12, rounded-full

### Dashboard & Overview
**Stats Grid:**
- 2x2 grid on mobile, 4 columns on desktop
- Each stat card: rounded-xl, p-6
- Large number (text-3xl font-bold)
- Label below (text-sm)
- Icon top-left

**Module List:**
- Accordion-style expandable sections
- Category headers (collapsible)
- Individual module rows with progress indicators
- "Continue" or "Start" button per module

---

## Animation Guidelines

**Strategic Use Only:**
- **Module Completion:** Confetti burst (brief, 1s)
- **Correct Answer:** Green checkmark scale-in (0.3s)
- **Incorrect Answer:** Gentle shake (0.4s)
- **Streak Milestone:** Flame pulse effect (0.5s)
- **Card Transitions:** Slide up on entry (0.3s ease-out)

**Prohibited:**
- No continuous background animations
- No parallax scrolling effects
- No hover animations on mobile-first design
- No auto-playing audio without user trigger

---

## Accessibility Standards

- Minimum touch target: 44x44px (w-11 h-11)
- High contrast ratios maintained throughout
- Focus indicators on all interactive elements (ring-2)
- Keyboard navigation support for web version
- Screen reader labels for all icon-only buttons
- Audio controls clearly labeled with text + icon
- Language toggle accessible from all screens

---

## Responsive Breakpoints

- **Mobile (default):** < 768px
- **Tablet (md:):** ≥ 768px
- **Desktop (lg:):** ≥ 1024px

**Adaptive Patterns:**
- Bottom nav on mobile → Side nav on desktop
- Single-column content → Two-column where beneficial
- Full-width cards → Fixed-width centered content
- Stacked quiz options → Remain stacked (optimal for decision-making)