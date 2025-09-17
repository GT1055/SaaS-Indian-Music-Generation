# SaaS Indian Music Generation Platform

## Overview
A comprehensive SaaS platform for generating Indian classical and contemporary music using AI-powered composition tools. This platform combines traditional Indian musical elements with modern AI technology to create authentic and innovative musical compositions.

## Project Structure

```
├── frontend/           # React/Vite frontend application
│   ├── src/           # Source code
│   ├── index.html     # Entry point
│   ├── package.json   # Frontend dependencies
│   └── ...           # Config files
├── backend/           # Python FastAPI backend
│   ├── app/          # Application modules
│   ├── routes/       # API routes
│   ├── main.py       # Entry point
│   └── requirements.txt
├── .env              # Environment variables
└── README.md         # This file
```

## Features

### Frontend Features
- Modern React-based user interface
- Real-time music composition interface
- Indian music theory integration
- User authentication and profiles
- Music library management
- Export capabilities

### Backend Features
- FastAPI-based REST API
- AI music generation engine
- Indian raga and tala integration
- User management system
- Music file processing
- Database integration

## Tech Stack

### Frontend
- **Framework**: React with Vite
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Language**: JavaScript/TypeScript

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite/PostgreSQL
- **Authentication**: JWT
- **AI/ML**: TensorFlow/PyTorch for music generation

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```

### Environment Variables
Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL=sqlite:///./music_generation.db

# JWT Secret
SECRET_KEY=your-secret-key-here

# AI Model Settings
MODEL_PATH=./models/indian_music_model

# API Settings
API_HOST=0.0.0.0
API_PORT=8000
```

## Music Generation Features

### Indian Classical Music
- Raga-based composition generation
- Tala (rhythm) pattern integration
- Traditional instrument simulation
- Carnatic and Hindustani styles

### Contemporary Fusion
- Bollywood-style compositions
- Indo-Western fusion
- Modern arrangement capabilities
- Electronic music integration

## API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/profile` - Get user profile

### Music Generation
- `POST /generate/classical` - Generate classical composition
- `POST /generate/fusion` - Generate fusion music
- `GET /compositions` - List user compositions
- `GET /compositions/{id}` - Get specific composition

### Music Library
- `GET /library` - Get user's music library
- `POST /library/upload` - Upload music file
- `DELETE /library/{id}` - Delete composition

## Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Manual Deployment
1. Set up production environment variables
2. Build frontend: `cd frontend && npm run build`
3. Start backend: `cd backend && python main.py`
4. Serve frontend build files with nginx/apache

## Contributing
1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit pull request

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Support
For support and questions, please open an issue on GitHub or contact the development team.

---

**Note**: This platform respects and celebrates Indian musical traditions while leveraging modern AI technology for creative expression.