// AutoReader Popup Script

document.addEventListener('DOMContentLoaded', async () => {
  const startBtn = document.getElementById('start-btn');
  const stopBtn = document.getElementById('stop-btn');
  const voiceBtn = document.getElementById('voice-btn');
  const speedSlider = document.getElementById('speed-slider');
  const speedValue = document.getElementById('speed-value');
  const scrollStatus = document.getElementById('scroll-status');
  const voiceStatus = document.getElementById('voice-status');

  // Get current tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  // Check if content script can run on this page
  function canRunOnPage(url) {
    if (!url) return false;
    // Content scripts can't run on browser internal pages
    const restrictedProtocols = ['chrome://', 'chrome-extension://', 'edge://', 'about:', 'file://'];
    return !restrictedProtocols.some(protocol => url.startsWith(protocol));
  }

  // Check if we're on a valid page
  if (!canRunOnPage(tab.url)) {
    scrollStatus.textContent = 'Not Available';
    scrollStatus.style.color = '#dc3545';
    voiceStatus.textContent = 'Not Available';
    voiceStatus.style.color = '#dc3545';

    startBtn.disabled = true;
    stopBtn.disabled = true;
    voiceBtn.disabled = true;
    speedSlider.disabled = true;

    const warning = document.createElement('div');
    warning.style.cssText = 'padding: 15px; background: #fff3cd; color: #856404; border-radius: 5px; margin: 10px 20px; font-size: 13px;';
    warning.innerHTML = '<strong>⚠️ Cannot run on this page</strong><br>Please navigate to a regular webpage (e.g., Wikipedia, news sites, etc.)';
    document.querySelector('.container').insertBefore(warning, document.querySelector('.controls'));

    return; // Stop initialization
  }

  // Update status
  async function updateStatus() {
    try {
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'getStatus' });

      if (response && response.isScrolling !== undefined) {
        if (response.isScrolling) {
          scrollStatus.textContent = 'Active';
          scrollStatus.style.color = '#28a745';
          startBtn.disabled = true;
          stopBtn.disabled = false;
        } else {
          scrollStatus.textContent = 'Stopped';
          scrollStatus.style.color = '#dc3545';
          startBtn.disabled = false;
          stopBtn.disabled = true;
        }

        if (response.isListening) {
          voiceStatus.textContent = 'Listening';
          voiceStatus.style.color = '#fd7e14';
          voiceBtn.classList.add('active');
          voiceBtn.innerHTML = '<span class="mic-icon">🎤</span> Listening...';
        } else {
          voiceStatus.textContent = 'Off';
          voiceStatus.style.color = '#6c757d';
          voiceBtn.classList.remove('active');
          voiceBtn.innerHTML = '<span class="mic-icon">🎤</span> Enable Voice Control';
        }

        speedSlider.value = response.scrollSpeed;
        speedValue.textContent = response.scrollSpeed.toFixed(1);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      // Content script might not be loaded yet - show waiting state
      scrollStatus.textContent = 'Loading...';
      scrollStatus.style.color = '#6c757d';
    }
  }

  // Initial status update
  updateStatus();

  // Start scrolling
  startBtn.addEventListener('click', async () => {
    try {
      await chrome.tabs.sendMessage(tab.id, { action: 'startScrolling' });
      updateStatus();
    } catch (error) {
      console.error('Error starting scroll:', error);
      alert('Error: Content script not loaded. Try refreshing the page (F5) and try again.');
    }
  });

  // Stop scrolling
  stopBtn.addEventListener('click', async () => {
    try {
      await chrome.tabs.sendMessage(tab.id, { action: 'stopScrolling' });
      updateStatus();
    } catch (error) {
      console.error('Error stopping scroll:', error);
    }
  });

  // Toggle voice control
  voiceBtn.addEventListener('click', async () => {
    try {
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'toggleVoice' });
      updateStatus();
    } catch (error) {
      console.error('Error toggling voice:', error);
      alert('Error: Content script not loaded. Try refreshing the page (F5) and try again.\n\nAlso ensure you have granted microphone permissions.');
    }
  });

  // Speed slider
  speedSlider.addEventListener('input', async (e) => {
    const speed = parseFloat(e.target.value);
    speedValue.textContent = speed.toFixed(1);

    try {
      await chrome.tabs.sendMessage(tab.id, {
        action: 'setSpeed',
        speed: speed
      });
    } catch (error) {
      console.error('Error setting speed:', error);
    }
  });

  // Update status periodically
  setInterval(updateStatus, 2000);
});
