# AutoReader - Private Distribution Guide

This extension is designed for developers and technical users who can configure their own OpenAI API key.

## Distribution Methods

### Option 1: GitHub Repository (Recommended)

**Advantages:**
- Easy version control
- Users can report issues
- Show development progress
- Free hosting

**Steps:**

1. **Create GitHub repository**:
   ```bash
   cd /Users/rick/AutoReader
   git init
   git add .
   git commit -m "Initial commit: AutoReader voice-controlled scrolling extension"
   ```

2. **Create `.gitignore`** (already exists):
   ```
   config.js
   .DS_Store
   ```

3. **Push to GitHub**:
   ```bash
   # Create repo on github.com first, then:
   git remote add origin https://github.com/YOUR-USERNAME/AutoReader.git
   git branch -M main
   git push -u origin main
   ```

4. **Share the link**:
   ```
   https://github.com/YOUR-USERNAME/AutoReader
   ```

**Installation for users:**
```bash
git clone https://github.com/YOUR-USERNAME/AutoReader.git
cd AutoReader
cp config.example.js config.js
# Edit config.js with your OpenAI API key
# Then load in Chrome via chrome://extensions/
```

---

### Option 2: ZIP File Distribution

**Advantages:**
- No GitHub account needed
- Simple to share
- Works for any hosting

**Create ZIP package:**

```bash
cd /Users/rick
zip -r AutoReader-v1.0.0.zip AutoReader \
  -x "AutoReader/config.js" \
  -x "AutoReader/.DS_Store" \
  -x "AutoReader/.git/*" \
  -x "AutoReader/debug-*"
```

**Share via:**
- Google Drive
- Dropbox
- Your website
- Email
- Discord/Slack

**Installation instructions for users:**

1. Download `AutoReader-v1.0.0.zip`
2. Extract the ZIP file
3. Copy `config.example.js` to `config.js`
4. Edit `config.js` and add your OpenAI API key
5. Open Chrome and go to `chrome://extensions/`
6. Enable "Developer mode"
7. Click "Load unpacked"
8. Select the extracted `AutoReader` folder

---

### Option 3: Direct Repository Sharing

If you're sharing with a small group of developers, just give them access to the folder:

```bash
# Create a tarball
cd /Users/rick
tar -czf AutoReader-v1.0.0.tar.gz AutoReader \
  --exclude='config.js' \
  --exclude='.DS_Store' \
  --exclude='.git'
```

---

## User Documentation

Create a simple README for users:

### Quick Start for Users

**Requirements:**
- Chrome browser (or Edge/Brave)
- OpenAI API key (get free at https://platform.openai.com/api-keys)
- Basic file editing skills

**Setup (5 minutes):**

1. **Get the extension**
   - Clone from GitHub: `git clone [YOUR-REPO-URL]`
   - Or download ZIP and extract

2. **Configure API key**
   ```bash
   cd AutoReader
   cp config.example.js config.js
   nano config.js  # or use any text editor
   # Replace 'sk-your-api-key-here' with your actual key
   ```

3. **Install in Chrome**
   - Open `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the `AutoReader` folder
   - Done! Icon should appear in toolbar

4. **Test it**
   - Go to any long webpage (e.g., Wikipedia)
   - Click the AutoReader icon
   - Click "Start Scrolling"
   - Page should auto-scroll!

5. **Try voice control**
   - Click "Enable Voice Control"
   - Grant microphone permission
   - Say "pause", "resume", "go faster", etc.

**Voice Commands:**
- "pause" / "stop"
- "resume" / "continue"
- "go faster" / "speed up"
- "go slower" / "slow down"
- "go to [website]"
- "scroll to top" / "scroll to bottom"

**Troubleshooting:**
See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## Sharing Best Practices

### What to Include

When sharing, provide:
1. ✅ The extension files (without your `config.js`)
2. ✅ `README.md` with installation instructions
3. ✅ `config.example.js` as a template
4. ✅ `TROUBLESHOOTING.md` for common issues
5. ✅ License file (see below)

### What NOT to Include

Never share:
- ❌ Your `config.js` with your real API key
- ❌ `.DS_Store` files
- ❌ Git history if it contains sensitive data
- ❌ Debug/development files

### Security Reminder

**Warn users:**
> ⚠️ **Never commit `config.js` to version control!**
>
> Your OpenAI API key is sensitive. Keep it private. The `.gitignore` file
> prevents accidental commits, but always double-check before pushing to GitHub.

---

## Versioning

Use semantic versioning (MAJOR.MINOR.PATCH):

- **1.0.0** - Initial release
- **1.0.1** - Bug fixes
- **1.1.0** - New features (backward compatible)
- **2.0.0** - Breaking changes

Update in `manifest.json`:
```json
{
  "version": "1.0.0"
}
```

---

## License

Add a license to clarify usage rights. Popular choices:

### MIT License (Most Permissive)
```
MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Save as `LICENSE` file.

---

## Maintenance

### Accepting Contributions

If sharing on GitHub, you may receive:
- Bug reports (via Issues)
- Feature requests (via Issues)
- Pull requests (code contributions)

**To accept contributions:**
1. Review pull requests
2. Test changes locally
3. Merge if approved
4. Update version number
5. Create release tag

### Handling Issues

When users report problems:
1. Ask for browser console logs (F12)
2. Check which website they're testing on
3. Verify their setup (API key configured?)
4. Point to troubleshooting guide
5. Fix and release new version if needed

---

## Distribution Checklist

Before sharing:

- [ ] Remove your personal `config.js`
- [ ] Include `config.example.js`
- [ ] Update README with installation steps
- [ ] Test installation from scratch
- [ ] Verify all icons are included
- [ ] Add LICENSE file
- [ ] Test on fresh Chrome profile
- [ ] Check .gitignore includes config.js
- [ ] Remove all debug files
- [ ] Update version in manifest.json

---

## Ready-to-Share Package

Run this to create a clean distribution package:

```bash
#!/bin/bash
cd /Users/rick

# Create distribution directory
mkdir -p AutoReader-Distribution
cp -r AutoReader/* AutoReader-Distribution/

# Remove sensitive/unnecessary files
cd AutoReader-Distribution
rm -f config.js
rm -f .DS_Store
rm -rf .git
rm -f debug-*.js
rm -f debug-*.md

# Verify config.example.js exists
if [ ! -f "config.example.js" ]; then
    echo "ERROR: config.example.js is missing!"
    exit 1
fi

# Create ZIP
cd ..
zip -r AutoReader-v1.0.0.zip AutoReader-Distribution
echo "✓ Created AutoReader-v1.0.0.zip"

# Cleanup
rm -rf AutoReader-Distribution
echo "✓ Package ready for distribution!"
```

Save as `create-package.sh` and run:
```bash
chmod +x create-package.sh
./create-package.sh
```

---

## Example Sharing Message

When sharing with developers:

```
Hi! I built a Chrome extension for auto-scrolling with voice control.

📦 Download: [link]

⚡ Features:
- Auto-scroll at adjustable speeds
- Voice commands ("pause", "go faster", etc.)
- Natural language powered by OpenAI

🔧 Setup:
1. Extract ZIP
2. Add your OpenAI API key to config.js
3. Load in chrome://extensions/

📚 Docs: Full README included

Let me know if you hit any issues!
```

---

## Future: Public Release

If you later want to publish publicly:
1. Add API key UI to popup (remove config.js requirement)
2. Remove debug console.log statements
3. Create proper store assets (screenshots, etc.)
4. Submit to Chrome Web Store
5. See [PUBLISHING.md](PUBLISHING.md) for full guide

---

## Questions?

For support:
- GitHub Issues: [your-repo]/issues
- Email: [your-email]
- Documentation: See README.md and TROUBLESHOOTING.md
