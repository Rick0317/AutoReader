# Quick Start Guide

## Setup in 5 Minutes

### 1. Configure API Key

```bash
# Copy the example config file
cp config.example.js config.js
```

Then edit `config.js` and add your OpenAI API key:

```javascript
const CONFIG = {
  OPENAI_API_KEY: 'sk-proj-YOUR-ACTUAL-KEY-HERE'  // Get from https://platform.openai.com/api-keys
};
```

### 2. Create Icons

Open `create-icons.html` in your browser and download all three icon files to the `icons/` folder.

### 3. Install Extension

**Chrome/Edge/Brave:**
1. Go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `AutoReader` folder

**Firefox:**
1. Go to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `manifest.json` from the `AutoReader` folder

### 4. Test It

1. Visit any long webpage (e.g., Wikipedia article)
2. Click the AutoReader icon
3. Click "Start Scrolling"
4. Click "Enable Voice Control"
5. Say "pause" or "go faster"

## Voice Commands

- "pause" / "stop"
- "resume" / "continue"
- "go faster" / "speed up"
- "go slower" / "slow down"
- "go to google.com"
- "scroll to top" / "scroll to bottom"

## Security

✅ `config.js` is in `.gitignore` - your API key won't be committed
✅ Only text transcripts are sent to OpenAI (not audio)
✅ API key is stored in code, not transmitted anywhere

## Troubleshooting

**Voice not working?**
- Ensure you're on HTTPS (microphone requires secure context)
- Grant microphone permission when prompted
- Check that your API key is correct in `config.js`

**Extension won't load?**
- Make sure all files are present, including `config.js`
- Check browser console for errors (F12)
- Verify `config.js` syntax is correct

## Need Help?

See [README.md](README.md) for full documentation or [INSTALLATION.md](INSTALLATION.md) for detailed setup instructions.
