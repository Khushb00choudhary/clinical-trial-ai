# Clinical Trial AI Generator

An AI-driven predictive text generator for clinical trial reports, built with FastAPI (Python) and Next.js (React).

## 🚀 Features

- **AI-Powered Text Generation**: Uses Hugging Face transformers for intelligent report generation
- **Template-Based Fallback**: Reliable generation even when AI models are unavailable
- **Modern Web Interface**: Beautiful, responsive UI built with Next.js and Tailwind CSS
- **Real-time Generation**: Instant report generation with loading states and error handling
- **Export Options**: Copy to clipboard or download generated reports
- **Flexible Input**: Support for various clinical trial data fields

## 🏗️ Project Structure

```
clinical-trial-ai/
├── backend/                 # FastAPI Python backend
│   ├── main.py             # Main API server
│   └── requirements.txt    # Python dependencies
├── frontend/               # Next.js React frontend
│   ├── pages/              # Next.js pages
│   ├── styles/             # CSS and Tailwind styles
│   ├── package.json        # Node.js dependencies
│   ├── tailwind.config.js  # Tailwind CSS configuration
│   ├── next.config.js      # Next.js configuration
│   └── tsconfig.json       # TypeScript configuration
└── README.md               # This file
```

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **Transformers**: Hugging Face library for NLP models
- **PyTorch**: Deep learning framework
- **Pydantic**: Data validation using Python type annotations
- **Uvicorn**: ASGI server for running FastAPI

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls

## 📋 Prerequisites

- Python 3.8+
- Node.js 18+
- npm or yarn

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd clinical-trial-ai
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
```

The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp env.example .env.local

# Edit .env.local and set your backend URL
# NEXT_PUBLIC_API_URL=http://localhost:8000

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🌐 API Endpoints

### Base URL: `http://localhost:8000`

- `GET /` - API information
- `GET /health` - Health check
- `POST /generate` - AI-powered report generation
- `POST /generate-simple` - Template-based report generation

### Request Format

```json
{
  "title": "Clinical Trial Title",
  "objectives": "Study objectives description",
  "methodology": "Study design and procedures",
  "results": "Preliminary or final results",
  "conclusion": "Study conclusions"
}
```

### Response Format

```json
{
  "generated_text": "AI-generated clinical trial report...",
  "context_used": "Context information used for generation"
}
```

## 🚀 Deployment

### Frontend Deployment (Vercel)

1. **Push to GitHub**: Ensure your code is in a GitHub repository

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set environment variables:
     - `NEXT_PUBLIC_API_URL`: Your backend API URL

3. **Deploy**: Vercel will automatically build and deploy your frontend

### Backend Deployment (Render)

1. **Create Render Account**: Sign up at [render.com](https://render.com)

2. **New Web Service**:
   - Connect your GitHub repository
   - Set build command: `pip install -r requirements.txt`
   - Set start command: `python main.py`
   - Set environment variables if needed

3. **Deploy**: Render will build and deploy your backend

### Alternative Backend Hosting

- **Heroku**: Use Procfile and requirements.txt
- **Railway**: Simple Python deployment
- **DigitalOcean App Platform**: Managed container deployment

## 🔧 Configuration

### Environment Variables

#### Backend
- No specific environment variables required for basic operation

#### Frontend
- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:8000)

### Model Configuration

The backend uses Microsoft's DialoGPT-medium model by default. You can modify `main.py` to use different models:

```python
# Change model here
model_name = "microsoft/DialoGPT-medium"
```

## 🧪 Testing

### Backend Testing

```bash
cd backend
python -m pytest  # If you add tests
```

### Frontend Testing

```bash
cd frontend
npm run build     # Test build
npm run lint      # Run linter
```

## 📱 Usage

1. **Open the Application**: Navigate to your frontend URL
2. **Fill Trial Information**: Enter required fields (title, objectives)
3. **Choose Generation Method**: Toggle between AI and simple generation
4. **Generate Report**: Click "Generate AI Report"
5. **Export Results**: Copy or download the generated report

## 🔒 Security Considerations

- **CORS**: Currently set to allow all origins for development
- **Input Validation**: All inputs are validated using Pydantic
- **Error Handling**: Comprehensive error handling and logging
- **Rate Limiting**: Consider adding rate limiting for production

## 🚧 Development

### Adding New Features

1. **Backend**: Add new endpoints in `main.py`
2. **Frontend**: Create new components in `frontend/components/`
3. **Styling**: Use Tailwind CSS classes or extend `globals.css`

### Code Style

- **Python**: Follow PEP 8 guidelines
- **TypeScript**: Use strict mode and proper typing
- **React**: Use functional components with hooks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Model Loading Errors**: Check internet connection and model availability
2. **CORS Issues**: Verify backend CORS settings match frontend URL
3. **Port Conflicts**: Ensure ports 8000 (backend) and 3000 (frontend) are available

### Getting Help

- Check the logs in your terminal
- Verify environment variables are set correctly
- Ensure all dependencies are installed

## 🔮 Future Enhancements

- [ ] User authentication and report history
- [ ] Multiple AI model support
- [ ] Report templates and customization
- [ ] Export to PDF/Word formats
- [ ] Real-time collaboration features
- [ ] Advanced NLP capabilities

---

**Built with ❤️ using FastAPI, Next.js, and AI**
