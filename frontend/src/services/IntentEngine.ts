// A simple regex-based intent engine
// For production, this could be a small ML model or a more robust parser.

export type AppIntent =
  | { intent: 'ADD_ITEM'; quantity: number; itemName: string; unit: string }
  | { intent: 'CHECK_STOCK'; itemName: string }
  | { intent: 'SHOW_REPORT'; period: 'daily' | 'weekly' | 'monthly' }
  | { intent: 'NAVIGATE'; screen: 'Inventory' | 'Reports' | 'AddItem' }
  | { intent: 'UNKNOWN'; transcript: string };

const ADD_REGEX = /add|dal|daal|rakho| रखो ([\d\.]+)\s(.*)/i;
const CHECK_REGEX = /how many|stock|check|kitna| है (.*)/i;
const REPORT_REGEX = /(daily|weekly|monthly) report/i;
const NAV_REGEX = /open|show me|jao (inventory|reports|add item)/i;

export class IntentEngine {
  public static parse(transcript: string): AppIntent {
    transcript = transcript.toLowerCase();

    // Try Add Item
    let match = transcript.match(ADD_REGEX);
    if (match && match[1] && match[2]) {
      const quantity = parseFloat(match[1]);
      const [itemName, unit] = this.parseItemAndUnit(match[2]);
      return { intent: 'ADD_ITEM', quantity, itemName, unit };
    }

    // Try Check Stock
    match = transcript.match(CHECK_REGEX);
    if (match && match[1]) {
      return { intent: 'CHECK_STOCK', itemName: match[1].trim() };
    }

    // Try Show Report
    match = transcript.match(REPORT_REGEX);
    if (match && match[1]) {
      return {
        intent: 'SHOW_REPORT',
        period: match[1] as 'daily' | 'weekly' | 'monthly',
      };
    }
    
    // ... more regex rules

    return { intent: 'UNKNOWN', transcript };
  }

  private static parseItemAndUnit(name: string): [string, string] {
    // Simple parser
    const parts = name.split(' ');
    const commonUnits = ['kg', 'kilo', 'packets', 'packet', 'litre', 'bottle'];
    if (commonUnits.includes(parts[1])) {
      return [parts.slice(2).join(' '), parts[1]];
    }
    return [name.trim(), 'units']; // Default unit
  }
}