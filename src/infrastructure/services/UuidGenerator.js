import { IdGenerator } from '../../application/services/IdGenerator.js';

/**
 * UUID Generator Implementation
 * Generates UUIDs for entity IDs
 */
export class UuidGenerator extends IdGenerator {
  /**
   * Generates a UUID v4
   * @returns {string} The generated UUID
   */
  generate() {
    // Simple UUID v4 implementation
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
      /[xy]/g,
      function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }
    );
  }
}