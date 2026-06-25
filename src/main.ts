// ===========================
// CodeSnap — Main Entry Point
// ===========================

import { CodePreview } from './editor';
import { exportFrame } from './export';
import { THEMES, LANGUAGES } from './themes';
import './style.css';

class CodeSnapApp {
  private preview: CodePreview;

  // UI Elements
  private codeInput!: HTMLTextAreaElement;
  private languageSelect!: HTMLSelectElement;
  private themeSelect!: HTMLSelectElement;
  private bgTypeSelect!: HTMLSelectElement;
  private bgColor1!: HTMLInputElement;
  private bgColor2!: HTMLInputElement;
  private bgColor3!: HTMLInputElement;
  private bgSolid!: HTMLInputElement;
  private gradientRow!: HTMLElement;
  private solidRow!: HTMLElement;
  private carbonRow!: HTMLElement;
  private windowControlsToggle!: HTMLInputElement;
  private fontSizeRange!: HTMLInputElement;
  private fontSizeVal!: HTMLSpanElement;
  private lineNumbersToggle!: HTMLInputElement;
  private paddingRange!: HTMLInputElement;
  private paddingVal!: HTMLSpanElement;
  private radiusRange!: HTMLInputElement;
  private radiusVal!: HTMLSpanElement;
  private exportBtn!: HTMLButtonElement;
  private previewWrapper!: HTMLElement;

  constructor() {
    this.preview = new CodePreview();
    this.cacheElements();
    this.setupControls();
    this.setupCodeInput();
    this.updateRangeDisplays();
  }

  private cacheElements(): void {
    this.codeInput = document.getElementById('codeInput') as HTMLTextAreaElement;
    this.languageSelect = document.getElementById('languageSelect') as HTMLSelectElement;
    this.themeSelect = document.getElementById('themeSelect') as HTMLSelectElement;
    this.bgTypeSelect = document.getElementById('bgTypeSelect') as HTMLSelectElement;
    this.bgColor1 = document.getElementById('bgColor1') as HTMLInputElement;
    this.bgColor2 = document.getElementById('bgColor2') as HTMLInputElement;
    this.bgColor3 = document.getElementById('bgColor3') as HTMLInputElement;
    this.bgSolid = document.getElementById('bgSolid') as HTMLInputElement;
    this.gradientRow = document.getElementById('gradientRow') as HTMLElement;
    this.solidRow = document.getElementById('solidRow') as HTMLElement;
    this.carbonRow = document.getElementById('carbonRow') as HTMLElement;
    this.windowControlsToggle = document.getElementById('windowControlsToggle') as HTMLInputElement;
    this.fontSizeRange = document.getElementById('fontSizeRange') as HTMLInputElement;
    this.fontSizeVal = document.getElementById('fontSizeVal') as HTMLSpanElement;
    this.lineNumbersToggle = document.getElementById('lineNumbersToggle') as HTMLInputElement;
    this.paddingRange = document.getElementById('paddingRange') as HTMLInputElement;
    this.paddingVal = document.getElementById('paddingVal') as HTMLSpanElement;
    this.radiusRange = document.getElementById('radiusRange') as HTMLInputElement;
    this.radiusVal = document.getElementById('radiusVal') as HTMLSpanElement;
    this.exportBtn = document.getElementById('exportBtn') as HTMLButtonElement;
    this.previewWrapper = document.getElementById('previewWrapper') as HTMLElement;
  }

  private setupControls(): void {
    // Language
    this.languageSelect.addEventListener('change', () => {
      this.preview.setLanguage(this.languageSelect.value);
    });

    // Theme
    this.themeSelect.addEventListener('change', () => {
      this.preview.setTheme(this.themeSelect.value);
    });

    // Background type
    this.bgTypeSelect.addEventListener('change', () => {
      const type = this.bgTypeSelect.value as 'gradient' | 'solid' | 'carbon';
      this.gradientRow.style.display = type === 'gradient' ? 'flex' : 'none';
      this.solidRow.style.display = type === 'solid' ? 'flex' : 'none';
      this.carbonRow.style.display = type === 'carbon' ? 'flex' : 'none';
      this.updateBgColors();
      this.preview.setBgType(type);
    });

    // Background colors
    this.bgColor1.addEventListener('input', () => this.updateBgColors());
    this.bgColor2.addEventListener('input', () => this.updateBgColors());
    this.bgColor3.addEventListener('input', () => this.updateBgColors());
    this.bgSolid.addEventListener('input', () => {
      this.preview.setBgColors([this.bgSolid.value]);
    });

    // Window controls toggle
    this.windowControlsToggle.addEventListener('change', () => {
      this.preview.setWindowChrome(this.windowControlsToggle.checked);
    });

    // Font size
    this.fontSizeRange.addEventListener('input', () => {
      const val = parseInt(this.fontSizeRange.value);
      this.fontSizeVal.textContent = `${val}px`;
      this.preview.setFontSize(val);
    });

    // Line numbers
    this.lineNumbersToggle.addEventListener('change', () => {
      this.preview.setLineNumbers(this.lineNumbersToggle.checked);
    });

    // Padding
    this.paddingRange.addEventListener('input', () => {
      const val = parseInt(this.paddingRange.value);
      this.paddingVal.textContent = `${val}px`;
      this.preview.setPadding(val);
    });

    // Border radius
    this.radiusRange.addEventListener('input', () => {
      const val = parseInt(this.radiusRange.value);
      this.radiusVal.textContent = `${val}px`;
      this.preview.setBorderRadius(val);
    });

    // Export
    this.exportBtn.addEventListener('click', () => {
      const frame = document.getElementById('screenshotFrame') as HTMLElement;
      if (frame) {
        exportFrame(frame);
      }
    });

    // Focus code input on keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        this.codeInput.focus();
      }
    });
  }

  private updateBgColors(): void {
    const type = this.bgTypeSelect.value;
    if (type === 'gradient') {
      const colors = [this.bgColor1.value, this.bgColor2.value, this.bgColor3.value];
      this.preview.setBgColors(colors);
    } else if (type === 'carbon') {
      const colors = [this.bgColor1.value, this.bgColor2.value];
      this.preview.setBgColors(colors);
    }
  }

  private setupCodeInput(): void {
    // Debounced update on input
    let timeout: number | null = null;
    this.codeInput.addEventListener('input', () => {
      if (timeout) clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        this.preview.setCode(this.codeInput.value);
      }, 150);
    });

    // Also update on blur in case
    this.codeInput.addEventListener('blur', () => {
      this.preview.setCode(this.codeInput.value);
    });

    // Tab support in textarea
    this.codeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.codeInput.selectionStart;
        const end = this.codeInput.selectionEnd;
        this.codeInput.value = this.codeInput.value.substring(0, start) + '  ' + this.codeInput.value.substring(end);
        this.codeInput.selectionStart = this.codeInput.selectionEnd = start + 2;
        // Trigger update
        this.preview.setCode(this.codeInput.value);
      }
    });
  }

  private updateRangeDisplays(): void {
    // Set initial values
    this.fontSizeVal.textContent = `${this.fontSizeRange.value}px`;
    this.paddingVal.textContent = `${this.paddingRange.value}px`;
    this.radiusVal.textContent = `${this.radiusRange.value}px`;
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new CodeSnapApp();
});
