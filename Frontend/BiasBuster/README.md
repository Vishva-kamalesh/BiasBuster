# BiasBuster Frontend

A React-based frontend application for the BiasBuster AI-powered bias detection tool.

## Features

- **Text Analysis**: Direct text input for real-time bias detection
- **File Upload**: Support for PDF, DOC, DOCX, and TXT files
- **Interactive Results**: Highlighted text with bias spans and suggestions
- **Detailed Reports**: Comprehensive analysis with scores and recommendations
- **Responsive Design**: Works on desktop and mobile devices
- **API Documentation**: Built-in API documentation with examples

## Tech Stack

- **React 19** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── BiasAnalyzer.jsx    # Main analysis interface
│   ├── BiasResults.jsx     # Results display component
│   ├── LandingPage.jsx     # Landing page component
│   ├── Navbar.jsx          # Navigation component
│   └── Footer.jsx          # Footer component
├── pages/              # Page components
│   ├── Dashboard.jsx       # Dashboard page
│   ├── APIDocs.jsx         # API documentation page
│   └── NotFound.jsx        # 404 page
├── utils/              # Utility functions
│   └── api.js              # API client functions
├── styles/             # CSS files
│   └── globals.css         # Global styles with Tailwind
├── App.jsx             # Main app component
└── main.jsx            # App entry point
```

## API Integration

The frontend communicates with the BiasBuster backend API:

- **Base URL**: `http://localhost:8000/api`
- **Health Check**: `GET /health`
- **Text Analysis**: `POST /analyze`

### Example API Usage

```javascript
import { api } from './utils/api';

// Analyze text
const result = await api.analyzeText("Your text here", "en");

// Analyze file
const result = await api.analyzeFile(fileObject, "en");
```

## Features Overview

### Bias Detection Categories

- Gender bias
- Age bias
- Ability bias
- Language bias
- Seniority bias
- Cultural bias
- Tone bias

### Analysis Results

- **Overall Score**: 0-100 inclusivity score
- **Category Scores**: Breakdown by bias type
- **Highlighted Text**: Visual indicators of biased terms
- **Suggestions**: Alternative inclusive language
- **Detailed Reports**: Context and recommendations

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.