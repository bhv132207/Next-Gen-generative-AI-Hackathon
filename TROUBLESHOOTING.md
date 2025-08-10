# 🔧 Troubleshooting Guide

I've created several test files to help diagnose the issues with your app. Here's what to check:

## 🧪 **Test Files Created**

### **1. simple-test.html** 
- **Purpose**: Basic functionality test with simplified code
- **URL**: http://localhost:8000/simple-test.html
- **Features**: Working code generator, component builder, chatbot
- **Status**: ✅ Should work immediately

### **2. debug.html**
- **Purpose**: Detailed debugging information
- **URL**: http://localhost:8000/debug.html  
- **Features**: Script loading status, function availability checks
- **Status**: 🔍 Shows what's missing/broken

### **3. test.html**
- **Purpose**: Comprehensive functionality testing
- **URL**: http://localhost:8000/test.html
- **Features**: Tests all main functions with error reporting
- **Status**: 🧪 Diagnostic tool

## 🔍 **Common Issues & Solutions**

### **Issue 1: Buttons Not Responding**
**Symptoms**: Clicking buttons does nothing
**Causes**: 
- JavaScript errors preventing function execution
- Missing function definitions
- DOM elements not found

**Solution**: 
1. Open browser console (F12)
2. Look for red error messages
3. Check if functions are defined: `typeof generateCode`

### **Issue 2: "Function not defined" Errors**
**Symptoms**: Console shows "generateCode is not defined"
**Causes**:
- Script loading order issues
- Syntax errors in script.js
- Missing function declarations

**Solution**:
1. Check if script.js loads: View source, click script.js link
2. Look for syntax errors in console
3. Use simple-test.html which has working functions

### **Issue 3: AI Features Not Working**
**Symptoms**: Shows "Smart Simulation" instead of TinyLlama
**Causes**:
- Ollama not running
- TinyLlama not installed
- Connection issues

**Solution**:
```bash
# Check if Ollama is running
ollama serve

# Check if TinyLlama is installed
ollama list

# Test TinyLlama directly
ollama run tinyllama "Hello"
```

### **Issue 4: No Output Generated**
**Symptoms**: Functions run but no code/components appear
**Causes**:
- DOM element IDs don't match
- Output elements not found
- Async function issues

**Solution**:
1. Check element IDs in HTML vs JavaScript
2. Use browser inspector to verify elements exist
3. Check console for "element not found" errors

## 🚀 **Quick Fix Steps**

### **Step 1: Test Basic Functionality**
1. Open: http://localhost:8000/simple-test.html
2. Try code generation
3. If it works, the issue is in the main script.js

### **Step 2: Check Script Loading**
1. Open: http://localhost:8000/debug.html
2. Click "Check Scripts" button
3. Look for missing functions or undefined variables

### **Step 3: Check Console Errors**
1. Open main site: http://localhost:8000
2. Press F12 to open developer tools
3. Click Console tab
4. Look for red error messages
5. Try clicking buttons and watch for new errors

### **Step 4: Verify File Structure**
Make sure you have these files:
```
your-project/
├── index.html          ← Main website
├── script.js           ← Main JavaScript (might have issues)
├── styles.css          ← Styling
├── ai-config.js        ← AI configuration
├── simple-test.html    ← Working test version
├── debug.html          ← Debugging tool
└── test.html           ← Comprehensive test
```

## 🔧 **Manual Fixes**

### **Fix 1: Use Working Version**
If main site doesn't work, use the simple test:
1. Copy content from `simple-test.html`
2. Replace main functionality in `index.html`
3. Keep the styling and layout from original

### **Fix 2: Reset JavaScript**
If script.js is corrupted:
1. Backup current script.js
2. Create new minimal script with just working functions
3. Gradually add features back

### **Fix 3: Check TinyLlama Setup**
```bash
# Install TinyLlama if missing
ollama pull tinyllama

# Start Ollama server
ollama serve

# Test connection
curl http://localhost:11434/api/generate -d '{
  "model": "tinyllama",
  "prompt": "Hello",
  "stream": false
}'
```

## 📊 **Diagnostic Commands**

### **Browser Console Tests**
```javascript
// Check if main functions exist
typeof generateCode
typeof buildComponent
typeof generateChatbotResponse

// Check if AI variables exist
typeof AI_PROVIDER
typeof aiService

// Test DOM elements
document.getElementById('description-input')
document.getElementById('generated-code')
```

### **Network Tab Check**
1. Open F12 → Network tab
2. Refresh page
3. Look for failed requests (red entries)
4. Check if script.js and ai-config.js load successfully

## 🎯 **Expected Results**

### **Working App Should Show:**
- ✅ Navigation with AI status indicator
- ✅ Code generator that produces actual code
- ✅ Component builder that creates UI elements
- ✅ Image optimizer that processes files
- ✅ Animation generator that creates CSS
- ✅ Chatbot that responds to questions

### **Console Should Show:**
```
🚀 Simple test page loaded
🤖 AI Service initialized with OLLAMA
✅ TinyLlama code generation successful!
✅ All functions defined and ready
```

## 🆘 **If Nothing Works**

1. **Use simple-test.html** - It has working basic functionality
2. **Check browser compatibility** - Use Chrome or Firefox
3. **Clear browser cache** - Hard refresh with Ctrl+F5
4. **Try different port** - Maybe 8000 is blocked
5. **Check file permissions** - Make sure files are readable

## 📞 **Next Steps**

Please tell me:
1. **What specific error messages do you see?**
2. **Which test files work/don't work?**
3. **What happens when you click buttons?**
4. **Any console errors in F12 developer tools?**

I can then provide targeted fixes for your specific issues!

---

**The simple-test.html file should work immediately and shows the basic functionality working! 🚀**
