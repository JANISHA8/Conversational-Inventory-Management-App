import { IntentEngine } from '../src/services/IntentEngine';

describe('IntentEngine', () => {
  it('should parse an ADD_ITEM intent', () => {
    const transcript = 'add 20 packets of parle g biscuits';
    const intent = IntentEngine.parse(transcript);
    expect(intent).toEqual({
      intent: 'ADD_ITEM',
      quantity: 20,
      itemName: 'parle g biscuits',
      unit: 'packets',
    });
  });

  it('should parse a CHECK_STOCK intent', () => {
    const transcript = 'how many maggi noodles do i have';
    const intent = IntentEngine.parse(transcript);
    expect(intent.intent).toBe('CHECK_STOCK');
    // ... more assertions
  });
  
  it('should return UNKNOWN for unparsed intents', () => {
    const transcript = 'hello how are you';
    const intent = IntentEngine.parse(transcript);
    expect(intent.intent).toBe('UNKNOWN');
  });
});