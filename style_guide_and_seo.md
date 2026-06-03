# Mathan G Portfolio - Style Guide & SEO Metadata

This guide outlines the visual guidelines, design systems, search engine parameters, and GitHub documentation guidelines.

---

## 🎨 A: Style Guide

### 1. Color Palette
- **Primary Background**: `#0f1724` (Deep Dark Navy)
- **Secondary Card Background**: `#1e293b` (Slate Navy)
- **Primary Accent / Interactivity**: `#0ea5a4` (Vibrant Teal)
- **Text Color Primary**: `#ffffff` (Solid White)
- **Text Color Secondary**: `#cbd5e1` (Light Slate Gray)
- **Glow / Highlighting Shadows**: `rgba(14, 165, 164, 0.15)`

### 2. Fonts & Typography
- **Headings**: `Poppins`, sans-serif (Weights: 500, 600, 700)
- **Body & Paragraphs**: `Inter`, sans-serif (Weights: 300, 400, 500)
- **Monospace Code Text**: `Courier New`, monospace (Weights: 400)

### 3. Layout & Structure
- **Breakpoints**:
  - Desktop / Large Devices: Up to `1100px` max-width container.
  - Tablets / Medium Devices: `< 1024px` (shrinks headlines).
  - Mobile Devices: `< 768px` (shifts layout to single column, opens mobile drawer menu).
- **Navigation**: Sticky top navigation bar with blur effect (`backdrop-filter`) and active link underline anchors.
- **Card-Style Displays**: Used for projects, education milestones, and skills elements to create clean visual groupings.

### 4. Micro-interactions
- **Hover Card Lift**: Cards translate upward (`transform: translateY(-5px)`) and change border color to teal with a subtle radial glow shadow on hover.
- **Button Glows**: Hovering over CTAs increases background saturation, lifts position, and expands the dropshadow glow.
- **Animated Skills**: Skill progress bars animate fluidly from `0%` to their target levels once they enter the viewport.
- **Scroll Fade-In**: Elements slide up and fade in smoothly as you scroll down the page.

---

## 🔍 B: SEO Meta Description
*Target: ~155 Characters*
- **Final Text**:
  `Portfolio of Mathan G, a B.Tech student in AI & Data Science at Kathir College. Featuring machine learning, database automation, and web development projects.`
- **Character Count**: 153 characters (including spaces).

---

## 📁 C: Suggested GitHub README Lines

### Project 1: Online Voting System
1. "Interactive online voting portal engineered with semantic HTML5, custom CSS styling, and secure local validation."
2. "Employs client-side JavaScript checks combined with structured SQL schemas for unique voter identification."
3. "Optimizes voter authentication flows to prevent ballot double-casting and manual processing bottlenecks."

### Project 2: Fraud Detection System
1. "AI-powered transaction risk classifier implementing Logistic Regression and Random Forest models in Python."
2. "Applies SMOTE (Synthetic Minority Over-sampling Technique) and advanced feature engineering to handle class imbalance."
3. "Evaluates predictive accuracy using high-precision thresholds, minimizing false negative processing rates."
