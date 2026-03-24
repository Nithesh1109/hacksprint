# 🎨 Frontend Setup Guide - Frontend Only (Independent from Backend)

## ✅ Frontend Requirements

Before running frontend, verify:
- Node.js installed
- `.env` file with `VITE_API_URL` configured
- Backend is running on port 3001 (start backend FIRST!)

---

## 🚀 Method 1: Automatic Startup (Windows)

1. **IMPORTANT: Start Backend FIRST!**
   - Run: `d:\Nithesh\Hacksprint\trustai\backend\START_BACKEND.bat`
   - Wait for: "✅ TrustAI Backend running on port 3001"

2. **Open File Explorer**
   - Navigate to `c:\Users\jpnit\Downloads\Follow File Instructions\`

3. **Double-click**: `START_FRONTEND.bat`

4. **Expected Output**:
   ```
   ✅ Backend is running!
   VITE v6.3.5 ready in XXX ms
   ➜ Local: http://localhost:5173/
   ```

5. **Browser opens automatically** - or go to http://localhost:5173

---

## 🔧 Method 2: Manual Startup (Terminal)

```bash
# Step 1: Navigate to frontend folder
cd "c:\Users\jpnit\Downloads\Follow File Instructions"

# Step 2: Install dependencies (do this once)
npm install

# Step 3: Start the server
npm run dev
```

**Expected output:**
```
➜ Local: http://localhost:5173/
```

---

## ✅ Frontend Configuration

### `.env` File

The frontend uses this file for configuration:

```
# API Configuration
VITE_API_URL=http://localhost:3001
```

**If changed, restart frontend with:** `npm run dev`

---

## 🧪 Testing Frontend

### Test 1: Frontend Loads

1. Visit: http://localhost:5173
2. Should see: "HireChain AI" landing page
3. Should NOT see errors (check console with F12)

### Test 2: Navigation Works

1. Click "Try Demo" button
2. Should navigate to `/app` page
3. Should see: "Find Your Perfect Match" heading

### Test 3: Backend Connection

1. On `/app` page, open DevTools (F12)
2. Go to **Console** tab
3. You should see: `"✅ Backend Connected: Status is ok"`
   (if you see ❌, backend is not running)

### Test 4: Submit a Query

1. Enter skill description
2. Click "Find Opportunities"
3. **Watch Console** for API logs:
   ```
   API Request: POST http://localhost:3001/api/ask
   API Response: 200 {...}
   ```

4. If successful: Job suggestion appears
5. If error: Red error box with troubleshooting

---

## 🐛 Troubleshooting Frontend

### Issue 1: "Backend is not available"

**Error Message in App:**
```
❌ Error
Failed to get AI response
Backend is not available
```

**Reasons:**
1. Backend NOT running
2. Backend on wrong port
3. Firewall blocking connection

**Solution:**
```bash
# Terminal 1: Start Backend
cd d:\Nithesh\Hacksprint\trustai\backend
npm run dev

# Wait for: "✅ TrustAI Backend running on port 3001"

# Terminal 2: Start Frontend
cd "c:\Users\jpnit\Downloads\Follow File Instructions"
npm run dev
```

---

### Issue 2: "Cannot get AI response"

**Check in Console (F12):**

If you see:
```
API Response: 200 {"response": "..."}
```
→ Backend worked, issue is with response parsing

**Solution:**
Try different skill description that's more specific

---

### Issue 3: Blank page or 404

**Error:** Cannot find module or blank white page

**Solution:**
```bash
# In frontend folder
npm install
npm run dev
```

---

### Issue 4: Port 5173 already in use

**Error:**
```
Port 5173 is already in use
```

**Solution - Option A:** Kill process on port 5173

```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force
```

**Solution - Option B:** Use different port

```bash
npm run dev -- --port 5174
```

Then visit: http://localhost:5174

---

### Issue 5: CORS Error

**Error in Console:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Why:** Backend CORS not configured properly

**Solution:**
Backend `.env` should have backend running. Check backend logs.

---

## 📊 Browser DevTools Debugging

### Console Tab (F12 → Console)

Look for these messages:

**✅ Good:**
```
API Request: POST http://localhost:3001/api/ask
API Response: 200 { response: "..." }
```

**❌ Bad:**
```
API Error: 0 net::ERR_CONNECTION_REFUSED
```
→ Backend not running!

---

### Network Tab (F12 → Network)

1. Open Network tab
2. Submit a skill query
3. Look for request to: `localhost:3001/api/ask`

**✅ Status 200** = Working ✅
**❌ Failed** = Backend issue
**❌ Pending** = Backend too slow

---

### Elements Tab (F12 → Elements)

Check if error message is displayed:
- Look for `<div>` with red background
- Read error text
- Click "Troubleshooting" to expand tips

---

## 📁 Frontend File Structure

```
Follow File Instructions (Frontend)
├── src/
│   ├── services/
│   │   └── api.ts              ← API communication
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.ts
│   │   └── components/
│   │       ├── main-app.tsx    ← Main page with API
│   │       └── ...
│   └── ...
├── .env                        ← API URL
├── package.json
├── vite.config.ts
├── START_FRONTEND.bat          ← This
└── FRONTEND_SETUP.md           ← This
```

---

## 🔌 Dependency List

Added for API communication:
- `axios` - HTTP client for API calls

All installed with: `npm install`

---

## ⚡ Tips

1. **Always start backend first** - Frontend needs it running
2. **Keep both terminals open** - Close either, the app stops
3. **Check browser console (F12)** - Errors show there
4. **Refresh page (Ctrl+R)** - If stuck loading
5. **Clear cache** - Ctrl+Shift+Del if styles look wrong

---

## 🎯 Success Indicators

✅ **Frontend loads** without errors at http://localhost:5173  
✅ **Navigation works** - Can go to /app page  
✅ **Console shows** "Backend Connected" status  
✅ **No CORS errors** in console  
✅ **Can submit query** and see loading spinner  
✅ **API request visible** in Network tab (status 200)  
✅ **Response shows** in console as "API Response: 200"  

---

## 🔄 Startup Sequence

```
1️⃣ Start Backend
   └─ Wait for "✅ TrustAI Backend running on 3001"

2️⃣ Start Frontend  
   └─ Wait for "➜ Local: http://localhost:5173"

3️⃣ Open Browser
   └─ http://localhost:5173
   
4️⃣ Test
   └─ Click "Try Demo"
   └─ Enter skills
   └─ Check console for API logs
```

---

**Frontend ready? ✅ Make sure backend is running first, then test!**
