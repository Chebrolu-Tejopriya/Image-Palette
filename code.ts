// // This plugin will open a window to prompt the user to enter a number, and
// // it will then create that many rectangles on the screen.

// // This file holds the main code for plugins. Code in this file has access to
// // the *figma document* via the figma global object.
// // You can access browser APIs in the <script> tag inside "ui.html" which has a
// // full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// // This shows the HTML page in "ui.html".
// figma.showUI(__html__);

// // Calls to "parent.postMessage" from within the HTML page will trigger this
// // callback. The callback will be passed the "pluginMessage" property of the
// // posted message.
// figma.ui.onmessage =  (msg: {type: string, count: number}) => {
//   // One way of distinguishing between different types of messages sent from
//   // your HTML page is to use an object with a "type" property like this.
//   if (msg.type === 'create-shapes') {
//     // This plugin creates rectangles on the screen.
//     const numberOfRectangles = msg.count;

//     const nodes: SceneNode[] = [];
//     for (let i = 0; i < numberOfRectangles; i++) {
//       const rect = figma.createRectangle();
//       rect.x = i * 150;
//       rect.fills = [{ type: 'SOLID', color: { r: 1, g: 0.5, b: 0 } }];
//       figma.currentPage.appendChild(rect);
//       nodes.push(rect);
//     }
//     figma.currentPage.selection = nodes;
//     figma.viewport.scrollAndZoomIntoView(nodes);
//   }

//   // Make sure to close the plugin when you're done. Otherwise the plugin will
//   // keep running, which shows the cancel button at the bottom of the screen.
//   figma.closePlugin();
// };


// This script sets up a Figma plugin that extracts primary and secondary colors from an image
// and generates customizable color tokens. It places these tokens on the Figma canvas when clicked.

// figma.showUI(__html__, { width: 400, height: 600 });

// // Listen for messages from the UI
// type PluginMessage = {
//   type: string;
//   imageBytes?: Uint8Array;
//   numTokens?: number;
//   colors?: string[];
// };

// figma.ui.onmessage = async (msg: PluginMessage) => {
//   if (msg.type === 'analyze-image') {
//     const imageBytes = msg.imageBytes;
//     if (!imageBytes) return;

//     const imageHash = figma.createImage(imageBytes).hash;
//     const imagePaint: ImagePaint = { type: 'IMAGE', imageHash, scaleMode: 'FILL' };

//     // Use a library like Vibrant.js to extract colors
//     const colors = await extractColors(imageBytes);
//     figma.ui.postMessage({ type: 'colors-extracted', colors });
//   }

//   if (msg.type === 'create-tokens') {
//     const { colors, numTokens } = msg;
//     if (!colors || !numTokens) return;

//     const tokens = generateColorTokens(colors, numTokens);
//     figma.ui.postMessage({ type: 'tokens-generated', tokens });
//   }

//   if (msg.type === 'place-on-canvas') {
//     const { colors } = msg;
//     if (!colors) return;

//     const node = figma.createFrame();
//     node.resize(200, 200);
//     node.fills = colors.map(color => ({
//       type: 'SOLID',
//       color: hexToRgb(color),
//     }));

//     figma.currentPage.appendChild(node);
//     figma.viewport.scrollAndZoomIntoView([node]);
//   }

//   if (msg.type === 'close') {
//     figma.closePlugin();
//   }
// };

// // Utility functions
// async function extractColors(imageBytes: Uint8Array): Promise<string[]> {
//   // Placeholder: Replace with an actual library like Vibrant.js
//   return ['#ff0000', '#00ff00'];
// }

// function generateColorTokens(colors: string[], numTokens: number): string[] {
//   const tokens: string[] = [];
//   colors.forEach(color => {
//     for (let i = 1; i <= numTokens; i++) {
//       tokens.push(`${color}-${i}`);
//     }
//   });
//   return tokens;
// }

// function hexToRgb(hex: string) {
//   const bigint = parseInt(hex.replace('#', ''), 16);
//   const r = (bigint >> 16) & 255;
//   const g = (bigint >> 8) & 255;
//   const b = bigint & 255;
//   return { r: r / 255, g: g / 255, b: b / 255 };
// }
// import ColorThief from 'colorthief';

// import ColorThief from 'colorthief';

//new code

// figma.showUI(__html__, { width: 400, height: 600 });

// // State variables to store intermediate data
// let primaryColor: string = '';
// let monochromaticPalette: string[] = [];

// // Listen for messages from the UI
// figma.ui.onmessage = async (msg: { type: string; imageBytes?: Uint8Array; numTokens?: number }) => {
//   if (msg.type === 'analyze-image') {
//     const imageBytes = msg.imageBytes;
//     if (!imageBytes) {
//       figma.notify('No image data received.');
//       return;
//     }

//     figma.notify('Analyzing image...');
//     primaryColor = await extractPrimaryColor(imageBytes);

//     if (!primaryColor) {
//       figma.notify('Failed to extract primary color.');
//       return;
//     }

//     figma.notify(`Primary color extracted: ${primaryColor}`);
//     figma.ui.postMessage({ type: 'primary-color-extracted', color: primaryColor });
//   }

//   if (msg.type === 'create-tokens') {
//     const { numTokens } = msg;

//     if (!numTokens || !primaryColor) {
//       figma.notify('No primary color or token count provided.');
//       return;
//     }

//     figma.notify('Generating monochromatic palette...');
//     monochromaticPalette = generateMonochromaticPalette(primaryColor, numTokens);

//     if (monochromaticPalette.length === 0) {
//       figma.notify('Failed to generate palette.');
//       return;
//     }

//     figma.ui.postMessage({ type: 'palette-generated', palette: monochromaticPalette });
//   }

//   if (msg.type === 'place-on-canvas') {
//     if (monochromaticPalette.length === 0) {
//       figma.notify('No palette available to place on canvas.');
//       return;
//     }

//     figma.notify('Placing palette on canvas...');
//     const nodes: SceneNode[] = [];
//     const padding = 20;
//     const tokenSize = 50;

//     monochromaticPalette.forEach((color, index) => {
//       const rect = figma.createRectangle();
//       rect.resize(tokenSize, tokenSize);
//       rect.fills = [{ type: 'SOLID', color: hexToRgb(color) }];

//       // Arrange the rectangles in a row
//       rect.x = index * (tokenSize + padding);
//       rect.y = 0;

//       figma.currentPage.appendChild(rect);
//       nodes.push(rect);
//     });

//     const group = figma.group(nodes, figma.currentPage);
//     group.name = 'Monochromatic Palette';

//     // Center the palette in the viewport
//     figma.viewport.scrollAndZoomIntoView([group]);
//     figma.notify('Palette placed on canvas.');
//   }

//   if (msg.type === 'close') {
//     figma.closePlugin();
//   }
// };

// // Extract the primary color from an image (mock implementation)
// async function extractPrimaryColor(imageBytes: Uint8Array): Promise<string> {
//   // Placeholder for color extraction logic
//   return '#3498db'; // Replace with a library like Vibrant.js
// }

// // Generate a monochromatic palette
// function generateMonochromaticPalette(baseColor: string, numTokens: number): string[] {
//   const palette: string[] = [];
//   const { r, g, b } = hexToRgb(baseColor);

//   for (let i = 0; i < numTokens; i++) {
//     const factor = 1 - i * (1 / numTokens); // Gradually darken the base color
//     const adjustedColor = rgbToHex(
//       Math.round(r * factor * 255),
//       Math.round(g * factor * 255),
//       Math.round(b * factor * 255)
//     );
//     palette.push(adjustedColor);
//   }

//   return palette;
// }

// // Convert hex to RGB
// function hexToRgb(hex: string) {
//   const bigint = parseInt(hex.replace('#', ''), 16);
//   const r = (bigint >> 16) & 255;
//   const g = (bigint >> 8) & 255;
//   const b = bigint & 255;
//   return { r: r / 255, g: g / 255, b: b / 255 };
// }

// // Convert RGB to hex
// function rgbToHex(r: number, g: number, b: number): string {
//   const toHex = (n: number) => n.toString(16).padStart(2, '0');
//   return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
// }

//new code ends

// old2 starts

figma.showUI(__html__, { width: 400, height: 600 });

// State variables to store intermediate data
let primaryColor: string = '';
let monochromaticPalette: string[] = [];

// Define message types for better type safety
interface PluginMessage {
  type: string;
  primaryColor?: string;
  numTokens?: number;
}

// Listen for messages from the UI
figma.ui.onmessage = async (msg: PluginMessage) => {
  if (msg.type === 'primary-color-extracted') {
    if (!msg.primaryColor) {
      figma.notify('No primary color received.');
      return;
    }
    primaryColor = msg.primaryColor;
    figma.notify(`Primary color extracted: ${primaryColor}`);
  }

  if (msg.type === 'create-tokens') {
    const { numTokens } = msg;

    if (!numTokens || !primaryColor) {
      figma.notify('No primary color or token count provided.');
      return;
    }

    figma.notify('Generating monochromatic palette...');
    monochromaticPalette = generateMonochromaticPalette(primaryColor, numTokens);

    if (monochromaticPalette.length === 0) {
      figma.notify('Failed to generate palette.');
      return;
    }

    figma.ui.postMessage({ type: 'palette-generated', palette: monochromaticPalette });
  }

  if (msg.type === 'place-on-canvas') {
    if (monochromaticPalette.length === 0) {
      figma.notify('No palette available to place on canvas.');
      return;
    }

    figma.notify('Placing palette on canvas...');
    const nodes: SceneNode[] = [];
    const padding = 20;
    const tokenSize = 50;

    monochromaticPalette.forEach((color, index) => {
      const rect = figma.createRectangle();
      rect.resize(tokenSize, tokenSize);
      rect.fills = [{ type: 'SOLID', color: hexToRgb(color) }];

      // Arrange the rectangles in a row
      rect.x = index * (tokenSize + padding);
      rect.y = 0;

      figma.currentPage.appendChild(rect);
      nodes.push(rect);
    });

    const group = figma.group(nodes, figma.currentPage);
    group.name = 'Monochromatic Palette';

    // Center the palette in the viewport
    figma.viewport.scrollAndZoomIntoView([group]);
    figma.notify('Palette placed on canvas.');
  }

  if (msg.type === 'close') {
    figma.closePlugin();
  }
};

// Generate a monochromatic palette with improved variation
function generateMonochromaticPalette(baseColor: string, numTokens: number): string[] {
  const palette: string[] = [];
  const { h, s, l } = hexToHsl(baseColor);

  // Generate variations by adjusting lightness
  for (let i = 0; i < numTokens; i++) {
    // Create a more distributed range of lightness values
    const lightness = Math.max(0, Math.min(100, l + (50 * (i - (numTokens - 1) / 2)) / (numTokens - 1)));
    palette.push(hslToHex(h, s, lightness));
  }

  return palette;
}

// Convert hex to RGB
function hexToRgb(hex: string) {
  const bigint = parseInt(hex.replace('#', ''), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r: r / 255, g: g / 255, b: b / 255 };
}

// Convert RGB to hex
function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// Convert hex to HSL
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }

    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

// Convert HSL to hex
function hslToHex(h: number, s: number, l: number): string {
  h /= 360;
  s /= 100;
  l /= 100;
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return rgbToHex(r * 255, g * 255, b * 255);
}

// old2 ends

