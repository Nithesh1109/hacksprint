# 🔧 Backend Setup Guide - Backend Only (No Frontend Interference)

## ✅ Backend Requirements

Before running backend, verify:
- Node.js installed (check: `node --version`)
- Valid GROQ_API_KEY in `.env`
- Port 3001 is free (not used by other apps)

---

## 🚀 Method 1: Automatic Startup (Windows)

1. **Open File Explorer**
   - Navigate to `d:\Nithesh\Hacksprint\trustai\backend\`

2. **Double-click**: `START_BACKEND.bat`

3. **Expected Output**:
   ```
   ✅ TrustAI Backend running on port 3001
   ```

4. **Leave this window open** - Backend will stay running

---

## 🔧 Method 2: Manual Startup (Terminal)

```bash
# Step 1: Navigate to backend folder
cd d:\Nithesh\Hacksprint\trustai\backend

# Step 2: Install dependencies (do this once)
npm install

# Step 3: Start the server
npm run dev
```

**Look for this message:**
```
✅ TrustAI Backend running on port 3001
```

---

## ✅ Verify Backend is Working

### Test 1: Health Check (Simple)

Open another terminal and run:

```bash
curl http://localhost:3001/health
```

**Expected Response:**
```json
{
  "status": "ok", 
  "timestamp": "2024-03-24T..."
}
```

Or use PowerShell:
```powershell
Invoke-WebRequest -Uri "http://localhost:3001/health"
```

### Test 2: AI Query (Full Test)

```bash
curl -X POST http://localhost:3001/api/ask -H "Content-Type: application/json" -d "{\"query\":\"Hello, how are you?\"}"
```

**Expected Response:**
```json
{
  "response": "I'm doing well, thanks for asking! I'm here to help you. What can I assist you with today?"
}
```

Or use PowerShell:
```powershell
$body = @{query = "Hello, how are you?"} | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:3001/api/ask" -Method POST -Body $body -ContentType "application/json"
```

---

## 🐛 Troubleshooting Backend

### Issue 1: "Cannot find module"

**Error:** 
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
npm install
```

---

### Issue 2: "GROQ_API_KEY not found"

**Error:**
```
Error: API key not found
```

**Solution:**
1. Check `.env` file exists in backend folder
2. Verify GROQ_API_KEY= line is in `.env`
3. Make sure there's no space before `GROQ_API_KEY`

Check contents:
```bash
cat .env
# Should show:
# GROQ_API_KEY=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
# PORT=3001
```

---

### Issue 3: "Port 3001 already in use"

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Solution - Option A:** Kill process on port 3001

**Windows PowerShell (as Administrator):**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process -Force
```

**Solution - Option B:** Use different port

Edit `.env`:
```
PORT=3002
```

Then update frontend `.env` to match:
```
VITE_API_URL=http://localhost:3002
```

---

### Issue 4: "Connection refused" from frontend

This means **backend is not running**!

**Check:**
1. Is the backend terminal still open and showing "✅ running"?
2. Is the command `npm run dev` still active?

**Fix:**
```bash
cd d:\Nithesh\Hacksprint\trustai\backend
npm run dev
```

---

### Issue 5: Timeout or slow responses

**Cause:** GROQ API is slow or having issues

**Check:**
1. Your internet is working
2. GROQ API is online (check: https://status.groq.com/)
3. Try a simpler query

**Debug:**
Check logs in your terminal - they'll show what's happening

---

## 📊 Verify Backend Setup

### Checklist:

- [ ] ✅ Node.js installed (`node --version` shows version)
- [ ] ✅ `.env` file exists at `d:\Nithesh\Hacksprint\trustai\backend\.env`
- [ ] ✅ `GROQ_API_KEY` is in `.env`
- [ ] ✅ `package.json` exists
- [ ] ✅ Ran `npm install` (node_modules folder exists)
- [ ] ✅ Port 3001 is free (no other app using it)
- [ ] ✅ Backend starts with `npm run dev`
- [ ] ✅ See message "✅ TrustAI Backend running on port 3001"
- [ ] ✅ Health check returns 200 status
- [ ] ✅ `/api/ask` endpoint works with test query

---

## 📁 Backend File Structure

```
d:\Nithesh\Hacksprint\trustai\backend\
├── server.js              ← Main server file
├── package.json           ← Dependencies
├── .env                   ← API keys (KEEP PRIVATE!)
├── node_modules\          ← (created after npm install)
├── START_BACKEND.bat      ← Windows startup script
└── START_BACKEND.sh       ← Linux/Mac startup script
```

---

## 🎯 Success Indicators

✅ **Terminal shows:** `✅ TrustAI Backend running on port 3001`
✅ **Health check works:** GET http://localhost:3001/health → 200 status
✅ **API works:** POST http://localhost:3001/api/ask → returns JSON response
✅ **No errors** in terminal about missing keys or ports

---

## 💡 Tips

- **Keep terminal open** - Backend stops when terminal closes
- **Don't close with red X** - Use Ctrl+C to stop gracefully
- **Check terminal for errors** - All issues are logged there
- **Test with curl/Postman** - Before testing with frontend

---

**Backend ready? ✅ Now keep it running before starting frontend!**
