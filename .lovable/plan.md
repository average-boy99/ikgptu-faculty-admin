

# IKGPTU Guest Faculty Management System — Implementation Plan

## Overview
A professional, institutional-grade admin dashboard for managing guest faculty records at Punjab Technical University. The design follows a formal government/university aesthetic — clean, authoritative, and structured.

---

## 1. Design System & Theming
- **Primary:** Dark Blue (#003366)
- **Accent:** Golden Yellow (#FDB913)
- **Background:** Light Gray (#F5F7FA), White cards
- **Typography:** Serif font (Merriweather) for headings, Sans-serif (Inter) for body
- Flat design — no gradients, glassmorphism, or rounded playful elements
- Subtle shadows and blue top-borders on cards
- Gold underline separators for visual hierarchy

## 2. Layout Structure

### Top Header Bar
- Full-width dark blue bar with university emblem/logo on the left
- Centered title: "IKGPTU Guest Faculty Management System"
- Right side: logged-in user name, role badge, and Logout button
- Gold underline separator beneath the header

### Left Sidebar Navigation
- Persistent vertical nav panel with icon + label for each item:
  - Dashboard, Faculty Records, Add Faculty, Bulk Upload, Reports, Audit Logs, User Management, Backup
- Active item highlighted with gold accent
- Collapsible with a trigger button in the header

### Main Content Area
- Renders the active page to the right of the sidebar

## 3. Pages

### Dashboard
- **4 Stat Cards** (Total Faculty, Years Covered, Total Branches, Latest Year) — white cards with blue top border, subtle shadow, and large numeric values
- **Charts Section** using Recharts:
  - Branch distribution (bar chart)
  - Year-wise faculty count (bar/line chart)
  - Month-wise distribution (bar chart)
- All charts styled in the blue/gold palette

### Faculty Records
- Professional search bar at the top
- Horizontal filter dropdowns (Branch, Year, Month)
- Download/Export button aligned right
- Large data table with alternating row colors, hover highlight, and sticky header
- Sample/mock data pre-populated

### Add Faculty / Edit Faculty
- Clean two-column form layout
- Fields: Name, Department, Branch, Qualification, Joining Date, etc.
- Blue "Submit" button, outlined "Cancel" button
- Form validation with clear error states

### Bulk Upload
- File upload area for CSV/Excel
- Instructions and template download link
- Upload progress indicator

### Reports
- Summary statistics and exportable report views
- Filterable by year, branch, month

### Audit Logs
- Structured table with columns: Timestamp, User, Action, Details
- Timestamps in muted gray
- Action type color-coded: Add (green), Edit (blue), Delete (red)

### User Management (Admin only)
- Table of system users with roles
- Add/edit user capability

### Backup
- Manual backup trigger button
- List of recent backups with timestamps

## 4. Technical Approach
- All pages use **mock/static data** (no backend needed initially)
- React Router for multi-page navigation
- Recharts for dashboard charts
- Shadcn UI components (Table, Card, Button, Input, Select, Tabs) restyled to match the institutional theme
- Fully responsive for desktop use (optimized for 1280px+ screens)

