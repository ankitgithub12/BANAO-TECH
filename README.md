# Banao Tech - Digital Heroes Platform

A modern, high-performance web platform built with React, Vite, and Tailwind CSS. This project serves as a sophisticated landing page and dashboard application featuring a sleek dark-themed design and robust user management.

## 🚀 Setup Instructions

Follow these steps to get the project running locally:

1. **Clone the repository** (if applicable)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## ✅ Features Checklist

- [x] **Premium Landing Page**: High-converting hero section with dynamic background effects.
- [x] **Responsive Pricing Tiers**: Interactive pricing cards for various service levels.
- [x] **User Authentication**: Secure Login and Signup flows with session management.
- [x] **Admin Dashboard**: Comprehensive dashboard for monitoring platform stats.
- [x] **User Management**: Specialized `Users` page with advanced filtering and data tables.
- [x] **Dark/Light Mode**: Full support for theme switching (defaulting to a premium dark aesthetic).
- [x] **Device Mockups**: Integrated visual demonstrations of the platform across devices.
- [x] **Protected Routing**: Role-based access control and private route protection.
- [x] **Modern UI/UX**: Smooth transitions, glassmorphism, and micro-animations using Tailwind CSS 4.

## 📸 Screenshots

| Landing Page | Admin Dashboard |
| :---: | :---: |
| ![Landing Page Preview](https://via.placeholder.com/400x250?text=Landing+Page) | ![Dashboard Preview](https://via.placeholder.com/400x250?text=Admin+Dashboard) |

| User Management | Settings Page |
| :---: | :---: |
| ![User List](https://via.placeholder.com/400x250?text=User+Management) | ![Settings](https://via.placeholder.com/400x250?text=User+Settings) |

## 🛠 Decisions & Tradeoffs

### 1. Vite over Create React App (CRA)
- **Decision**: Used Vite for build tooling.
- **Tradeoff**: Offers near-instant Hot Module Replacement (HMR) and significantly faster build times, though it requires slightly different configuration for environment variables and asset imports.

### 2. Tailwind CSS 4
- **Decision**: Adopted the latest Tailwind CSS version.
- **Tradeoff**: Provides advanced performance optimizations and a modernized engine, but required careful handling of specific CSS build rules (as seen in the project history).

### 3. React Context API for Authentication
- **Decision**: Used Context API instead of Redux or Recoil.
- **Tradeoff**: Simplifies state management for authentication without adding external dependency overhead, though it may require optimization for extremely large global state trees.

### 4. SPA Architecture with React Router 7
- **Decision**: Implemented a Single Page Application (SPA) structure.
- **Tradeoff**: Delivers a seamless user experience with smooth transitions, with the tradeoff of needing careful SEO management for individual pages.

---
*Built with ❤️ by Ankit Kumar*
