// ===========================
// CodeSnap — Code Editor + Preview
// ===========================

import hljs from 'highlight.js';
import { THEMES, getHighlightCSS, type CodeTheme } from './themes';

export interface CodeSnapshotConfig {
  code: string;
  language: string;
  themeId: string;
  bgType: 'gradient' | 'solid' | 'carbon';
  bgColors: string[];
  fontSize: number;
  lineNumbers: boolean;
  windowChrome: boolean;
  padding: number;
  borderRadius: number;
}

export class CodePreview {
  private textarea: HTMLTextAreaElement;
  private codeDisplay: HTMLElement;
  private highlightedCode: HTMLElement;
  private screenshotFrame: HTMLElement;
  private windowChrome: HTMLElement;
  private windowTitle: HTMLElement;
  private styleEl: HTMLStyleElement;

  private config: CodeSnapshotConfig = {
    code: '',
    language: 'typescript',
    themeId: 'dracula',
    bgType: 'gradient',
    bgColors: ['#0f0c29', '#302b63', '#24243e'],
    fontSize: 16,
    lineNumbers: true,
    windowChrome: true,
    padding: 40,
    borderRadius: 12,
  };

  constructor() {
    this.textarea = document.getElementById('codeInput') as HTMLTextAreaElement;
    this.codeDisplay = document.getElementById('codeDisplay') as HTMLElement;
    this.highlightedCode = document.getElementById('highlightedCode') as HTMLElement;
    this.screenshotFrame = document.getElementById('screenshotFrame') as HTMLElement;
    this.windowChrome = document.getElementById('windowChrome') as HTMLElement;
    this.windowTitle = document.getElementById('windowTitle') as HTMLElement;

    // Inject style for highlight.js
    this.styleEl = document.createElement('style');
    this.styleEl.id = 'highlight-theme-style';
    document.head.appendChild(this.styleEl);

    this.config.code = this.textarea.value;
    this.update();
  }

  private getTheme(): CodeTheme {
    return THEMES[this.config.themeId] || THEMES['dracula'];
  }

  setCode(code: string): void {
    this.config.code = code;
    this.update();
  }

  setLanguage(lang: string): void {
    this.config.language = lang;
    this.update();
  }

  setTheme(themeId: string): void {
    this.config.themeId = themeId;
    this.applyTheme();
    this.update();
  }

  setBgType(type: 'gradient' | 'solid' | 'carbon'): void {
    this.config.bgType = type;
    this.update();
  }

  setBgColors(colors: string[]): void {
    this.config.bgColors = colors;
    this.update();
  }

  setFontSize(size: number): void {
    this.config.fontSize = size;
    this.update();
  }

  setLineNumbers(show: boolean): void {
    this.config.lineNumbers = show;
    this.update();
  }

  setWindowChrome(show: boolean): void {
    this.config.windowChrome = show;
    this.update();
  }

  setPadding(padding: number): void {
    this.config.padding = padding;
    this.update();
  }

  setBorderRadius(radius: number): void {
    this.config.borderRadius = radius;
    this.update();
  }

  getConfig(): CodeSnapshotConfig {
    return { ...this.config };
  }

  private applyTheme(): void {
    const theme = this.getTheme();
    const css = getHighlightCSS(theme);
    this.styleEl.textContent = css;
  }

  private highlight(): string {
    const { code, language } = this.config;
    if (!code.trim()) return '';

    try {
      // Check if language is valid
      const lang = hljs.getLanguage(language);
      if (lang) {
        const result = hljs.highlight(code, { language, ignoreIllegals: true });
        return result.value;
      }
      // If language not found, auto-detect
      const result = hljs.highlightAuto(code);
      return result.value;
    } catch {
      // Fallback: escape HTML
      return code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
  }

  update(): void {
    const theme = this.getTheme();
    this.applyTheme();

    const highlighted = this.highlight();
    this.highlightedCode.innerHTML = highlighted || '&nbsp;';

    // Line numbers
    if (this.config.lineNumbers) {
      const lines = this.config.code.split('\n').length;
      this.codeDisplay.classList.add('line-numbers');
      // We add line numbers via CSS counter which requires each line to be a separate element
      // Instead, let's use a data attribute approach
      this.highlightedCode.style.display = 'block';

      // For proper line numbers, we need to re-structure into individual lines
      // But for simplicity with highlight.js, we'll use the pre's counter approach
      const pre = this.codeDisplay.querySelector('pre')!;
      if (this.config.lineNumbers) {
        pre.classList.add('line-numbers');
      } else {
        pre.classList.remove('line-numbers');
      }
    } else {
      const pre = this.codeDisplay.querySelector('pre')!;
      pre.classList.remove('line-numbers');
    }

    // Window chrome visibility
    this.windowChrome.style.display = this.config.windowChrome ? 'flex' : 'none';

    // Update window title with file name based on language
    const langMap: Record<string, string> = {
      javascript: 'script.js',
      typescript: 'script.ts',
      python: 'script.py',
      html: 'index.html',
      css: 'styles.css',
      jsx: 'component.jsx',
      tsx: 'component.tsx',
      json: 'data.json',
      bash: 'script.sh',
      sql: 'query.sql',
      rust: 'main.rs',
      go: 'main.go',
      java: 'Main.java',
      cpp: 'main.cpp',
      ruby: 'script.rb',
      php: 'index.php',
    };
    const filename = langMap[this.config.language] || 'code.txt';
    this.windowTitle.textContent = `${filename} — CodeSnap`;

    // Apply background
    this.applyBackground();

    // Apply font size to code display
    const pre = this.codeDisplay.querySelector('pre')!;
    pre.style.fontSize = `${this.config.fontSize}px`;
    pre.style.padding = `0 ${this.config.padding}px ${this.config.padding}px`;

    // Border radius
    this.screenshotFrame.style.borderRadius = `${this.config.borderRadius}px`;
  }

  private applyBackground(): void {
    const theme = this.getTheme();

    switch (this.config.bgType) {
      case 'solid': {
        const color = this.config.bgColors[0] || theme.background;
        this.screenshotFrame.style.background = color;
        break;
      }
      case 'gradient': {
        const colors = this.config.bgColors.filter(Boolean);
        if (colors.length === 1) {
          this.screenshotFrame.style.background = colors[0];
        } else if (colors.length === 2) {
          this.screenshotFrame.style.background = `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
        } else {
          this.screenshotFrame.style.background = `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${colors[2]})`;
        }
        break;
      }
      case 'carbon': {
        const c1 = this.config.bgColors[0] || '#1a1a2e';
        const c2 = this.config.bgColors.length > 1 ? this.config.bgColors[1] : '#16213e';
        this.screenshotFrame.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
        break;
      }
    }

    // Full frame background
    this.screenshotFrame.style.background = this.screenshotFrame.style.background || theme.background;

    // Window chrome background
    this.windowChrome.style.background = theme.windowChrome;
    this.windowTitle.style.color = theme.windowTitle;

    // Code display background
    this.codeDisplay.style.background = theme.codeBg;

    // Text color
    this.codeDisplay.style.color = theme.textColor;

    // Update line number color via custom property
    this.codeDisplay.style.setProperty('--line-number-color', theme.lineNumbers);
  }
}
