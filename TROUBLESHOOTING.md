# Troubleshooting Guide

## Error: "Could not establish connection. Receiving end does not exist."

This is the most common error and means the content script isn't loaded on the current page.

### Quick Fix:

1. **Refresh the page** (press F5 or Cmd+R)
2. **Wait 2 seconds** for the content script to load
3. Click the AutoReader icon again
4. Try "Start Scrolling"

### Root Causes:

#### 1. You're on a restricted page
Content scripts **cannot run** on:
- `chrome://` pages (like `chrome://extensions/`)
- `chrome-extension://` pages
- `edge://` pages
- `about:` pages
- `file://` pages (local files)

**Solution:** Navigate to a regular webpage like:
- https://en.wikipedia.org/wiki/Browser_extension
- https://news.ycombinator.com
- https://www.reddit.com
- Any HTTPS website

#### 2. Page loaded before extension was installed
If you installed the extension while a page was already open, the content script won't be injected.

**Solution:** Refresh the page (F5)

#### 3. Extension was just reloaded
After reloading the extension in `chrome://extensions/`, open tabs won't have the new content script.

**Solution:** Refresh all open tabs where you want to use AutoReader

## Error: "Speech recognition error: no-speech"

This happens when voice recognition is active but doesn't detect any speech.

### Solutions:

1. **Speak louder or closer to the microphone**
2. **Check microphone settings:**
   - System Preferences → Sound → Input
   - Make sure the correct microphone is selected
   - Check input level is working
3. **Grant microphone permissions:**
   - Click the lock icon in the address bar
   - Ensure microphone is allowed for this site
4. **Try on HTTPS only:**
   - Microphone access requires a secure context
   - Use `https://` sites, not `http://`

## No Console Logs Appearing

If you don't see `[AutoReader] Initializing...` in the console:

### Check #1: Are you looking at the right console?
- Press F12 on the webpage (not the popup)
- Go to Console tab
- You should see AutoReader logs there

### Check #2: Is the content script loaded?
In the console, type:
```javascript
typeof autoReader
```

- If it returns `"object"` → Content script is loaded ✅
- If it returns `"undefined"` → Content script failed to load ❌

### Check #3: Is CONFIG loaded?
In the console, type:
```javascript
typeof CONFIG
```

- If it returns `"object"` → config.js is loaded ✅
- If it returns `"undefined"` → config.js missing or not in manifest ❌

### Fix: Verify manifest.json
Check [manifest.json line 28](manifest.json#L28):
```json
"js": ["config.js", "content.js"]
```

Make sure `config.js` comes **before** `content.js`!

## Extension Icon Not Showing

### Solutions:

1. **Create the icons:**
   - Open `create-icons.html` in your browser
   - Download all 3 icon files (16, 48, 128)
   - Save them to the `icons/` folder

2. **Check icons exist:**
   ```bash
   ls -la icons/
   # Should show: icon16.png, icon48.png, icon128.png
   ```

3. **Reload the extension:**
   - Go to `chrome://extensions/`
   - Click the refresh icon on AutoReader
   - Icon should appear

## Scrolling Starts But Stops Immediately

### Possible causes:

1. **Already at bottom of page**
   - Solution: Scroll up a bit first

2. **Page is too short**
   - Solution: Try on a longer page (Wikipedia articles work well)

3. **JavaScript error in content script**
   - Solution: Check browser console for errors (F12)

## Voice Commands Not Working

### Checklist:

- [ ] Are you on an HTTPS page? (Required for microphone)
- [ ] Did you grant microphone permission?
- [ ] Did you click "Enable Voice Control" button?
- [ ] Do you see "Voice control enabled" notification?
- [ ] Is your API key valid and in config.js?
- [ ] Do you have internet connection? (OpenAI API needs network)

### Test microphone:
1. Open Chrome settings: `chrome://settings/content/microphone`
2. Check if microphone is allowed
3. Test with another app to verify microphone works

### Test API key:
In the console, run:
```javascript
console.log(CONFIG.OPENAI_API_KEY);
```

Should print your API key starting with `sk-proj-...`

## OpenAI API Errors

### "401 Unauthorized"
- Your API key is invalid or expired
- Solution: Get a new key from https://platform.openai.com/api-keys

### "429 Too Many Requests"
- You've hit rate limits
- Solution: Wait a minute and try again, or upgrade your OpenAI plan

### "Insufficient credits"
- Your OpenAI account has no credits
- Solution: Add credits at https://platform.openai.com/account/billing

## Popup Shows "Not Available"

This means you're on a page where extensions can't run.

### Solution:
Navigate to a regular webpage (not `chrome://`, `about:`, etc.)

## Manual Testing Commands

If buttons don't work, try these in the browser console (F12):

### Test if AutoReader is loaded:
```javascript
autoReader
```

### Manually start scrolling:
```javascript
autoReader.startScrolling()
```

### Manually stop scrolling:
```javascript
autoReader.stopScrolling()
```

### Check current state:
```javascript
{
  isScrolling: autoReader.isScrolling,
  isListening: autoReader.isListening,
  scrollSpeed: autoReader.scrollSpeed,
  hasApiKey: !!autoReader.apiKey
}
```

### Manually test voice:
```javascript
autoReader.toggleVoiceRecognition()
```

## Still Having Issues?

1. **Check browser console** (F12 on the webpage)
   - Look for red error messages
   - Check for `[AutoReader]` log messages

2. **Check extension console**
   - Go to `chrome://extensions/`
   - Find AutoReader
   - Click "Errors" if the button appears
   - Click "service worker" link to see background script logs

3. **Verify all files exist:**
   ```bash
   ls -la /Users/rick/AutoReader/
   ```

   Should include:
   - config.js ✓
   - content.js ✓
   - popup.js ✓
   - popup.html ✓
   - manifest.json ✓
   - icons/ (with 3 PNG files) ✓

4. **Try a clean reinstall:**
   - Remove the extension from `chrome://extensions/`
   - Reload it using "Load unpacked"
   - Refresh all open tabs
   - Try again

## Getting Help

If none of these solutions work:

1. Note which browser and version you're using
2. Note which page you're testing on
3. Copy any error messages from the console
4. Check the [debug-test.md](debug-test.md) for more diagnostic steps
