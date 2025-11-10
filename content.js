// AutoReader Content Script - Handles scrolling and voice recognition

class AutoReader {
  constructor() {
    this.isScrolling = false;
    this.scrollSpeed = 1; // pixels per frame
    this.animationId = null;
    this.recognition = null;
    this.isListening = false;
    this.apiKey = null;

    this.init();
  }

  async init() {
    console.log('[AutoReader] Initializing...');

    // Load API key from config.js
    try {
      this.apiKey = CONFIG.OPENAI_API_KEY;
      console.log('[AutoReader] API key loaded:', this.apiKey ? 'Yes' : 'No');
    } catch (error) {
      console.error('[AutoReader] Error loading config:', error);
    }

    // Setup voice recognition
    this.setupVoiceRecognition();

    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      console.log('[AutoReader] Received message:', request);
      this.handleMessage(request, sendResponse);
      return true; // Keep channel open for async response
    });

    console.log('[AutoReader] Initialization complete');
    // Show initial overlay
    this.showStatus('AutoReader loaded. Click the extension icon to start.');
  }

  setupVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      console.error('Speech recognition not supported');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';

    this.recognition.onresult = async (event) => {
      const last = event.results.length - 1;
      const transcript = event.results[last][0].transcript.trim();

      console.log('Voice input:', transcript);
      this.showStatus(`Heard: "${transcript}"`, 2000);

      // Process command with OpenAI
      await this.processVoiceCommand(transcript);
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        this.showStatus('No speech detected', 2000);
      }
    };

    this.recognition.onend = () => {
      // Restart if still supposed to be listening
      if (this.isListening) {
        this.recognition.start();
      }
    };
  }

  async processVoiceCommand(transcript) {
    if (!this.apiKey) {
      this.showStatus('Please set OpenAI API key in extension settings', 3000);
      return;
    }

    try {
      // Call OpenAI API to interpret the command
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `You are a voice command interpreter for a web page auto-scroller. Interpret user commands and respond with JSON only.
Available commands:
- pause/stop: {"action": "pause"}
- resume/continue/start: {"action": "resume"}
- faster/speed up: {"action": "speed", "value": "increase"}
- slower/slow down: {"action": "speed", "value": "decrease"}
- go to [URL]: {"action": "navigate", "url": "URL"}
- scroll to top: {"action": "scrollTo", "position": "top"}
- scroll to bottom: {"action": "scrollTo", "position": "bottom"}

Respond ONLY with valid JSON, nothing else.`
            },
            {
              role: 'user',
              content: transcript
            }
          ],
          temperature: 0.3,
          max_tokens: 150
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const commandText = data.choices[0].message.content.trim();

      // Parse the JSON response
      let command;
      try {
        command = JSON.parse(commandText);
      } catch (e) {
        console.error('Failed to parse OpenAI response:', commandText);
        this.showStatus('Could not understand command', 2000);
        return;
      }

      // Execute the command
      this.executeCommand(command);

    } catch (error) {
      console.error('Error processing voice command:', error);
      this.showStatus('Error processing command', 2000);
    }
  }

  executeCommand(command) {
    switch (command.action) {
      case 'pause':
        this.stopScrolling();
        this.showStatus('Scrolling paused', 2000);
        break;

      case 'resume':
        this.startScrolling();
        this.showStatus('Scrolling resumed', 2000);
        break;

      case 'speed':
        if (command.value === 'increase') {
          this.scrollSpeed = Math.min(this.scrollSpeed + 0.5, 10);
          this.showStatus(`Speed increased to ${this.scrollSpeed}`, 2000);
        } else if (command.value === 'decrease') {
          this.scrollSpeed = Math.max(this.scrollSpeed - 0.5, 0.5);
          this.showStatus(`Speed decreased to ${this.scrollSpeed}`, 2000);
        }
        break;

      case 'navigate':
        if (command.url) {
          this.showStatus(`Navigating to ${command.url}...`, 2000);
          window.location.href = this.normalizeUrl(command.url);
        }
        break;

      case 'scrollTo':
        if (command.position === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          this.showStatus('Scrolling to top', 2000);
        } else if (command.position === 'bottom') {
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          this.showStatus('Scrolling to bottom', 2000);
        }
        break;

      default:
        this.showStatus('Unknown command', 2000);
    }
  }

  normalizeUrl(url) {
    // Add https:// if no protocol specified
    if (!url.match(/^https?:\/\//)) {
      return 'https://' + url;
    }
    return url;
  }

  handleMessage(request, sendResponse) {
    console.log('[AutoReader] Handling action:', request.action);
    switch (request.action) {
      case 'startScrolling':
        console.log('[AutoReader] Starting scrolling...');
        this.startScrolling();
        sendResponse({ success: true });
        break;

      case 'stopScrolling':
        this.stopScrolling();
        sendResponse({ success: true });
        break;

      case 'toggleVoice':
        this.toggleVoiceRecognition();
        sendResponse({ success: true, isListening: this.isListening });
        break;

      case 'setSpeed':
        this.scrollSpeed = request.speed;
        sendResponse({ success: true });
        break;

      case 'getStatus':
        sendResponse({
          isScrolling: this.isScrolling,
          isListening: this.isListening,
          scrollSpeed: this.scrollSpeed
        });
        break;

      case 'updateApiKey':
        this.apiKey = request.apiKey;
        sendResponse({ success: true });
        break;

      default:
        sendResponse({ success: false, error: 'Unknown action' });
    }
  }

  startScrolling() {
    console.log('[AutoReader] startScrolling called, current isScrolling:', this.isScrolling);
    if (this.isScrolling) {
      console.log('[AutoReader] Already scrolling, ignoring');
      return;
    }

    // Check if page is scrollable
    const initialScrollHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    const initialClientHeight = window.innerHeight || document.documentElement.clientHeight;
    const scrollableHeight = initialScrollHeight - initialClientHeight;

    console.log('[AutoReader] Initial state:', {
      scrollY: window.scrollY,
      innerHeight: initialClientHeight,
      scrollHeight: initialScrollHeight,
      scrollableHeight: scrollableHeight,
      remaining: initialScrollHeight - (window.scrollY + initialClientHeight)
    });

    // Check if page is actually scrollable (needs at least 50px of scrollable content)
    if (scrollableHeight < 50) {
      console.warn('[AutoReader] Page is not scrollable or too short:', scrollableHeight, 'px');
      this.showStatus('Waiting for page to load...', 2000);

      // Wait 1 second and try again (page might still be loading)
      setTimeout(() => {
        const retryScrollHeight = Math.max(
          document.body.scrollHeight,
          document.documentElement.scrollHeight
        );
        const retryClientHeight = window.innerHeight || document.documentElement.clientHeight;
        const retryScrollableHeight = retryScrollHeight - retryClientHeight;

        console.log('[AutoReader] Retry check:', {
          scrollHeight: retryScrollHeight,
          clientHeight: retryClientHeight,
          scrollableHeight: retryScrollableHeight
        });

        if (retryScrollableHeight < 50) {
          this.showStatus('Page is too short to scroll', 3000);
          return;
        }

        // Try again
        this.startScrolling();
      }, 1000);
      return;
    }

    this.isScrolling = true;
    console.log('[AutoReader] Scroll enabled, starting animation loop');
    this.showStatus('Scrolling started', 2000);

    const scroll = () => {
      if (!this.isScrolling) return;

      window.scrollBy(0, this.scrollSpeed);

      // Check if reached bottom (use max of body and documentElement)
      const scrollHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight || document.documentElement.clientHeight;

      // Add a small buffer (10px) to avoid false positives
      if (scrollTop + clientHeight >= scrollHeight - 10) {
        console.log('[AutoReader] Reached bottom:', { scrollTop, clientHeight, scrollHeight });
        this.stopScrolling();
        this.showStatus('Reached bottom of page', 2000);
        return;
      }

      this.animationId = requestAnimationFrame(scroll);
    };

    scroll();
  }

  stopScrolling() {
    this.isScrolling = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  toggleVoiceRecognition() {
    if (!this.recognition) {
      this.showStatus('Voice recognition not supported', 3000);
      return;
    }

    if (this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.showStatus('Voice control disabled', 2000);
    } else {
      this.recognition.start();
      this.isListening = true;
      this.showStatus('Voice control enabled - speak your command', 2000);
    }
  }

  showStatus(message, duration = 3000) {
    // Remove existing status if any
    const existing = document.getElementById('autoreader-status');
    if (existing) {
      existing.remove();
    }

    // Create status overlay
    const status = document.createElement('div');
    status.id = 'autoreader-status';
    status.textContent = message;
    status.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      animation: slideIn 0.3s ease-out;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(status);

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        status.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => status.remove(), 300);
      }, duration);
    }
  }
}

// Initialize AutoReader
const autoReader = new AutoReader();
