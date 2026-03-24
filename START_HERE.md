# 🚀 START HERE - Simple 3-Step Setup

## ⚡ Do This EXACTLY in Order

---

## Step 1️⃣: Start Backend (Terminal 1)

**Copy & Paste this exactly:**

```bash
cd d:\Nithesh\Hacksprint\trustai\backend && npm install && npm run dev
```

**Wait for this message:**
```
✅ TrustAI Backend running on port 3001
```

**⚠️ IMPORTANT:** Keep this terminal OPEN! Don't close it!

---

## Step 2️⃣: Start Frontend (Terminal 2 - Different Window!)

**Open a NEW terminal window** and copy & paste this:

```bash
cd "c:\Users\jpnit\Downloads\Follow File Instructions" && npm install && npm run dev
```

**Wait for this message:**
```
➜ Local: http://localhost:5173
```

**⚠️ IMPORTANT:** Keep this terminal OPEN too!

---

## Step 3️⃣: Test in Browser

1. Go to: **http://localhost:5173**
2. You should see a landing page with "HireChain AI"
3. Click the button "**Try Demo**"
4. You should see a green dot showing "**AI Ready**"
5. Enter your skills
6. Click "**Find Opportunities**"
7. **Wait** - You should see a job suggestion appear!

---

## ✅ If It Works

Congrats! Both are connected! 🎉

- You now have:
  - ✅ Backend running on `localhost:3001`
  - ✅ Frontend running on `localhost:5173`
  - ✅ Frontend talking to backend
  - ✅ AI responding with job suggestions

---

## ❌ If Something Goes Wrong

### Red error on page saying "Backend Offline"

**Fix:**
- Check Terminal 1 shows "✅ running on port 3001"
- If not, run the command from Step 1 again
- Then refresh browser (Ctrl+R)

### "Connection Refused" error

**Fix:**
- Terminal 1 must still be open
- If you closed it, run Step 1 again
- Make sure you have TWO separate terminal windows

### Blank white page

**Fix:**
```bash
# In the frontend terminal (Terminal 2)
Press: Ctrl + C
Then run: npm install && npm run dev
```

### Other errors

**Check browser console:**
1. Press **F12**
2. Click **Console** tab
3. Look for blue/green/red messages
4. Red messages explain what's wrong

---

## 📞 For More Help

Check these files:
- 📖 `DEBUG_GUIDE.md` - Complete troubleshooting
- 📖 `BACKEND_SETUP.md` - Backend details
- 📖 `FRONTEND_SETUP.md` - Frontend details

---

## 💡 Key Points

- **Always start BACKEND first**
- **Then start FRONTEND in a different terminal**
- **Keep BOTH terminals open**
- **Use F12 to check browser console for error messages**
- **Red dot = backend offline, Green dot = all good**

---

**That's it! Now follow the 3 steps above! 🚀**
