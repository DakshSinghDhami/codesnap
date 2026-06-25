// ===========================
// CodeSnap — PNG Export Logic
// ===========================

import type { CodeSnapshotConfig } from './editor';

/**
 * Export the screenshot frame as a PNG image.
 * We use a canvas-based approach to render the frame exactly as displayed.
 */
export function exportAsPNG(frameElement: HTMLElement): void {
  // Get computed styles from the frame
  const rect = frameElement.getBoundingClientRect();

  // Scale factor for high-res output
  const scale = 2;

  const canvas = document.createElement('canvas');
  canvas.width = rect.width * scale;
  canvas.height = rect.height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // Draw the background
  const bg = window.getComputedStyle(frameElement).background;
  if (bg && bg !== 'none') {
    // For gradients and solid colors from computed style
    // We'll use a simpler approach: fill with the computed background color/gradient
    // Since canvas doesn't support CSS gradients directly, we need to parse or use a workaround

    // Better approach: render the HTML to an off-screen canvas via html2canvas-like method
    // But since we want zero dependencies, let's use the native approach:
    // Draw the frame by serializing the DOM to SVG and then drawing SVG to canvas
    serializeToCanvas(frameElement, canvas, ctx, scale);
  } else {
    serializeToCanvas(frameElement, canvas, ctx, scale);
  }
}

function serializeToCanvas(
  element: HTMLElement,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  scale: number
): void {
  const rect = element.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;

  try {
    // Build SVG with foreignObject to render the DOM
    const styles = extractStyles(element);
    const html = element.outerHTML;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <defs>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            ${styles}
          </style>
        </defs>
        <foreignObject width="${w}" height="${h}">
          <div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px;overflow:hidden;font-family:system-ui,-apple-system,sans-serif;">
            ${html}
          </div>
        </foreignObject>
      </svg>
    `;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);

      // Trigger download
      const link = document.createElement('a');
      link.download = 'codesnap.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.onerror = () => {
      // Fallback: simple colored export
      fallbackExport(element, canvas, ctx);
    };
    img.src = url;
  } catch {
    fallbackExport(element, canvas, ctx);
  }
}

function extractStyles(element: HTMLElement): string {
  // Collect computed styles from the element and its children
  const allElements = element.querySelectorAll('*');
  const styles: string[] = [];

  // Get styles from the frame element itself
  styles.push(styleRule(element));

  for (const el of allElements) {
    styles.push(styleRule(el as HTMLElement));
  }

  // Also include the highlight theme styles
  const themeStyle = document.getElementById('highlight-theme-style');
  if (themeStyle) {
    styles.push(themeStyle.textContent || '');
  }

  return styles.join('\n');
}

function styleRule(el: HTMLElement): string {
  const computed = window.getComputedStyle(el);
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  const className = el.className && typeof el.className === 'string'
    ? `.${el.className.trim().split(/\s+/).join('.')}`
    : '';

  // Use a unique selector approach
  const selector = `${tag}${id}${className}`;

  const props = [
    'display', 'color', 'background', 'background-color', 'background-image',
    'font-size', 'font-family', 'font-weight', 'font-style',
    'line-height', 'text-align', 'padding', 'margin',
    'border-radius', 'border', 'opacity', 'overflow',
    'width', 'height', 'min-width', 'min-height',
    'flex', 'align-items', 'justify-content', 'gap',
    'white-space', 'tab-size', 'user-select',
  ];

  const declarations = props
    .map(p => {
      const val = computed.getPropertyValue(p);
      if (!val || val === 'none' && p !== 'display') return '';
      return `  ${p}: ${val};`;
    })
    .filter(Boolean)
    .join('\n');

  if (!declarations) return '';
  return `${selector} {\n${declarations}\n}`;
}

function fallbackExport(element: HTMLElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
  const rect = element.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;

  // Simple background fill
  const bgColor = window.getComputedStyle(element).backgroundColor;
  ctx.fillStyle = bgColor || '#282a36';
  ctx.fillRect(0, 0, w, h);

  // Draw text directly (simplified)
  ctx.fillStyle = '#f8f8f2';
  ctx.font = '16px "JetBrains Mono", monospace';
  ctx.fillText('CodeSnap Export', 20, 40);

  // Trigger download
  const link = document.createElement('a');
  link.download = 'codesnap.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/**
 * Alternative export using dom-to-image approach.
 * We serialize the frame to an SVG image and render it on canvas.
 * This is a robust approach that preserves CSS styling.
 */
export function exportFrame(frameElement: HTMLElement): void {
  exportAsPNG(frameElement);
}
