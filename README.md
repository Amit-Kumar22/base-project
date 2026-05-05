# Einova CRM Admin Panel

A **premium, enterprise-grade CRM Admin Panel** built with **Next.js (App Router)** and **Tailwind CSS**. Features a modern, clean design inspired by industry-leading SaaS platforms.

## ✨ Design Highlights

- 🎨 **Premium UI** - Enterprise SaaS aesthetic (Stripe/Linear/Notion style)
- 🎯 **Clean & Professional** - Minimal, sharp, no clutter
- 🔵 **Consistent Design** - Strict color palette and spacing system
- 📱 **Fully Responsive** - Works seamlessly on all devices
- ⚡ **Smooth Interactions** - Subtle transitions and hover effects

## 🚀 Features

- **JWT-based Authentication** - Secure login/logout system
- **Protected Routes** - Auto-redirect for unauthenticated users
- **Dashboard** - User information display
- **File Upload** - Simple file upload interface
- **Report** - Responsive data table view
- **Clean UI** - Minimal, professional design with Tailwind CSS

## 🎨 Design System

### Colors
- **Primary**: `#0f172a` (Dark slate)
- **Secondary**: `#1e293b` (Sidebar/nav)
- **Accent**: `#2563eb` (Blue)
- **Background**: `#f8fafc` (Light gray)

### Typography
- **Font**: Inter (Google Fonts)
- Professional hierarchy with semibold headings
- Clean, readable body text

### Components
- Card-based layouts
- Premium sidebar with icons
- Fixed navbar
- Professional tables
- Modern form inputs

---

## 📦 Installation

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **API Client**: Axios
- **Authentication**: JWT tokens

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **API Client**: Axios
- **Authentication**: JWT tokens
- **Icons**: Heroicons (SVG)
- **Font**: Inter (Google Fonts)

---

## 🔐 API Configuration

- **Base URL**: `https://admin-panel-staging.einova-vc.com`
- **Port**: `3000`

### Authentication Endpoints

#### Login
```
POST /api/v1/auth/login
Body: { "email": "string", "password": "string" }
```

#### Logout
```
POST /api/v1/auth/logout
```

## 📂 Project Structure

```
/app
  /login          # Login page
  /dashboard      # Dashboard page
  /file-upload    # File upload page
  /report         # Report page
  layout.tsx      # Root layout
  globals.css     # Global styles

/components
  Navbar.tsx      # Top navigation bar
  Sidebar.tsx     # Left sidebar menu
  ProtectedRoute.tsx  # Route protection wrapper

/lib
  api.ts          # API client configuration
  auth.ts         # Authentication utilities
```

## 🎨 Design System

### Colors
- **Primary**: Dark Blue/Black (`#1e293b`)
- **Secondary**: Light Gray (`#f1f5f9`)
- **Accent**: Blue (`#3b82f6`)

### UI Principles
- Clean and minimal design
- Compact spacing
- Professional appearance
- Fully responsive

## 🔒 Authentication Flow

1. User enters credentials on login page
2. Solves simple math CAPTCHA
3. On success, receives JWT token
4. Token stored in localStorage
5. Auto-redirect to dashboard
6. Token included in all API requests
7. Auto-logout on 401 errors or manual logout

## 📱 Pages

### Login
- Email and password fields
- Simple math CAPTCHA
- Error handling

### Dashboard
- Welcome message
- Logged-in user information

### File Upload
- File selection
- Upload functionality placeholder

### Report
- Responsive data table
- Full-width layout
- Sample data display

## 🚀 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📝 License

Private - Einova CRM

## 👨‍💻 Development

- All routes except `/login` are protected
- Token validation on each route
- Clean error handling
- TypeScript for type safety
# einova-crm-admin-frontend
# base-project
