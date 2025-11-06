# 📊 Analytics Dashboard

A modern, production-ready analytics dashboard built with React, TypeScript, and Tailwind CSS. This project demonstrates advanced front-end development skills including data visualization, state management, and responsive design.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.16-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite)

## ✨ Features

### 📈 Interactive Data Visualization
- **Line Charts** - Time-series data visualization with smooth animations
- **Bar Charts** - Categorical data representation with hover effects
- **Pie Charts** - Proportional data breakdown with custom color schemes
- **Dynamic Tooltips** - Dark-mode aware tooltips with detailed information

### 📊 Advanced Data Table
- **Real-time Search** - Instant filtering across all columns
- **Multi-column Sorting** - Click headers to sort ascending/descending
- **Date Range Filtering** - Custom date picker for time-based filtering
- **Data Export** - Export filtered data to CSV or JSON formats
- **Responsive Design** - Mobile-friendly table with horizontal scroll

### 🎨 User Experience
- **Dark Mode Toggle** - Seamless light/dark theme switching
- **Persistent Preferences** - Theme preference saved to localStorage
- **Smooth Animations** - Hover effects and transitions throughout
- **Loading States** - Skeleton screens for better perceived performance
- **Responsive Layout** - Optimized for all screen sizes

### 🔧 Technical Excellence
- **TypeScript** - Full type safety with comprehensive interfaces
- **Custom Hooks** - Reusable `useTheme`, `useFilters`, and `useDarkMode` hooks
- **Component Architecture** - Modular, maintainable component structure
- **Performance Optimized** - Memoization and efficient re-renders
- **Accessibility** - ARIA labels and keyboard navigation support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd analytics-dashboard

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 🛠️ Tech Stack

- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **Vite** - Next-generation build tool
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
src/
├── components/
│   ├── charts/          # Chart components (Line, Bar, Pie)
│   ├── layout/          # Layout components (Header, DashboardLayout)
│   ├── metrics/         # Metric card components
│   ├── table/           # Data table component
│   └── ui/              # Reusable UI components
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── data/                # Mock data and API layer
└── utils/               # Utility functions
```

## 🎯 Key Features Explained

### Real-time Data Filtering
The data table includes advanced filtering capabilities:
- **Search**: Global search across all table columns
- **Date Range**: Filter data by custom date ranges
- **Sorting**: Multi-column sorting with visual indicators
- **Export**: Export filtered results to CSV or JSON

### Theme Management
Built-in dark mode with:
- Automatic system preference detection
- Persistent user preference storage
- Smooth theme transitions
- Dark mode aware chart tooltips

### Component Architecture
- **Modular Design**: Each component is self-contained and reusable
- **Type Safety**: Full TypeScript coverage with strict mode
- **Custom Hooks**: Reusable logic separated from UI components
- **Performance**: Optimized re-renders with React best practices

## 📸 Screenshots

### Light Mode
![Light Mode Dashboard](screenshots/light-mode.png)

### Dark Mode
![Dark Mode Dashboard](screenshots/dark-mode.png)

## 🔍 Technical Highlights

### State Management
- Custom hooks for theme and filter management
- Efficient state updates with React hooks
- Local storage persistence for user preferences

### Performance Optimizations
- Memoized calculations for filtered data
- Efficient re-renders with proper dependency arrays
- Lazy loading ready for large datasets

### Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance

## 🤝 Contributing

This is a portfolio project, but contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- Portfolio: [yourportfolio.com](https://yourportfolio.com)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- [Recharts](https://recharts.org/) for the excellent charting library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icon set

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
