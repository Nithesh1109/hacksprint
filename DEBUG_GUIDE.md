# 🔍 Complete Debugging Guide - Separate Backend & Frontend

## ⚙️ Problem Summary

The frontend is trying to connect to the backend at `localhost:3001` but getting:
```
Error: Failed to get AI response
```

This means **the backend is not running** or **not accessible**.

---

## 🔧 Solution: Start Backend FIRST, Frontend SECOND

### Step 1: Start Backend (Terminal 1)

Open **Windows PowerShell** or **Command Prompt** and run:

```bash
cd d:\Nithesh\Hacksprint\trustai\backend
npm install
npm run dev
```

**Wait for this message:**
```
✅ TrustAI Backend running on port 3001
```

**✅ Keep this terminal OPEN** - Backend must stay running!

---

### Step 2: Verify Backend is Working

While backend terminal is open, open a **second terminal** and test:

```bash
curl http://localhost:3001/health
```

**Expected response:**
```json
{
  "status": "ok",
  "timestamp": "2024-03-24T..."
}
```

If you see error like `curl: command not found`, use PowerShell instead:

```powershell
Invoke-WebRequest -Uri "http://localhost:3001/health"
```

**Should see:**
```
StatusCode        : 200
StatusDescription : OK
```

---

### Step 3: Start Frontend (Terminal 2)

Open a **different terminal** and run:

```bash
cd "c:\Users\jpnit\Downloads\Follow File Instructions"
npm install
npm run dev
```

**Wait for this message:**
```
➜ Local: http://localhost:5173
```

---

### Step 4: Open in Browser

Visit: **http://localhost:5173**

You should see:
- ✅ Landing page loads
- ✅ Green dot showing "AI Ready"
- ✅ No red error box

---

## 📊 Current Architecture (Separated)

```
┌─────────────────────────────────────────────┐
│  Your Computer                              │
├─────────────────────────────────────────────┤
│                                             │
│  Terminal 1 (Backend)                       │
│  ├─ Port: 3001                              │
│  ├─ Status: Running                         │
│  ├─ Process: node server.js                │
│  └─ API: POST /api/ask, GET /health        │
│                                             │
│  Terminal 2 (Frontend)                      │
│  ├─ Port: 5173                              │
│  ├─ Status: Running                         │
│  ├─ Process: vite dev server                │
│  └─ Browser: http://localhost:5173         │
│                                             │
│  Browser                                    │
│  ├─ URL: http://localhost:5173             │
│  ├─ Connects to: http://localhost:3001     │
│  └─ Shows: UI with AI responses            │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 🎯 Testing Checklist

- [ ] **Backend Terminal**: Shows "✅ TrustAI Backend running on port 3001"
- [ ] **Health Check**: `curl http://localhost:3001/health` returns status 200
- [ ] **Frontend Terminal**: Shows "➜ Local: http://localhost:5173"
- [ ] **Browser**: Opens http://localhost:5173 without errors
- [ ] **UI Status**: Shows green dot with "AI Ready"
- [ ] **No Red Errors**: No red error box on page
- [ ] **Console**: Browser console (F12) shows "✅ Backend Connected"

---

## 🐛 Troubleshooting by Error Type

### Error 1: "Backend is not available"

**What it means:**
```
GET http://localhost:3001/health → Connection Refused
```

**Solution:**
1. Check Terminal 1 is running backend
2. Verify you see "✅ running on port 3001"
3. If not, run:
   ```bash
   cd d:\Nithesh\Hacksprint\trustai\backend
   npm run dev
   ```

---

### Error 2: "Cannot get AI response" (but health check works)

**What it means:**
- Backend is running ✅
- But `/api/ask` endpoint fails ❌
- Likely reason: GROQ_API_KEY invalid

**Solution:**
1. Check backend `.env` file:
   ```bash
   type d:\Nithesh\Hacksprint\trustai\backend\.env
   ```

2. Should show:
   ```
   GROQ_API_KEY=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
   PORT=3001
   ```

3. If GROQ_API_KEY looks wrong:
   - Get new key from: https://console.groq.com/keys
   - Update `.env` file
   - Restart backend: Ctrl+C, then `npm run dev`

---

### Error 3: "Port 3001 already in use"

**Terminal output:**
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Solution - Option A** (Kill process):
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process -Force
```

**Solution - Option B** (Use different port):
Edit backend `.env`:
```
PORT=3002
```

Edit frontend `.env`:
```
VITE_API_URL=http://localhost:3002
```

Restart both servers.

---

### Error 4: "Port 5173 already in use"

**Terminal output:**
```
Port 5173 is already in use
```

**Solution:**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force
```

Or use different port:
```bash
npm run dev -- --port 5174
```

---

### Error 5: Blank white page

**What it means:**
- Server is running
- But frontend code has an error

**Solution:**
1. Check browser console (F12)
2. Look for red error messages
3. Run:
   ```bash
   npm install
   npm run dev
   ```

---

### Error 6: "Cannot find module" in terminal

**Terminal output:**
```
Error: Cannot find module 'express'
Error: Cannot find module 'axios'
```

**Solution:**
```bash
npm install
```

---

## 🔍 Debugging Steps (In Order)

### 1. Is Backend Actually Running?

**Check:**
```bash
# In a new terminal
netstat -ano | findstr 3001
```

**Should show:**
```
TCP    0.0.0.0:3001    0.0.0.0:0    LISTENING    12345
```

If nothing shows → Backend not running

---

### 2. Can You Connect to Backend Manually?

**Test with curl/PowerShell:**
```powershell
Invoke-WebRequest -Uri "http://localhost:3001/health"
```

**Should return status 200** with data

If fails → Backend or port issue

---

### 3. Check Browser Console (F12)

**Steps:**
1. Open http://localhost:5173
2. Press F12 → Console tab
3. Look for colored logs:
   - 🔵 Blue = API Request sent
   - 🟢 Green = API Response received
   - 🔴 Red = API Error

**Expected:**
```
📤 API Request POST http://localhost:3001/health
✅ API Response 200 {status: "ok", ...}
✅ Backend Connected
```

**If you see red errors**, read them carefully - they explain the issue.

---

### 4. Check Browser Network Tab (F12)

**Steps:**
1. Open http://localhost:5173
2. Press F12 → Network tab
3. Enter skills and submit
4. Look for request to `localhost:3001/api/ask`

**Check:**
- Status should be **200** ✅
- If **0** or **Failed** → Backend connection issue
- If **500** → Backend error (check terminal)

---

## 📋 File Checklist

**Backend Files:**
- [ ] `d:\Nithesh\Hacksprint\trustai\backend\server.js` exists
- [ ] `d:\Nithesh\Hacksprint\trustai\backend\.env` exists
- [ ] `d:\Nithesh\Hacksprint\trustai\backend\package.json` exists
- [ ] `d:\Nithesh\Hacksprint\trustai\backend\node_modules\` exists (after npm install)

**Frontend Files:**
- [ ] `c:\Users\jpnit\Downloads\Follow File Instructions\.env` exists
- [ ] `c:\Users\jpnit\Downloads\Follow File Instructions\package.json` exists
- [ ] `c:\Users\jpnit\Downloads\Follow File Instructions\src\services\api.ts` exists
- [ ] `c:\Users\jpnit\Downloads\Follow File Instructions\node_modules\` exists (after npm install)

---

## 🎯 Terminal Output Examples

### ✅ CORRECT Backend Startup

```
$ npm run dev

> trustai-backend@1.0.0 dev
> node --watch server.js

✅ TrustAI Backend running on port 3001
```

**Status:** ✅ WORKING - Keep this open!

---

### ✅ CORRECT Frontend Startup

```
$ npm run dev

  VITE v6.3.5  local server

  ➜ Local:   http://localhost:5173/
  ➜ press h to show help
```

**Status:** ✅ WORKING - Frontend ready!

---

### ❌ WRONG: Backend Not Started

```powershell
PS C:\Users\jpnit\Downloads\Follow File Instructions> npm run dev

> @figma/my-make-file dev
> vite

  VITE v6.3.5  ready in XXX ms

  ➜ Local:   http://localhost:5173/
```

**Problem:** Frontend running but backend NOT started!
**Fix:** Open another terminal, start backend

---

## ✨ Flow Diagram

```
1. Start Backend
   └─ Wait for "✅ running on port 3001"

2. Verify Backend
   └─ Test: http://localhost:3001/health

3. Start Frontend
   └─ Wait for "Local: http://localhost:5173"

4. Open Browser
   └─ Visit: http://localhost:5173

5. Check Status
   └─ Look for green dot "AI Ready"

6. Test Feature
   └─ Enter skills → Click "Find Opportunities"
   └─ Check browser console for API logs
   └─ See job suggestions appear

7. ✅ Success!
```

---

## 💡 Quick Reference

| Issue | Check | Fix |
|-------|-------|-----|
| Red error on page | Browser console (F12) | See error message for solution |
| "Backend offline" | Terminal 1 running? | `npm run dev` in backend folder |
| Blank response | Network tab → 500 status | Check GROQ_API_KEY in .env |
| Connection refused | `curl http://localhost:3001/health` | Start backend with `npm run dev` |
| Port already in use | `netstat -ano \| findstr 3001` | Kill process or change PORT in .env |
| npm modules missing | Check `node_modules` folder | Run `npm install` |

---

## 🚀 Final Checklist Before Testing

```bash
# Terminal 1: Backend
cd d:\Nithesh\Hacksprint\trustai\backend
npm install
npm run dev
# → Wait for "✅ running on port 3001"

# Terminal 2: Frontend (separate window!)
cd "c:\Users\jpnit\Downloads\Follow File Instructions"
npm install
npm run dev
# → Wait for "Local: http://localhost:5173"

# Browser: Test
Visit http://localhost:5173
# → See landing page, click "Try Demo"
# → See green dot "AI Ready"
# → Enter skills, submit
# → Get AI response
```

**If all of that works, you're integrated! ✅**

---

**Need more help? Check browser console (F12) - error messages will guide you!**
