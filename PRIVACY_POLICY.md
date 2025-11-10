# Privacy Policy for AutoReader

**Last Updated: November 9, 2024**

## Introduction

AutoReader ("we", "our", or "the extension") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use the AutoReader browser extension.

## Information We Collect

### 1. OpenAI API Key
- **What**: Your personal OpenAI API key
- **How**: Stored locally in your browser's storage (via `chrome.storage.sync`)
- **Why**: Required to authenticate and process voice commands through OpenAI's API
- **Location**: Stored only on your device; never transmitted to our servers

### 2. Voice Input
- **What**: Audio captured from your microphone when voice control is enabled
- **How**: Processed locally by your browser's Speech Recognition API
- **Why**: To convert your voice commands into text for interpretation
- **Location**: Audio is processed locally; only the resulting text transcript is sent to OpenAI

### 3. Voice Command Transcripts
- **What**: Text transcripts of your voice commands (e.g., "pause", "go faster")
- **How**: Sent to OpenAI's API for natural language processing
- **Why**: To interpret your natural language commands and convert them to extension actions
- **Location**: Transmitted to OpenAI's servers via HTTPS

## Information We Do NOT Collect

We explicitly **DO NOT** collect, store, or transmit:

- ❌ Browsing history
- ❌ Web page content
- ❌ Personal information
- ❌ URLs you visit
- ❌ Form data or passwords
- ❌ Cookies
- ❌ Audio recordings (only text transcripts are sent)
- ❌ IP addresses
- ❌ Device information beyond what's necessary for the extension to function

## How We Use Your Information

### OpenAI API Key
- Used exclusively to authenticate API requests to OpenAI
- Stored locally in browser storage
- Synced across your browsers if Chrome Sync is enabled
- Never shared with third parties
- Never transmitted to our servers (we don't have servers)

### Voice Commands
- Text transcripts are sent to OpenAI's API to interpret commands
- Used only for the purpose of controlling the extension
- Not stored permanently; processed in real-time
- Subject to OpenAI's Privacy Policy (see Third-Party Services below)

## Data Storage and Security

### Local Storage
All data is stored locally on your device using Chrome's secure storage API:
- **API Key**: Encrypted by Chrome's built-in storage encryption
- **Extension Settings**: Scroll speed, preferences
- **No Cloud Storage**: We do not maintain any servers or databases

### Data Transmission
- **HTTPS Only**: All communications with OpenAI use encrypted HTTPS connections
- **No Analytics**: We do not use Google Analytics or any tracking services
- **No Telemetry**: We do not collect usage statistics or crash reports

### Data Retention
- **Local Data**: Remains on your device until you uninstall the extension or clear browser data
- **API Transmissions**: We do not retain any data; OpenAI may retain data per their policy (see below)

## Third-Party Services

### OpenAI API
When you use voice commands, text transcripts are sent to OpenAI's API:

- **Service**: OpenAI GPT-4o-mini
- **Purpose**: Natural language interpretation of voice commands
- **Data Sent**: Text transcripts only (e.g., "pause scrolling")
- **OpenAI's Privacy Policy**: https://openai.com/privacy
- **Data Retention**: Per OpenAI's policy (typically 30 days for API requests)
- **Your Control**: You control whether to use voice features; basic scrolling works without OpenAI

### Web Speech API
Voice recognition uses your browser's built-in Speech Recognition API:

- **Provider**: Your browser (Chrome/Edge/Brave)
- **Data Sent**: Audio may be sent to Google/Microsoft for processing
- **Privacy**: Subject to your browser's privacy policy
- **Control**: Grant or deny microphone permission at any time

## Your Rights and Choices

### You Can:

1. **View Your Data**
   - Open Chrome DevTools (F12)
   - Go to Application → Storage → Extension Storage
   - View stored API key and settings

2. **Delete Your Data**
   - Uninstall the extension (removes all local data)
   - Clear browser data: Settings → Privacy → Clear browsing data → "Site settings"
   - Manually remove API key from extension settings

3. **Opt-Out of Voice Features**
   - Simply don't click "Enable Voice Control"
   - Deny microphone permission when prompted
   - Basic scrolling functionality works without voice features

4. **Use Without API Key**
   - Auto-scrolling works without an API key
   - Voice control requires OpenAI API key

5. **Revoke Permissions**
   - Chrome Settings → Privacy and security → Site Settings → Permissions
   - Revoke microphone access for the extension

## Permissions Explained

AutoReader requests the following browser permissions:

### Required Permissions

1. **activeTab**
   - **Purpose**: Access the current web page to enable scrolling
   - **Scope**: Only the active tab when you click the extension icon
   - **Data Access**: Scroll position and page dimensions only

2. **storage**
   - **Purpose**: Store your API key and settings locally
   - **Scope**: Local browser storage only
   - **Data Access**: API key, scroll speed preference

3. **scripting**
   - **Purpose**: Inject scrolling functionality into web pages
   - **Scope**: Necessary for the extension to function
   - **Data Access**: None; only adds scrolling capability

### Optional Permissions

4. **Microphone** (optional)
   - **Purpose**: Voice command recognition
   - **When Requested**: Only when you click "Enable Voice Control"
   - **Can Deny**: Yes; extension still works without voice features

### Host Permissions

5. **<all_urls>**
   - **Purpose**: Enable scrolling on any website you visit
   - **Scope**: Only when extension is active
   - **Limitation**: Cannot run on browser internal pages (chrome://, etc.)

## Children's Privacy

AutoReader is not directed to children under 13. We do not knowingly collect information from children. If you are a parent and believe your child has provided information to this extension, please uninstall it from their browser.

## International Users

AutoReader can be used globally. Data transmissions to OpenAI may cross international borders. By using voice features, you consent to the transfer of your voice command transcripts to OpenAI's servers, which may be located in the United States.

### GDPR Compliance (EU Users)

If you are in the European Union:

- **Legal Basis**: Consent (you choose to enable voice features)
- **Data Controller**: OpenAI (for voice transcripts)
- **Your Rights**: Access, rectification, erasure, restriction, portability, objection
- **Contact**: See Contact Information below

### CCPA Compliance (California Users)

If you are a California resident:

- **Data Sold**: We do not sell your personal information
- **Right to Know**: You can view stored data in browser settings
- **Right to Delete**: Uninstall the extension to delete all data
- **Right to Opt-Out**: Don't enable voice features

## Data Breach Notification

In the unlikely event of a data breach:

- We will notify affected users within 72 hours
- Notification will be via extension update with prominent notice
- Given our architecture (no central servers), breach risk is minimal

## Changes to This Privacy Policy

We may update this Privacy Policy from time to time. Changes will be:

- Posted in this document
- Included in extension updates
- Effective immediately upon posting
- Indicated by updating the "Last Updated" date

**Material Changes** will be communicated via:
- Extension update notification
- Prominent notice in the extension popup

## Open Source Transparency

AutoReader is open source. You can:

- **Review Code**: See exactly what data we access
- **Audit Security**: Verify our privacy claims
- **Contribute**: Suggest privacy improvements
- **Fork**: Create your own privacy-focused version

**Repository**: [Your GitHub URL here]

## Contact Information

For privacy concerns, questions, or requests:

- **Email**: [Your Email]
- **GitHub Issues**: [Your GitHub Issues URL]
- **Response Time**: Within 7 business days

### Data Subject Requests

To exercise your rights (access, deletion, correction):

1. Email us at [Your Email]
2. Include: "Privacy Request - AutoReader" in subject line
3. Specify: What data and what action you want
4. We will respond within 30 days

## Compliance Certifications

- ✅ GDPR Compliant (EU General Data Protection Regulation)
- ✅ CCPA Compliant (California Consumer Privacy Act)
- ✅ COPPA Compliant (Children's Online Privacy Protection Act)

## Security Measures

We implement security best practices:

1. **No Central Database**: No data stored on our servers (we have none)
2. **HTTPS Only**: All external communications encrypted
3. **Local Storage Encryption**: Chrome encrypts stored data
4. **Minimal Permissions**: Request only necessary permissions
5. **No Third-Party Analytics**: No tracking scripts
6. **No Ads**: No advertising network access
7. **Code Review**: Open source for security audits

## Third-Party Links

This extension may allow you to navigate to external websites via voice commands. We are not responsible for the privacy practices of those sites. Please review their privacy policies.

## Disclaimer

AutoReader is provided "as is" without warranties. While we strive to protect your privacy, no method of transmission over the internet is 100% secure. Use at your own risk.

## Consent

By installing and using AutoReader, you consent to this Privacy Policy. If you disagree with any part of this policy, please uninstall the extension.

---

## Summary (TL;DR)

- ✅ Your API key stays on your device
- ✅ Only voice command text (not audio) sent to OpenAI
- ✅ We don't collect browsing history or personal data
- ✅ No ads, no analytics, no tracking
- ✅ Open source - verify our claims
- ✅ Uninstall anytime to delete all data
- ✅ Voice features are optional

**Your privacy matters to us.**

---

**Questions?** Contact us at [Your Email]

**View Source Code**: [Your GitHub URL]

**Report Security Issues**: [Your Security Email]
