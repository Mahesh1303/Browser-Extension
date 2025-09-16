import { useState } from 'react';
import { Sparkles, Camera, Zap } from 'lucide-react';
import './App.css';

export default function App() {
  const [screenshotCaptured, setScreenshotCaptured] = useState(false);

  const handleDemystify = async () => {
    try {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (activeTab && activeTab.id) {
        await chrome.sidePanel.open({ tabId: activeTab.id });
      }
    } catch (error) {
      console.error('Error opening side panel:', error);
      alert('Could not open side panel. Are you on a valid webpage?');
    }
  };

  const handleScreenshot = () => {
    setScreenshotCaptured(true);
    setTimeout(() => setScreenshotCaptured(false), 3000);
  };

  return (
    <div className="popup-container">
      <header className="popup-header">
        <div className="logo-container">
          <div className="logo">
            <Zap size={24} className="logo-icon" />
          </div>
          <div className="company-info">
            <h1 className="company-name">Your Company</h1>
            <p className="tagline">Smart Web Assistant</p>
          </div>
        </div>
      </header>

      <div className="actions-container">
        <button
          onClick={handleDemystify}
          className="action-btn primary-btn"
        >
          <Sparkles size={18} />
          <span>Demystify</span>
        </button>

        <button
          onClick={handleScreenshot}
          className="action-btn secondary-btn"
        >
          <Camera size={18} />
          <span>Screenshot</span>
        </button>
      </div>

      {screenshotCaptured && (
        <div className="status-message success">
          ✓ Screenshot captured successfully!
        </div>
      )}
    </div>
  );
}