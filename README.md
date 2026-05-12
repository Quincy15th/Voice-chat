# Voice Assistant - Trợ lý Ảo Giọng nói

Một dự án trợ lý ảo giọng nói hoàn chỉnh với khả năng xử lý ngôn ngữ tự nhiên, chuyển đổi giọng nói và giao diện web hiện đại.

## 🏗️ Kiến trúc Tổng quan

Dự án được xây dựng theo kiến trúc microservices với 3 thành phần chính:

```
voice-assistant/
├── ai-services/          # Microservice AI (Python/Flask)
├── backend/              # API Backend (Node.js/Express)
├── frontend/             # Giao diện Web (React/Vite)
<<<<<<< HEAD
└── mobile/               # Ứng dụng Mobile (React Native/Expo)
=======
└── mobile/               # Mobile App (React Native/Expo)
>>>>>>> 6f7925b (hoan thien tinh nang)
```

## 🚀 Tính năng Chính

### 🤖 AI Services (Port 5000)
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Chuyển đổi Giọng nói thành Văn bản (STT)**: Sử dụng mô hình Whisper
- **Chuyển đổi Văn bản thành Giọng nói (TTS)**: Sử dụng Google Text-to-Speech
- **Phân loại Ý định**: Phân loại ý định người dùng với Machine Learning
- **Truy xuất FAQ**: Tìm kiếm ngữ nghĩa cho câu hỏi thường gặp

### 🔧 Backend API (Port 3000)
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Xác thực người dùng**: JWT-based authentication
- **Trò chuyện giọng nói**: Xử lý audio real-time
- **Trò chuyện văn bản**: Chat-based communication
- **LLM Integration**: Kết nối với Language Model (Gemma-3-4B) cho AI responses
<<<<<<< HEAD
- **Nhắc nhở thông minh**: Smart reminders với background workers
=======
- **Nhắc nhở thông minh**: Smart reminders với BullMQ + Redis workers
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Lịch sử trò chuyện**: Lưu trữ và truy xuất cuộc hội thoại
- **Real-time communication**: Socket.IO cho cập nhật real-time
- **Weather Integration**: Lấy thông tin thời tiết thực tế

### 🎨 Frontend (Port 5173)
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Giao diện hiện đại**: React + Vite + TailwindCSS
- **Responsive design**: Tương thích trên mọi thiết bị
- **Real-time updates**: Kết nối Socket.IO client
- **Voice recording**: Ghi âm và xử lý audio
- **User authentication**: Đăng nhập/đăng ký người dùng

<<<<<<< HEAD
### 📱 Mobile App (Expo)

- **Đa nền tảng**: Hỗ trợ cả iOS và Android (React Native)
- **Voice Interface**: Ghi âm và tương tác giọng nói trực tiếp
- **Real-time communication**: Tương tác thời gian thực qua Socket.IO

- **Modern UI**: Giao diện mượt mà với React Native Reanimated
=======
### 📱 Mobile App (React Native/Expo)
- **Cross-platform**: iOS, Android, Web
- **Voice Chat**: Ghi âm và xử lý giọng nói
- **Real-time Communication**: Socket.IO integration
- **Navigation**: React Navigation
- **Audio Processing**: Expo Audio & AV
- **Offline Support**: Local storage cho conversations
>>>>>>> 6f7925b (hoan thien tinh nang)

## 🛠️ Công nghệ Sử dụng

### AI Services
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Backend**: Flask
- **STT**: Faster-Whisper (model medium)
- **TTS**: Google Text-to-Speech (gTTS)
- **ML**: scikit-learn, Sentence Transformers
- **Ngôn ngữ**: Python

### Backend
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL + Sequelize ORM
- **Real-time**: Socket.IO
- **Authentication**: JWT
- **Security**: Helmet, CORS, bcrypt
- **LLM**: Gemma-3-4B integration
- **Weather API**: OpenWeatherMap integration
<<<<<<< HEAD

### Frontend

=======
- **BullMQ**: Queue system cho background jobs (reminders)
- **Redis**: Message broker và caching cho BullMQ

### Frontend
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **Icons**: React Icons

### Mobile
<<<<<<< HEAD

- **Framework**: React Native (Expo SDK 54)
- **Navigation**: React Navigation
- **Animations**: Reanimated
- **Audio**: Expo Audio & AV
- **Real-time**: Socket.IO Client
- **Language**: ReactJs
=======
- **Framework**: React Native 0.81
- **Platform**: Expo SDK 54
- **Navigation**: React Navigation v7
- **Audio**: Expo Audio & AV
- **Storage**: AsyncStorage
- **Real-time**: Socket.IO Client
- **HTTP Client**: Axios
>>>>>>> 6f7925b (hoan thien tinh nang)

## 📦 Cài đặt và Cấu hình

### Yêu cầu hệ thống
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- Node.js 18+
- Python 3.8+
- PostgreSQL 12+
- Git

### 1. Clone Repository
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
git clone <repository-url>
cd voice-assistant
```

### 2. Cài đặt AI Services
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
cd ai-services
pip install flask faster-whisper gtts sentence-transformers scikit-learn pandas numpy joblib

# Huấn luyện mô hình
python ml/train_intent.py
python ml/build_faq_embeddings.py
```

### 3. Cài đặt Backend
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
cd ../backend
npm install

# Tạo file .env
cp .env.example .env
# Chỉnh sửa các biến môi trường trong .env
```

### 4. Cài đặt Frontend
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
cd ../frontend
npm install
```

<<<<<<< HEAD
### 5. Cài đặt Mobile

=======
### 5. Cài đặt Mobile App
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
cd ../mobile
npm install
```

<<<<<<< HEAD
### 6. Cấu hình Database

=======
### 5. Cấu hình Database
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Tạo database PostgreSQL
createdb voice_assistant

# Backend sẽ tự động tạo bảng khi chạy ở development mode
```

<<<<<<< HEAD
## 🚀 Chạy ứng dụng

### Method 1: Chạy từng service riêng biệt

=======
## 🐳 Docker Deployment

### 🔧 Bước 1: Cấu hình Môi trường

Tạo file môi trường từ file mẫu:
```bash
# Copy file môi trường
cp .env.example .env

# Chỉnh sửa các biến nhạy cảm
nano .env  # hoặc dùng editor khác
```

**Các biến cần thay đổi:**
```env
# Database Configuration
DB_PASSWORD=your_secure_password_here      # → Đặt password thật

# JWT Configuration  
JWT_SECRET=your_jwt_secret_key_here         # → Đặt secret thật

# Weather API Configuration
WEATHER_API_KEY=your_weather_api_key_here   # → Đặt API key thật

# Ports (nếu cần thay đổi)
FRONTEND_PORT=5173
BACKEND_PORT=3000
AI_SERVICES_PORT=5000
OLLAMA_PORT=11434
DB_PORT=5432
REDIS_PORT=6379
```

### 🚀 Bước 2: Khởi động System

**Option 1: Complete System (Khuyến nghị)**
```bash
# Build và start tất cả services
docker-compose up -d --build

# Xem logs
docker-compose logs -f

# Kiểm tra status
docker-compose ps
```

**Option 2: Start từng service riêng**
```bash
# Chỉ frontend
docker-compose up -d frontend

# Chỉ backend + database + redis
docker-compose up -d backend postgres redis

# Chỉ AI services
docker-compose up -d ai-services

# Chỉ Ollama
docker-compose up -d ollama ollama-init
```

### 🔍 Bước 3: Kiểm tra và Troubleshoot

**Kiểm tra health status:**
```bash
# Xem tất cả containers
docker-compose ps

# Kiểm tra logs của specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ai-services
docker-compose logs -f ollama
```

**Các lệnh hữu ích:**
```bash
# Restart specific service
docker-compose restart backend

# Stop tất cả
docker-compose down

# Xóa volumes (cẩn thận!)
docker-compose down -v

# Rebuild specific service
docker-compose up -d --build backend
```

### 📱 Bước 4: Truy cập Applications

Sau khi khởi động thành công:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **AI Services**: http://localhost:5000
- **Ollama LLM**: http://localhost:11434
- **API Documentation**: http://localhost:3000/api-docs

### 🛠️ Bước 5: Development Workflow

**Để chạy local development:**
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Terminal 1: AI Services
cd ai-services
python app.py

# Terminal 2: Backend
cd backend
npm run dev

# Terminal 3: Frontend
cd frontend
npm run dev

<<<<<<< HEAD
# Terminal 4: Mobile
cd mobile
npx expo start
```

### Method 2: Chạy đồng thời (sử dụng concurrent hoặc npm-run-all)

```bash
# Cài đặt concurrently
npm install -g concurrently

# Chạy tất cả services
concurrently "cd ai-services && python app.py" "cd backend && npm run dev" "cd frontend && npm run dev"
=======
# Terminal 4: Ollama (nếu cần)
ollama serve
ollama pull gemma3:4b
>>>>>>> 6f7925b (hoan thien tinh nang)
```

## 🌐 Truy cập ứng dụng

<<<<<<< HEAD
=======
Sau khi deploy thành công với Docker:

### Production URLs
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **AI Services**: http://localhost:5000
- **Ollama LLM**: http://localhost:11434
- **API Documentation**: http://localhost:3000/api-docs

### Local Development URLs
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **AI Services**: http://localhost:5000
- **API Documentation**: http://localhost:3000/api-docs

## 📡 API Endpoints

### AI Services
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- `POST /stt/transcribe` - Chuyển đổi giọng nói thành văn bản
- `POST /tts/speak` - Chuyển đổi văn bản thành giọng nói
- `POST /intent/predict` - Phân loại ý định người dùng
- `POST /faq` - Truy xuất câu trả lời FAQ

### Backend
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- `POST /api/auth/register` - Đăng ký tài khoản
- `POST /api/auth/login` - Đăng nhập
- `POST /api/assistant/voice-chat` - Trò chuyện giọng nói
- `POST /api/assistant/chat` - Trò chuyện văn bản với LLM
- `GET /api/weather` - Lấy thông tin thời tiết
- `GET /api/history` - Lấy lịch sử trò chuyện

## 🔐 Authentication

Sử dụng JWT tokens cho xác thực:
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Header cho API requests
Authorization: Bearer <your-jwt-token>
```

## 🗄️ Cấu trúc Database

### Models chính
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
- **Users**: Thông tin người dùng
- **Conversations**: Lịch sử trò chuyện
- **Reminders**: Nhắc nhở thông minh

## 🔧 Development

### Scripts hữu ích
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Backend
npm run dev        # Development mode
npm start          # Production mode

# Frontend
npm run dev        # Development server
npm run build      # Build for production
npm run preview    # Preview production build

# AI Services
python app.py      # Start Flask server
<<<<<<< HEAD
```

### Environment Variables

=======

# Mobile App
npm start          # Start Expo development server
npm run android    # Start with Android emulator
npm run ios         # Start with iOS simulator
npm run web         # Start in web browser
npm run lint        # Run ESLint
```

### Environment Variables
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Backend (.env)
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/voice_assistant
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:5173

# LLM Configuration
LLM_URL=http://127.0.0.1:1234/v1/chat/completions
LLM_MODEL=google/gemma-3-4b

# Weather API
WEATHER_API_KEY=your_openweathermap_api_key
WEATHER_CITY=Hanoi

# Frontend (.env)
VITE_API_URL=http://localhost:3000
VITE_AI_SERVICE_URL=http://localhost:5000
```

## 🧪 Testing

### AI Services
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Test STT
curl -X POST -F "audio=@test.wav" http://localhost:5000/stt/transcribe

# Test TTS
curl -X POST -H "Content-Type: application/json" -d '{"text":"Xin chào"}' http://localhost:5000/tts/speak
```

### Backend
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Test health check
curl http://localhost:3000/health

# Test authentication
curl -X POST -H "Content-Type: application/json" -d '{"username":"test","password":"test"}' http://localhost:3000/api/auth/login

# Test LLM chat
curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"message":"Xin chào"}' http://localhost:3000/api/assistant/chat

# Test weather API
curl -X GET -H "Authorization: Bearer <token>" "http://localhost:3000/api/weather?city=Hanoi"
```

## 📊 Monitoring & Logging

- **Backend**: Morgan cho HTTP logging, custom logging cho application events
- **AI Services**: Flask logging với structured output
- **Frontend**: Console logging và error tracking

## 🛡️ Security

- JWT-based authentication
- CORS configuration
- Helmet.js security headers
- Input validation
- Password hashing với bcrypt

<<<<<<< HEAD
## 🚀 Deployment

### Production Environment Variables

=======

## 🚀 Deployment

### Production Environment Variables
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://prod_user:password@db_host:5432/voice_assistant
JWT_SECRET=production-secret-key
CORS_ORIGIN=https://yourdomain.com
```

<<<<<<< HEAD
### Docker (khuyến nghị)

```dockerfile
# Tạo Dockerfile cho từng service
# Sử dụng docker-compose cho orchestration
=======
### Docker Deployment

**Complete System với Docker Compose:**
```bash
# Start tất cả services
docker-compose up -d --build

# Xem status
docker-compose ps

# Scale services (nếu cần)
docker-compose up -d --scale backend=2

# Update services
docker-compose pull && docker-compose up -d
```

**Individual Service Containers:**
```bash
# Frontend only
docker-compose up -d frontend

# Backend only
docker-compose up -d backend postgres redis

# AI Services only
docker-compose up -d ai-services

# Ollama only
docker-compose up -d ollama ollama-init
>>>>>>> 6f7925b (hoan thien tinh nang)
```

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Create Pull Request

## 📝 Todo List

<<<<<<< HEAD
- [x] Mobile app development
- [ ] Docker containerization
=======
- [x] Docker containerization
- [x] Mobile app development (React Native/Expo)
- [ ] Automated testing setup
- [ ] CI/CD pipeline
- [ ] Rate limiting implementation
- [ ] Advanced error handling
- [ ] Performance monitoring
- [ ] Internationalization (i18n)
- [ ] Mobile app deployment
>>>>>>> 6f7925b (hoan thien tinh nang)

## 📄 License

Dự án được cấp phép theo MIT License.

<<<<<<< HEAD
=======

>>>>>>> 6f7925b (hoan thien tinh nang)
## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**: Đảm bảo các ports 3000, 5000, 5173 đang available
2. **Database connection**: Kiểm tra PostgreSQL đang chạy và connection string đúng
3. **CORS errors**: Xác nhận CORS_ORIGIN trong .env khớp với frontend URL
4. **AI models**: Đảm bảo đã huấn luyện models trước khi chạy AI services

### Debug Mode
<<<<<<< HEAD

=======
>>>>>>> 6f7925b (hoan thien tinh nang)
```bash
# Backend debug
DEBUG=* npm run dev

# AI Services debug
FLASK_ENV=development python app.py
```

## 📚 Additional Resources

- [Flask Documentation](https://flask.palletsprojects.com/)
- [Express.js Guide](https://expressjs.com/en/guide/)
- [React Documentation](https://react.dev/)
- [Socket.IO Documentation](https://socket.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
