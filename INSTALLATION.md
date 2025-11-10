# AutoReader Installation Guide

## Quick Start

### Step 1: Generate Icons

You have two options:

**Option A: Use the Icon Generator (Simple)**
1. Open `create-icons.html` in your browser
2. Click each "Download" button to save icon16.png, icon48.png, and icon128.png
3. Move the downloaded icons to the `icons/` folder

**Option B: Create Custom Icons (Advanced)**
- Use any graphics tool to create 16x16, 48x48, and 128x128 PNG icons
- Save them as `icons/icon16.png`, `icons/icon48.png`, and `icons/icon128.png`

### Step 2: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Keep it safe - you'll need it in Step 4

### Step 3: Install the Extension

#### For Chrome/Edge/Brave:

1. Open your browser and go to `chrome://extensions/`
   - For Edge: `edge://extensions/`
   - For Brave: `brave://extensions/`

2. Enable "Developer mode" (toggle in top right corner)

3. Click "Load unpacked"

4. Navigate to and select the `AutoReader` folder

5. The extension should now appear in your extensions list

6. Pin it to your toolbar for easy access (click the puzzle icon, then pin AutoReader)

#### For Firefox:

1. Open Firefox and go to `about:debugging#/runtime/this-firefox`

2. Click "Load Temporary Add-on..."

3. Navigate to the `AutoReader` folder and select `manifest.json`

4. The extension will be loaded (note: it's temporary and will be removed when you restart Firefox)

**For permanent Firefox installation:**
- Package the extension as an XPI file and sign it through Mozilla
- Or use Firefox Developer Edition for testing

### Step 4: Configure the API Key

1. In the `AutoReader` folder, find the file `config.example.js`

2. **Copy it** and rename the copy to `config.js`

3. **Open `config.js`** in a text editor

4. **Replace** `'sk-your-api-key-here'` with your actual API key from Step 2

5. **Save the file**

Example:
```javascript
const CONFIG = {
  OPENAI_API_KEY: 'sk-proj-abc123...'  // Your actual key here
};
```

6. **Reload the extension** in your browser (if already loaded)

### Step 5: Grant Microphone Permission

1. Navigate to any website (e.g., https://wikipedia.org)

2. Click the AutoReader icon

3. Click "Enable Voice Control"

4. Your browser will prompt you for microphone access

5. Click "Allow"

6. You should see "Voice control enabled" notification on the page

## Testing

### Test Auto-Scrolling:

1. Go to any long webpage
2. Click AutoReader icon
3. Click "Start Scrolling"
4. Page should start scrolling down
5. Adjust speed slider to change speed
6. Click "Stop Scrolling" to pause

### Test Voice Commands:

1. Enable voice control (as above)
2. Say "pause" - scrolling should stop
3. Say "resume" - scrolling should start
4. Say "go faster" - speed should increase
5. Say "go to google.com" - should navigate to Google

## Troubleshooting

### Icons Not Loading?
- Make sure you've created all three icon files (16, 48, 128)
- Check that they're in the `icons/` folder
- Try reloading the extension

### Extension Won't Load?
- Check browser console for errors (F12)
- Verify all files are present
- Make sure manifest.json is valid JSON

### Voice Control Not Working?
- Ensure HTTPS site (microphone requires secure context)
- Check microphone permissions in browser settings
- Verify API key is correct and has credits
- Check browser console for errors

### "Failed to fetch" Error?
- Check your internet connection
- Verify OpenAI API key is valid
- Check if you have API credits remaining
- Try again in a few seconds (rate limiting)

## Uninstalling

### Chrome/Edge/Brave:
1. Go to extensions page
2. Click "Remove" on AutoReader

### Firefox:
1. Go to `about:addons`
2. Click "..." on AutoReader
3. Select "Remove"

## Next Steps

- Read the [README.md](README.md) for full documentation
- Try different voice commands
- Adjust scroll speed to your preference
- Set up usage limits in your OpenAI account

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Review browser console for errors (F12)
3. Verify all setup steps were completed
4. Check that your OpenAI API key is valid

## Security Notes

- Your API key is stored locally in browser storage
- Only text transcripts are sent to OpenAI (not audio)
- No browsing data is collected or transmitted
- The extension only runs on pages you explicitly activate it on
