import { figureOf } from './unit';
import { thresholdColor } from './threshold';

describe('thresholdColor', () => {
  const thresholds = {
    steps: [
      { value: 80, color: 'red' },
      { value: 50, color: 'orange' },
    ],
  };

  it('takes the highest step reached', () => {
    expect(thresholdColor(90, thresholds, 'ink')).toBe('red');
    expect(thresholdColor(60, thresholds, 'ink')).toBe('orange');
  });

  it('falls back below every step', () => {
    expect(thresholdColor(10, thresholds, 'ink')).toBe('ink');
    expect(thresholdColor(10, { ...thresholds, defaultColor: 'green' }, 'ink')).toBe('green');
  });
});

describe('figureOf', () => {
  it('reads a milli unit past a thousand whole, with the value as sent', () => {
    expect(figureOf(3548, { unit: 'decimal' }, 'mV')).toEqual({ text: '3.55', unit: 'V', sent: '3,548 mV' });
  });

  it('leaves other units and small values as they are', () => {
    expect(figureOf(-960, { unit: 'decimal', shortValues: false }, 'mG')).toEqual({ text: '-960', unit: 'mG' });
    expect(figureOf(820, { unit: 'decimal', shortValues: false }, 'mV')).toEqual({ text: '820', unit: 'mV' });
  });
});
