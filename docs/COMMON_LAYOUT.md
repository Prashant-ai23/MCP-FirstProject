# Common Layout Structure

## Overview
After successful login, the application should display a common layout that includes a header, footer, and a navigation menu drawer. This layout provides consistent navigation and user controls across all modules.

---

## 1. Layout Components

### 1.1 Header
The header should be fixed at the top of the page and contain:
- **Project Name/Logo** (left side)
- **Search Functionality** (center)
- **User Profile Icon** (right side)

#### Header Features:
- Logo/Project Name should be clickable and redirect to Dashboard
- Search bar should allow users to search across the application
- User profile icon should open a menu with options:
  - View Profile
  - Settings
  - Logout

### 1.2 Navigation Menu Drawer
A collapsible sidebar drawer that can be toggled from the header.

#### Menu Items:
1. **Dashboard** - Overview of key metrics and information
2. **User** - User management and listings
3. **Sales Order** - Sales orders catalog and management
4. **Brand** - Brand management and listings

#### Drawer Features:
- Toggle button in the header to open/close
- Collapsible for responsive design
- Active menu item should be highlighted
- Icon + Label for each menu item
- Smooth transitions when opening/closing

### 1.3 Footer
Fixed or sticky footer at the bottom containing:
- Copyright information
- Company/Project information
- Contact links (optional)

---

## 2. Navigation Behavior

### 2.1 Menu Item Routing
Clicking on any menu item should navigate to the corresponding page:

| Menu Item | Route | Page/Catalog |
|-----------|-------|--------------|
| Dashboard | `/dashboard` | Dashboard Overview |
| User | `/user` | User Catalog/List |
| Sales Order | `/sales-order` | Sales Order Catalog/List |
| Brand | `/brand` | Brand Catalog/List |

### 2.2 Active State
- The currently active menu item should be visually distinguished
- Update based on the current route
- Should persist when navigating back

---

## 3. Responsive Design

- **Desktop**: Full drawer visible by default with toggle option
- **Tablet**: Collapsible drawer with toggle button
- **Mobile**: Hidden drawer by default, toggle button in header to open as overlay

---

## 4. Tech Stack

- **Frontend Framework**: React + React Router
- **UI Components**: Material-UI (MUI)
- **Styling**: Emotion/styled-components (via MUI)
- **Navigation**: React Router v7+

---

## 5. Component Structure

```
App (Main Layout Wrapper)
├── Header
│   ├── Logo/Project Name
│   ├── Search Bar
│   ├── Drawer Toggle Button
│   └── User Profile Icon
├── Navigation Drawer
│   ├── Dashboard
│   ├── User
│   ├── Sales Order
│   └── Brand
├── Main Content Area
│   └── Route-based Pages
│       ├── Dashboard Catalog
│       ├── User Catalog
│       ├── Sales Order Catalog
│       └── Brand Catalog
└── Footer
    └── Copyright & Info
```

---

## 6. Implementation Files to Create

1. **src/components/Layout/Header.jsx** - Header component with search and user profile
2. **src/components/Layout/Sidebar.jsx** - Navigation drawer component
3. **src/components/Layout/Footer.jsx** - Footer component
4. **src/components/Layout/MainLayout.jsx** - Main layout wrapper combining all components
5. **src/pages/Dashboard.jsx** - Dashboard catalog page
6. **src/pages/User.jsx** - User catalog page
7. **src/pages/SalesOrder.jsx** - Sales Order catalog page
8. **src/pages/Brand.jsx** - Brand catalog page

---

## 7. Key Features

### 7.1 Search Functionality
- Global search bar in header
- Should search across all modules (optional: filter by module)
- Displays search results in a dropdown
- Can navigate to relevant item by clicking result

### 7.2 User Profile Icon
- Display user's name/avatar if available
- Dropdown menu with options
- Logout functionality that clears auth session

### 7.3 Navigation State Management
- Use React Router's `useLocation()` to detect current page
- Highlight the active menu item based on current route
- Maintain state during navigation

---

## 8. Future Enhancements

- User preferences for layout (dark mode, compact mode)
- Customizable dashboard widgets
- Recent items tracking in drawer
- Breadcrumb navigation
- Search history
- Notifications panel in header

---

## 9. User Flow After Login

1. User successfully logs in → Redirected to `/dashboard`
2. Common layout renders with all components
3. Dashboard catalog page displays in main content area
4. User can:
   - Click menu items to navigate to different catalogs
   - Use search bar to find items
   - Access profile/logout from user icon
   - Toggle drawer on mobile/tablet

---

## Notes

- All menu transitions should be smooth with no page reload
- Maintain scroll position when navigating between pages
- Use lazy loading for catalog pages to improve performance
- Ensure keyboard navigation support for accessibility
