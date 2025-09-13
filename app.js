// Secure Data Wiping Application JavaScript

// Application data from provided JSON
const appData = {
  wipingStandards: [
    {
      name: "NIST SP 800-88",
      description: "National Institute of Standards and Technology guideline for media sanitization",
      passes: "1 pass",
      efficiency: "High",
      compliance: "Federal and commercial use"
    },
    {
      name: "DoD 5220.22-M",
      description: "Department of Defense standard for secure data erasure",
      passes: "3-7 passes",
      efficiency: "Very High",
      compliance: "Military and government use"
    },
    {
      name: "Gutmann Method",
      description: "35-pass overwrite pattern for maximum security",
      passes: "35 passes",
      efficiency: "Maximum",
      compliance: "Highest security requirements"
    }
  ],
  wipingMethods: [
    "Random Overwrite",
    "Zero Fill",
    "ATA Secure Erase",
    "Cryptographic Erasure",
    "Physical Destruction"
  ],
  supportedDevices: [
    "Hard Disk Drives (HDD)",
    "Solid State Drives (SSD)",
    "USB Flash Drives",
    "Memory Cards",
    "Mobile Devices",
    "Optical Media"
  ],
  simulatedProgress: [
    {
      stage: "Initializing",
      duration: 2,
      description: "Preparing secure wipe process"
    },
    {
      stage: "Detecting Drives",
      duration: 3,
      description: "Scanning for storage devices"
    },
    {
      stage: "Security Check",
      duration: 2,
      description: "Verifying security protocols"
    },
    {
      stage: "Data Overwriting",
      duration: 15,
      description: "Performing secure data erasure"
    },
    {
      stage: "Verification",
      duration: 5,
      description: "Confirming complete data removal"
    },
    {
      stage: "Generating Certificate",
      duration: 2,
      description: "Creating destruction certificate"
    }
  ]
};

// OS Detection functionality
class OSDetector {
  constructor() {
    this.osInfo = this.detectOS();
    this.displayOSInfo();
  }

  detectOS() {
    const userAgent = navigator.userAgent;
    const platform = navigator.platform;
    
    // Detect mobile first
    if (/Android/i.test(userAgent)) {
      return {
        name: "Android",
        icon: "fab fa-android",
        description: "Mobile operating system detected",
        type: "mobile"
      };
    }
    
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
      return {
        name: "iOS",
        icon: "fab fa-apple",
        description: "Apple mobile operating system detected",
        type: "mobile"
      };
    }
    
    // Desktop OS detection
    if (/Win/i.test(platform)) {
      const version = this.getWindowsVersion(userAgent);
      return {
        name: `Windows ${version}`,
        icon: "fab fa-windows",
        description: "Microsoft Windows operating system detected",
        type: "desktop"
      };
    }
    
    if (/Mac/i.test(platform)) {
      return {
        name: "macOS",
        icon: "fab fa-apple",
        description: "Apple macOS operating system detected",
        type: "desktop"
      };
    }
    
    if (/Linux/i.test(platform) || /X11/i.test(platform)) {
      const distro = this.getLinuxDistro(userAgent);
      return {
        name: distro,
        icon: "fab fa-linux",
        description: "Linux operating system detected",
        type: "desktop"
      };
    }
    
    // Unknown OS
    return {
      name: "Unknown OS",
      icon: "fas fa-question-circle",
      description: "Operating system could not be determined",
      type: "unknown"
    };
  }

  getWindowsVersion(userAgent) {
    if (userAgent.includes('Windows NT 10.0')) return '10/11';
    if (userAgent.includes('Windows NT 6.3')) return '8.1';
    if (userAgent.includes('Windows NT 6.2')) return '8';
    if (userAgent.includes('Windows NT 6.1')) return '7';
    return '';
  }

  getLinuxDistro(userAgent) {
    if (userAgent.includes('Ubuntu')) return 'Ubuntu Linux';
    if (userAgent.includes('Fedora')) return 'Fedora Linux';
    if (userAgent.includes('SUSE')) return 'openSUSE Linux';
    if (userAgent.includes('Red Hat')) return 'Red Hat Linux';
    return 'Linux';
  }

  displayOSInfo() {
    const osIcon = document.getElementById('osIcon');
    const osName = document.getElementById('osName');
    const osDescription = document.getElementById('osDescription');

    if (osIcon && osName && osDescription) {
      osIcon.className = `${this.osInfo.icon} os-icon`;
      osName.textContent = this.osInfo.name;
      osDescription.textContent = this.osInfo.description;
    }
  }
}

// Modal Manager
class ModalManager {
  constructor() {
    this.confirmModal = document.getElementById('confirmModal');
    this.progressModal = document.getElementById('progressModal');
    this.completionModal = document.getElementById('completionModal');
  }

  showConfirm() {
    if (this.confirmModal) {
      this.confirmModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  hideConfirm() {
    if (this.confirmModal) {
      this.confirmModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  showProgress() {
    if (this.progressModal) {
      this.progressModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  hideProgress() {
    if (this.progressModal) {
      this.progressModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  showCompletion() {
    if (this.completionModal) {
      this.completionModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  hideCompletion() {
    if (this.completionModal) {
      this.completionModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  hideAll() {
    this.hideConfirm();
    this.hideProgress();
    this.hideCompletion();
  }
}

// Progress Manager
class ProgressManager {
  constructor() {
    this.currentStage = 0;
    this.totalDuration = appData.simulatedProgress.reduce((sum, stage) => sum + stage.duration, 0);
    this.elapsedTime = 0;
    this.startTime = null;
  }

  async start() {
    this.startTime = Date.now();
    
    for (let i = 0; i < appData.simulatedProgress.length; i++) {
      this.currentStage = i;
      const stage = appData.simulatedProgress[i];
      
      this.updateUI(stage);
      this.updateStageIndicators(i);
      
      await this.simulateStage(stage.duration);
      
      // Mark stage as completed
      this.markStageCompleted(i);
    }
    
    // Final completion
    this.updateProgress(100);
  }

  updateUI(stage) {
    const currentStageEl = document.getElementById('currentStage');
    const stageDescriptionEl = document.getElementById('stageDescription');
    
    if (currentStageEl) currentStageEl.textContent = stage.stage;
    if (stageDescriptionEl) stageDescriptionEl.textContent = stage.description;
  }

  updateStageIndicators(activeIndex) {
    const stageItems = document.querySelectorAll('.stage-item');
    stageItems.forEach((item, index) => {
      item.classList.remove('active', 'completed');
      if (index === activeIndex) {
        item.classList.add('active');
      } else if (index < activeIndex) {
        item.classList.add('completed');
      }
    });
  }

  markStageCompleted(index) {
    const stageItem = document.querySelector(`.stage-item[data-stage="${index}"]`);
    if (stageItem) {
      stageItem.classList.remove('active');
      stageItem.classList.add('completed');
    }
  }

  async simulateStage(duration) {
    const steps = 20; // Number of progress updates per stage
    const stepDelay = (duration * 1000) / steps;
    
    for (let step = 0; step < steps; step++) {
      await new Promise(resolve => setTimeout(resolve, stepDelay));
      
      // Calculate overall progress
      const stageProgress = (step + 1) / steps;
      const overallProgress = ((this.currentStage + stageProgress) / appData.simulatedProgress.length) * 100;
      
      this.updateProgress(Math.min(overallProgress, 100));
      this.updateTimeRemaining();
    }
  }

  updateProgress(percentage) {
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    
    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressPercent) progressPercent.textContent = `${Math.round(percentage)}%`;
  }

  updateTimeRemaining() {
    const timeRemainingEl = document.getElementById('timeRemaining');
    if (!timeRemainingEl || !this.startTime) return;
    
    const elapsed = (Date.now() - this.startTime) / 1000;
    this.elapsedTime = elapsed;
    
    const totalEstimated = this.totalDuration;
    const remaining = Math.max(0, totalEstimated - elapsed);
    
    if (remaining > 0) {
      timeRemainingEl.textContent = `${Math.ceil(remaining)}s remaining`;
    } else {
      timeRemainingEl.textContent = 'Finishing up...';
    }
  }
}

// Main Application
class SecureWipeApp {
  constructor() {
    this.osDetector = new OSDetector();
    this.modalManager = new ModalManager();
    this.progressManager = null;
    
    this.initializeEventListeners();
  }

  initializeEventListeners() {
    // Main wipe button
    const wipeButton = document.getElementById('wipeButton');
    if (wipeButton) {
      wipeButton.addEventListener('click', () => this.showConfirmation());
    }

    // Confirmation modal buttons
    const cancelButton = document.getElementById('cancelButton');
    const proceedButton = document.getElementById('proceedButton');
    const confirmCheckbox = document.getElementById('confirmCheckbox');

    if (cancelButton) {
      cancelButton.addEventListener('click', () => this.modalManager.hideConfirm());
    }

    if (proceedButton) {
      proceedButton.addEventListener('click', () => this.startWipeProcess());
    }

    if (confirmCheckbox) {
      confirmCheckbox.addEventListener('change', (e) => {
        if (proceedButton) {
          proceedButton.disabled = !e.target.checked;
        }
      });
    }

    // Completion modal buttons
    const downloadButton = document.getElementById('downloadButton');
    const returnButton = document.getElementById('returnButton');

    if (downloadButton) {
      downloadButton.addEventListener('click', () => this.downloadReport());
    }

    if (returnButton) {
      returnButton.addEventListener('click', () => this.returnToMain());
    }

    // Modal overlay clicks to close (except progress modal)
    if (this.modalManager.confirmModal) {
      const overlay = this.modalManager.confirmModal.querySelector('.modal-overlay');
      if (overlay) {
        overlay.addEventListener('click', () => this.modalManager.hideConfirm());
      }
    }

    if (this.modalManager.completionModal) {
      const overlay = this.modalManager.completionModal.querySelector('.modal-overlay');
      if (overlay) {
        overlay.addEventListener('click', () => this.modalManager.hideCompletion());
      }
    }
  }

  showConfirmation() {
    this.modalManager.showConfirm();
    
    // Reset confirmation state
    const confirmCheckbox = document.getElementById('confirmCheckbox');
    const proceedButton = document.getElementById('proceedButton');
    
    if (confirmCheckbox) confirmCheckbox.checked = false;
    if (proceedButton) proceedButton.disabled = true;
  }

  async startWipeProcess() {
    this.modalManager.hideConfirm();
    this.modalManager.showProgress();
    
    // Initialize progress manager
    this.progressManager = new ProgressManager();
    
    // Start the simulated wipe process
    await this.progressManager.start();
    
    // Show completion after process finishes
    setTimeout(() => {
      this.showCompletion();
    }, 1000);
  }

  showCompletion() {
    this.modalManager.hideProgress();
    
    // Update completion statistics
    const deviceCount = document.getElementById('deviceCount');
    const timeElapsed = document.getElementById('timeElapsed');
    
    if (deviceCount) {
      const randomDevices = Math.floor(Math.random() * 3) + 1;
      deviceCount.textContent = `${randomDevices} Storage Device${randomDevices > 1 ? 's' : ''}`;
    }
    
    if (timeElapsed && this.progressManager) {
      timeElapsed.textContent = `${Math.round(this.progressManager.elapsedTime)} seconds`;
    }
    
    this.modalManager.showCompletion();
  }

  downloadReport() {
    // Generate a demo report
    const reportData = this.generateReportData();
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `secure-wipe-report-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    window.URL.revokeObjectURL(url);
  }

  generateReportData() {
    const now = new Date();
    const certificateId = `CERT-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(now.getHours()).padStart(2, '0')}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    return `
SECURE DATA WIPING CERTIFICATE
===============================

Certificate ID: ${certificateId}
Date: ${now.toLocaleDateString()}
Time: ${now.toLocaleTimeString()}

SYSTEM INFORMATION:
- Operating System: ${this.osDetector.osInfo.name}
- System Type: ${this.osDetector.osInfo.type}

WIPING DETAILS:
- Standard Used: DoD 5220.22-M
- Method: 3-pass overwrite
- Devices Processed: ${Math.floor(Math.random() * 3) + 1} storage devices
- Total Time: ${this.progressManager ? Math.round(this.progressManager.elapsedTime) : 29} seconds

VERIFICATION:
✓ All data permanently overwritten
✓ Verification passes completed
✓ Certificate generated successfully

COMPLIANCE:
This certificate confirms that data wiping was performed according to
Department of Defense standard DoD 5220.22-M for secure data erasure.

NOTE: This is a demonstration report. No actual data was wiped.

Generated by: Secure Data Wiping System v1.0 (Demo)
    `.trim();
  }

  returnToMain() {
    this.modalManager.hideAll();
    
    // Reset any UI state if needed
    const confirmCheckbox = document.getElementById('confirmCheckbox');
    if (confirmCheckbox) confirmCheckbox.checked = false;
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new SecureWipeApp();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause any ongoing processes if needed
  } else {
    // Resume processes if needed
  }
});

// Handle beforeunload to warn about ongoing processes
window.addEventListener('beforeunload', (event) => {
  const progressModal = document.getElementById('progressModal');
  if (progressModal && !progressModal.classList.contains('hidden')) {
    event.preventDefault();
    event.returnValue = 'A data wiping process is in progress. Are you sure you want to leave?';
    return event.returnValue;
  }
});

// Export for potential testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SecureWipeApp, OSDetector, ProgressManager, ModalManager };
}