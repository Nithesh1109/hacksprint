## ⚡ Quick Start Guide - 5 Minutes to Running Integration

### Prerequisites
- Node.js installed on your system
- Both projects ready (Figma frontend + TrustAI backend)

---

## 🚀 Step-by-Step Setup

### **Terminal 1: Install & Start Backend**

```bash
# Navigate to backend
cd d:\Nithesh\Hacksprint\trustai\backend

# Install dependencies
npm install

# Start backend server
npm run dev
```

**Expected output:**
```
✅ TrustAI Backend running on port 3001
```

---

### **Terminal 2: Install & Start Frontend**

```bash
# Navigate to frontend
cd "c:\Users\jpnit\Downloads\Follow File Instructions"

# Install dependencies (includes axios)
npm install

# Start development server
npm run dev
```

**Expected output:**
```
➜ Local: http://localhost:5173/
```

---

## 🌐 Open in Browser

Visit: **http://localhost:5173**

You should see:
1. ✅ Landing page loads without errors
2. ✅ "Try Demo" button works
3. ✅ Can navigate to `/app` page
4. ✅ Status indicator shows "AI Ready" (green dot)

---

## 🧪 Test the Integration

### Test 1: Skills Input
1. Go to `/app`
2. Enter some skills: "React developer with 5 years experience"
3. Click "Find Opportunities"
4. **Expected**: AI suggests a job role
5. **Check browser console (F12)** → Network tab to see API request

### Test 2: Follow-up Questions
1. Continue from the suggested job
2. Enter availability: "2 weeks"
3. Enter salary: "$100,000-$120,000"
4. Click "Get Final Recommendation"
5. **Expected**: AI provides recommendation with explanation

### Test 3: Error Handling
1. Stop the backend server (Ctrl+C)
2. Try to submit a query again
3. **Expected**: Error message appears with troubleshooting tips
4. Restart backend - error should clear

---

## 📊 Monitoring Requests

### In Browser DevTools (F12):

**Network Tab:**
- Look for requests to `localhost:3001/api/ask`
- Status should be `200`
- Response shows AI answer

**Console Tab:**
- See "API Request:" logs
- See "API Response:" logs
- Any errors will be red

**Example console output:**
```
API Request: POST http://localhost:3001/api/ask
API Response: 200 {"response": "..."}
```

---

## 🔧 Environment Configuration

Files already set up for you:

1. **`.env`** - API URL configured
2. **`vite.config.ts`** - Proxy configured for /api endpoints
3. **`src/services/api.ts`** - API client ready to use
4. **`src/app/components/main-app.tsx`** - Connected to API

No additional configuration needed! ✅

---

## ⚠️ Common Issues & Quick Fixes

| Issue | Fix |
|-------|-----|
| **Port 3001 already in use** | Change PORT in backend `.env` |
| **Blank screen on localhost:5173** | Check terminal for build errors, restart `npm run dev` |
| **"Backend not available" error** | Ensure backend is running with `npm run dev` |
| **API requests failing** | Check GROQ_API_KEY in backend `.env` |
| **CORS error** | Restart frontend, clear browser cache |

---

## 📚 File Changes Made

```
✅ Created: src/services/api.ts (API communication layer)
✅ Created: .env (API URL configuration)
✅ Created: INTEGRATION_GUIDE.md (detailed docs)
✅ Updated: vite.config.ts (added proxy)
✅ Updated: package.json (added axios)
✅ Updated: src/app/components/main-app.tsx (real API calls)
```

---

## 🎯 What's Connected

| Component | Status |
|-----------|--------|
| Frontend loads | ✅ Works |
| API service layer | ✅ Ready |
| Backend communication | ✅ Connected |
| Error handling | ✅ Implemented |
| Loading states | ✅ Added |
| AI responses | ✅ Integrated |
| Job parsing | ✅ Configured |

---

## 📞 Need Help?

1. **Check INTEGRATION_GUIDE.md** in frontend folder (detailed explanations)
2. **Check browser console (F12)** for error messages
3. **Check terminal output** for backend errors
4. **Verify both servers are running** before testing

---

**All set! Start your servers and enjoy the integration! 🎉**
