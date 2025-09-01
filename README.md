A React-based skill management application built with Vite, featuring employee skill tracking, approval workflows, and reporting capabilities.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.2
- **Routing**: React Router DOM 7.8.2
- **UI Components**: Material-UI (@mui/icons-material)
- **Icons**: Lucide React
- **Styling**: Emotion (CSS-in-JS)

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🔧 Installation

1. Clone the repository:
   ```bash
   git clone [your-repository-url]
   cd skillmanagement
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint for code quality |
| `npm run preview` | Preview production build locally |

## 🚀 Features

- **Employee Submission**: Submit and manage employee skill assessments
- **Approval Workflow**: Review and approve skill submissions  
- **Reporting**: Generate comprehensive skill reports
- **Skill Selector**: Interactive skill selection interface
- **Responsive Design**: Modern UI with Material-UI components

## 📁 Project Structure

```
skillmanagement/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Approve.jsx
│   │   ├── Report.jsx
│   │   ├── SkillSelector.jsx
│   │   └── Employeesubmission.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🧭 Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Employeesubmission | Home page with employee submission form |
| `/employeesubmission` | Employeesubmission | Employee submission interface |
| `/approve` | Approve | Approval dashboard for reviewing submissions |
| `/report` | Report | Reports and analytics dashboard |
| `/skillselector` | SkillSelector | Interactive skill selection tool |

## 🎨 Components

### Header
- Dynamic header displaying current page title
- Automatically updates based on active route

### Navbar  
- Main navigation component
- Provides access to all application sections

## ⚙️ Configuration

### Vite Configuration (`vite.config.js`)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### ESLint Configuration (`eslint.config.js`)
- Modern ESLint setup with React support
- React Hooks plugin for best practices
- React Refresh plugin for fast reload
- Custom rules for code quality

## 📦 Dependencies

### Core Dependencies
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.8.2",
  "@mui/icons-material": "^7.3.1",
  "lucide-react": "^0.540.0",
  "@emotion/react": "^11.14.0",
  "@emotion/styled": "^11.14.1"
}
```

### Development Dependencies
- Vite for build tooling and dev server
- ESLint for code linting and quality
- Various optimization plugins

## 🚀 Production Deployment

1. Create production build:
   ```bash
   npm run build
   ```

2. The build artifacts will be in the `dist/` directory

3. Preview the production build locally:
   ```bash
   npm run preview
   ```

## 🧪 Development Features

- ⚡ **Vite**: Lightning fast hot module replacement
- 🔥 **Fast Refresh**: Instant feedback during development  
- 🎯 **ESLint**: Automatic code quality checks
- 🚀 **Modern JavaScript**: ES2020+ syntax support
- 📱 **Responsive Design**: Works on all device sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process on port 5173
npx kill-port 5173
# Or start on different port
npm start -- --port 3000
```

**Dependencies issues:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build issues:**
```bash
# Clean build
rm -rf dist
npm run build
```

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)  
- [Material-UI Documentation](https://mui.com/)
- [React Router Documentation](https://reactrouter.com/)

---

**Version**: 0.0.0  
**License**: Private  
**Build Tool**: Vite 7.1.2  
**Framework**: React 19.1.1