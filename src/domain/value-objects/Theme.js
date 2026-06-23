/**
 * Theme Value Object
 * Represents the visual theme configuration for pages
 */
export class Theme {
  constructor({
    primaryColor = '#1a73e8',
    secondaryColor = '#34a853',
    backgroundColor = '#ffffff',
    textColor = '#202124',
    fontFamily = 'system-ui, -apple-system, sans-serif',
    fontSize = '16px',
    lineHeight = '1.6',
  }) {
    // Validate colors
    if (!this.isValidColor(primaryColor)) {
      throw new Error('Invalid primary color format');
    }
    if (!this.isValidColor(secondaryColor)) {
      throw new Error('Invalid secondary color format');
    }
    if (!this.isValidColor(backgroundColor)) {
      throw new Error('Invalid background color format');
    }
    if (!this.isValidColor(textColor)) {
      throw new Error('Invalid text color format');
    }

    // Validate font size
    if (!this.isValidCSSUnit(fontSize)) {
      throw new Error('Invalid font size format');
    }

    // Set properties (immutable)
    Object.freeze(
      Object.assign(this, {
        primaryColor,
        secondaryColor,
        backgroundColor,
        textColor,
        fontFamily,
        fontSize,
        lineHeight,
      })
    );
  }

  /**
   * Validates if a string is a valid color (hex, rgb, rgba, or named color)
   */
  isValidColor(color) {
    const hexRegex = /^#([0-9A-Fa-f]{3}){1,2}$/;
    const rgbRegex = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
    const rgbaRegex =
      /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;
    const namedColors = [
      'black',
      'white',
      'red',
      'green',
      'blue',
      'yellow',
      'cyan',
      'magenta',
      'gray',
      'grey',
    ];

    return (
      hexRegex.test(color) ||
      rgbRegex.test(color) ||
      rgbaRegex.test(color) ||
      namedColors.includes(color.toLowerCase())
    );
  }

  /**
   * Validates if a string is a valid CSS unit
   */
  isValidCSSUnit(value) {
    const unitRegex = /^\d+(\.\d+)?(px|em|rem|%|vh|vw)$/;
    return unitRegex.test(value);
  }

  /**
   * Creates a CSS custom properties string
   */
  toCSSVariables() {
    return `
      --primary-color: ${this.primaryColor};
      --secondary-color: ${this.secondaryColor};
      --background-color: ${this.backgroundColor};
      --text-color: ${this.textColor};
      --font-family: ${this.fontFamily};
      --font-size: ${this.fontSize};
      --line-height: ${this.lineHeight};
    `.trim();
  }

  /**
   * Checks equality with another theme
   */
  equals(other) {
    if (!(other instanceof Theme)) {
      return false;
    }

    return (
      this.primaryColor === other.primaryColor &&
      this.secondaryColor === other.secondaryColor &&
      this.backgroundColor === other.backgroundColor &&
      this.textColor === other.textColor &&
      this.fontFamily === other.fontFamily &&
      this.fontSize === other.fontSize &&
      this.lineHeight === other.lineHeight
    );
  }

  /**
   * Creates a new theme with updated values
   */
  withUpdates(updates) {
    return new Theme({
      primaryColor: updates.primaryColor || this.primaryColor,
      secondaryColor: updates.secondaryColor || this.secondaryColor,
      backgroundColor: updates.backgroundColor || this.backgroundColor,
      textColor: updates.textColor || this.textColor,
      fontFamily: updates.fontFamily || this.fontFamily,
      fontSize: updates.fontSize || this.fontSize,
      lineHeight: updates.lineHeight || this.lineHeight,
    });
  }
}