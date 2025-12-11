# XeonAI Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern AI generation platforms (MeshAI, Midjourney, Spline) with emphasis on cutting-edge tech aesthetics, immersive 3D presentations, and professional creator tools.

**Core Principles**: 
- Futuristic minimalism with depth and dimension
- Premium feel with glass-morphism and gradient treatments
- Clear information hierarchy for complex AI tools
- Seamless transitions between creative and functional spaces

---

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, modern, excellent for UI
**Accent Font**: Space Grotesk (Google Fonts) - tech-forward for headings

**Hierarchy**:
- Hero Headlines: text-6xl to text-7xl, font-bold, Space Grotesk
- Section Headers: text-4xl to text-5xl, font-bold
- Subheadings: text-2xl to text-3xl, font-semibold
- Body Text: text-base to text-lg, font-normal, Inter
- UI Labels: text-sm, font-medium
- Captions: text-xs to text-sm

---

## Layout & Spacing

**Spacing Scale**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (e.g., p-4, gap-8, mb-12)

**Container System**:
- Page containers: max-w-7xl mx-auto px-6
- Content sections: max-w-6xl for rich content
- Text content: max-w-3xl for readability
- Chat interface: max-w-4xl centered

**Section Padding**: py-16 to py-24 on desktop, py-12 on mobile

---

## Page-Specific Layouts

### Landing Page

**Hero Section** (h-screen):
- Full-viewport immersive experience
- Centered headline and subheadline stack
- Dual CTA buttons (primary + secondary) with backdrop-blur-md backgrounds
- Large hero image: Abstract 3D rendered objects floating in space (holographic, futuristic aesthetic)
- Gradient overlay treatment from bottom for text legibility

**Features Grid** (6 features):
- 3-column grid on desktop (lg:grid-cols-3), 2-col tablet (md:grid-cols-2), single mobile
- Each card: Icon (Heroicons), title, 2-line description
- Subtle border treatment with hover elevation

**Gallery Showcase**:
- 4-column masonry grid (lg:grid-cols-4)
- Category tabs above grid
- Example 3D model thumbnails with captions
- Click to expand modal view

**CTA Section**:
- Centered layout with headline, supporting text
- Primary CTA button + pricing link
- Trust indicators below (no credit card, free generations)

### Sign Up / Sign In Pages

**Layout**: Centered card (max-w-md) on minimal background
- Logo at top
- Form fields stacked with consistent spacing (space-y-4)
- Social auth buttons (Google, GitHub) with icons
- Divider with "or continue with email"
- Email and password inputs with labels
- Primary action button full-width
- Footer link to alternate page (Sign In ↔ Sign Up)

### Chat Interface

**Layout**: Full-height split view
- Left sidebar (w-64): History list with timestamps and truncated prompts
- Main area: Centered conversation flow (max-w-4xl)
- Fixed bottom input bar with backdrop blur

**Message Components**:
- User messages: Right-aligned, compact bubble
- AI responses: Left-aligned with 3D preview card
- 3D Preview Card: Large canvas area (aspect-video) with model viewer, download button, settings toggle

**Input Bar**:
- Text input with placeholder "Describe your 3D model..."
- "Auto" mode toggle chip
- Send button (icon)
- Character count indicator

### Dashboard

**Grid Layout**: 2-column on desktop (lg:grid-cols-2), stacked mobile
- Welcome header with user name
- Stats cards (4 items in 2x2 grid): Total generations, Credits remaining, Models created, Pro status
- Recent generations preview (3 thumbnails with quick actions)
- Quick action buttons section

### History Page

**List Layout**:
- Filter/sort controls at top (dropdown + search)
- Grid view of generations (lg:grid-cols-3 md:grid-cols-2)
- Each item card: Thumbnail, prompt text, timestamp, action menu (download, delete, regenerate)
- Pagination at bottom

### Settings Page

**Tabbed Sections** (vertical tabs on desktop):
- Account: Profile info, email, password change
- API Keys: Generate/revoke keys, usage display
- Preferences: Notification toggles, default export format, quality settings
- Billing: Current plan, usage meter, upgrade CTA

**Form Layout**: Single column, left-aligned labels, full-width inputs

---

## Navigation

**Top Navigation Bar**:
- Logo left (text + icon mark)
- Center links: Dashboard, History, Chat
- Right: Settings icon, Credits display, User avatar menu
- Sticky positioning with backdrop-blur
- Mobile: Hamburger menu with slide-out drawer

---

## Component Library

**Buttons**:
- Primary: Solid fill, font-semibold, px-6 py-3, rounded-lg
- Secondary: Border outline, same padding
- Icon buttons: Square aspect, p-3

**Cards**:
- Elevated style with subtle border
- Rounded corners (rounded-xl)
- Padding p-6
- Hover: slight scale transform

**Inputs**:
- Border style with focus ring
- Padding px-4 py-3
- Rounded-lg
- Label above with mb-2

**Modal Overlays**:
- Centered card with backdrop blur background
- Close button top-right
- Max-width constraints (max-w-2xl)

---

## Images

**Hero Section**: 
- Large abstract 3D composition showcasing floating geometric objects, mesh structures, holographic elements
- Gradient overlay treatment for text contrast
- Position: Full background with parallax suggestion

**Feature Icons**: 
- Use Heroicons for feature grid (cube, photograph, lightning-bolt, sparkles, arrow-down-tray, code-bracket)

**Gallery Thumbnails**: 
- Placeholder descriptions: Character models, architectural structures, sci-fi vehicles, fantasy props
- Aspect ratio: Square (aspect-square) for consistency

**Empty States**:
- Simple iconography with supportive text for empty history/dashboard

---

## Animations

**Minimal & Purposeful**:
- Hero: Gentle fade-in on load
- Hover states: Scale transforms (scale-105) on cards
- Page transitions: Smooth opacity fade
- 3D viewer: Orbital rotation on model display
- NO scroll-triggered animations or parallax effects