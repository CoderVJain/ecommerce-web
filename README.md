# 🛍️ Modern E-Commerce Application

A fully-featured, full-stack ready E-Commerce platform built with modern web technologies. This project includes a comprehensive customer storefront and a robust administrative dashboard for managing products, orders, and users.

---

## 📸 Screenshots

### Customer Features

#### Home Page
![Home Page](./public/screenshots/ecommerce_home_mockup_1776143517468.png)

#### Product Details Page
![Product Page](./public/screenshots/ecommerce_product_mockup_1776143545856.png)

### Administrative Dashboard

#### Admin Analytics & Management
![Admin Dashboard](./public/screenshots/ecommerce_admin_mockup_1776143560207.png)

---

## ✨ Features

### 🛒 Customer Storefront
- **Rich User Interface**: Sleek, modern homepage featuring responsive carousels and product highlight sections.
- **Advanced Navigation & Routing**: Deep linking to product categories, secure paths, and dynamic breadcrumbs.
- **Product Discovery**: Detailed product pages with image galleries, sizes, color selections, and reviews.
- **Cart & Checkout Flow**: Intuitive shopping cart, multi-step checkout process, order summary, and payment integration.
- **Order Management & Tracking**: Customers can check order statuses, review past purchases, and manage addresses.
- **User Authentication**: Secure Login/Register flows with protected profile and account areas.

### 🛡️ Admin Dashboard (`/admin`)
- **Centralized Dashboard**: Analytics overview including monthly sales, achievements, and revenue charts.
- **Product Flow Management**: Add new products, edit existing inventories, and track active vs. inactive products.
- **Order Processing**: Comprehensive tables to view, process, and update the status of customer orders.
- **Customer Insights**: A dedicated view to manage and review registered users on the store.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [React 19](https://react.dev/) mapped with [Vite](https://vitejs.dev/) for lightning-fast HMR and building.
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) customized with `redux-persist` for scalable and persistent state (Authentication, Cart, Orders).
- **Routing**: `react-router-dom` structured with separate router flows for Customers (`CustomerRouters.jsx`) and Admins (`AdminRouters.jsx`).
- **Styling**: 
  - **Tailwind CSS v4** for powerful utility-first custom layouts.
  - **Material UI (@mui/material)** for enhanced interactive components and dashboard data graphics.
  - **Bootstrap** for rapid grid and structural components layout.
- **Network**: `axios` for seamless backend integration.
- **Carousels**: `react-alice-carousel` for engaging homepage banners and sections.
- **Icons**: `@heroicons/react`, `react-icons`, and `@mui/icons-material`.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository or extract the project directory.**
2. **Navigate into the project directory:**
   ```bash
   cd ecommerce-web
   ```
3. **Install the required dependencies:**
   ```bash
   npm install
   ```

### Running the Development Server

To start the app locally:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view it in the browser. The page will reload if you make edits.

### Building for Production

To build the app for production to the `dist` folder:
```bash
npm run build
```
It correctly bundles React in production mode and optimizes the build for the best performance.

---

## 📂 Project Structure

```text
src/
├── admin/                  # Administrative components and views
├── assets/                 # Global assets and images
├── customer/               # Customer storefront modules
│   ├── Auth/               # Login, Register components
│   ├── components/         # Cart, Checkout, Product, Navigation, Footer
│   └── pages/              # Homepage, specific page containers
├── hooks/                  # Custom React Hooks
├── Routers/                # Route definitions (Admin & Customer separate)
├── State/                  # Redux Slices and global store
├── App.jsx                 # Application entry with Auth/Admin/Customer boundaries
├── index.css               # Global Tailwind directives
└── main.jsx                # DOM Injection
```

## 📜 License

This project is open-sourced and created for demonstration and learning purposes.
