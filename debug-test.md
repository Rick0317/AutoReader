# Debug Steps for AutoReader

## Step 1: Check if content script is loading

1. Open your test webpage (e.g., https://en.wikipedia.org/wiki/Browser_extension)
2. Press `F12` to open DevTools
3. Go to the **Console** tab
4. You should see: "AutoReader loaded. Click the extension icon to start."
5. If you DON'T see this message, the content script is not loading

## Step 2: Check for JavaScript errors

In the Console tab, look for any RED error messages like:
- "CONFIG is not defined"
- "Uncaught ReferenceError"
- "Failed to load"

## Step 3: Manually test if scripts are loaded

In the Console, type:
```javascript
typeof CONFIG
```
Should return: `"object"`

Then type:
```javascript
typeof autoReader
```
Should return: `"object"`

## Step 4: Check extension errors

1. Go to `chrome://extensions/`
2. Find AutoReader
3. Look for any errors displayed
4. Click "Errors" button if present

## Step 5: Test message passing

In the Console on your test page, run:
```javascript
chrome.runtime.sendMessage({action: 'test'}, (response) => {
  console.log('Response:', response);
});
```

## Common Issues & Fixes

### Issue 1: "CONFIG is not defined"
**Fix:** Make sure `config.js` is loaded before `content.js` in manifest.json

### Issue 2: No "AutoReader loaded" message
**Fix:** Content script isn't running. Check manifest.json content_scripts section

### Issue 3: Popup opens but nothing happens
**Fix:** Message passing might be broken. Check if content script is on the page.

### Issue 4: Icons missing error
**Fix:** Download icons from create-icons.html

## Quick Fix Test

Try this in the browser console to manually start scrolling:
```javascript
autoReader.startScrolling()
```

If this works, the problem is in message passing between popup and content script.
