# 🚀 Frontend-Backend Integration Guide

## ✅ What Has Been Done

### 1. **Created API Service Layer** (`src/services/api.ts`)
- Axios client configured to communicate with backend
- Request/response interceptors for logging and error handling
- Type-safe API functions: `askAI()` and `checkHealth()`
- Proper error handling with user-friendly messages

### 2. **Updated Frontend Configuration**
- **Vite Config** (`vite.config.ts`): Added proxy for `/api` and `/health` endpoints
- **Environment File** (`.env`): Set `VITE_API_URL=http://localhost:3001`
- **Package Dependencies**: Ready to use with axios

### 3. **Integrated MainApp Component** 
- Replaced mock data with real API calls
- Added loading states and error handling
- Automatic job suggestion parsing from AI responses
- Proper error messages with troubleshooting tips
- UI feedback for API calls (loading spinner, status indicator)

---

## 🔧 Installation & Setup

### Step 1: Install Dependencies

```bash
cd "c:\Users\jpnit\Downloads\Follow File Instructions"
npm install
```

### Step 2: Start the Backend

Open a terminal and navigate to the backend folder:

```bash
cd "d:\Nithesh\Hacksprint\trustai\backend"
npm install
npm run dev
```

You should see:
```
✅ TrustAI Backend running on port 3001
```

### Step 3: Start the Frontend

Open another terminal:

```bash
cd "c:\Users\jpnit\Downloads\Follow File Instructions"
npm run dev
```

Visit: `http://localhost:5173` (or the URL shown in terminal)

---

## 🔌 API Integration Details

### Backend Endpoints Available

#### 1. **POST /api/ask**
- **Purpose**: Send a query to the AI (Groq LLM)
- **Request Body**: 
  ```json
  {
    "query": "Your question here"
  }
  ```
- **Response**:
  ```json
  {
    "response": "AI's answer here"
  }
  ```

#### 2. **GET /health**
- **Purpose**: Check backend health
- **Response**:
  ```json
  {
    "status": "ok",
    "timestamp": "2024-03-24T..."
  }
  ```

### Frontend Flow

1. **Skills Input** → AI analyzes skills and suggests job
2. **Job Display** → Shows suggested role, company, salary, location
3. **Follow-up Questions** → Asks about availability and salary expectations
4. **Final Recommendation** → AI provides yes/no recommendation with explanation
5. **Blockchain Proof** → Generates transaction hash (simulated)

---

## ✨ Features Implemented

✅ Real-time AI responses from Groq API  
✅ Job matching based on user skills  
✅ Loading states and spinners  
✅ Comprehensive error handling  
✅ Troubleshooting guide in errors  
✅ Type-safe API communication  
✅ CORS-enabled backend (ready for deployment)  
✅ Beautiful loading UI with status indicator  

---

## 🐛 Troubleshooting

### Issue: "Backend is not available"
**Solution**:
1. Ensure backend terminal is running: `npm run dev`
2. Check it's on port 3001
3. Verify GROQ_API_KEY in `.env` file

### Issue: API returns empty or error response
**Solution**:
1. Check GROQ_API_KEY is valid (in `d:\Nithesh\Hacksprint\trustai\backend\.env`)
2. Test health endpoint: `http://localhost:3001/health`
3. Check browser console (F12) for detailed error messages

### Issue: CORS errors
**Solution**:
Backend already has CORS enabled for all origins. If still getting CORS errors:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Restart frontend dev server
3. Check Network tab in DevTools (F12) to see actual error

---

## 📦 Project Structure

```
Follow File Instructions (Frontend)
├── src/
│   ├── services/
│   │   └── api.ts              ← API communication service
│   ├── app/
│   │   ├── App.tsx             ← Main app component
│   │   ├── routes.ts           ← Route configuration
│   │   └── components/
│   │       ├── main-app.tsx    ← Updated with API calls
│   │       ├── landing-page.tsx
│   │       └── ...
│   └── ...
├── .env                        ← API URL configuration
├── vite.config.ts              ← Proxy configuration
└── package.json

trustai/backend (Backend)
├── server.js                   ← Express server
├── package.json
├── .env                        ← GROQ_API_KEY, PORT
└── ...
```

---

## 🔄 How Data Flows

```
User Input (Skills)
    ↓
MainApp Component (handleSubmitSkills)
    ↓
askAI() function in api.ts
    ↓
HTTP POST to http://localhost:3001/api/ask
    ↓
Backend (Express) routes to Groq API
    ↓
Groq LLM processes query
    ↓
Response returned to frontend
    ↓
parseJobSuggestion() extracts job details
    ↓
UI updates with job suggestions
```

---

## 🚀 Next Steps

1. **Test the Integration**
   - Start both servers
   - Try entering skills in the app
   - Check browser console (F12) for API requests
   - Verify responses come from backend

2. **Customize Prompts** (Optional)
   - Edit prompts in `main-app.tsx` (handleSubmitSkills, handleSubmitFollowup)
   - Improve AI response parsing if needed
   - Adjust timeout values if responses are slow

3. **Deployment** (Future)
   - Build frontend: `npm run build`
   - Deploy backend to cloud
   - Update VITE_API_URL to production URL
   - Set up proper API rate limiting

---

## 📝 Notes

- Backend uses **Groq API** (free tier available at api.groq.com)
- Responses are limited to 300 tokens per request
- CORS is enabled - safe for cross-origin requests
- All API errors are caught and displayed to user
- LocalStorage/session storage can be added for conversation history

---

## 🎯 Success Criteria

✅ Frontend loads without errors  
✅ Backend running on port 3001  
✅ API requests visible in Network tab (DevTools)  
✅ AI responses displayed in UI  
✅ Error messages appear if backend is down  
✅ Job suggestions update based on user input  

---

**Happy Coding! 🎉**
