import type { FormatOptions } from '@perses-dev/components';
import { formatValue } from '@perses-dev/components';

/** A value as a figure: its number, the unit beside it, and a line under it. */
export interface Figure {
  text: string;
  unit?: string;
  /** The value as sent, when the figure reads it in a larger unit. */
  sent?: string;
}

// Milli units a device sends that read better whole past a thousand: a cell's
// 3548 mV is 3.55 V. Not mG or mm, which stay as they are measured.
const MILLI = /^m(V|A|W|Wh)$/;

/**
 * A value in its unit. A milli unit at a thousand or more reads in its whole
 * unit to two places, with the value as sent under it.
 */
export function figureOf(value: number, format: FormatOptions | undefined, unit: string | undefined): Figure {
  const whole = unit?.match(MILLI);
  if (unit && whole && Math.abs(value) >= 1000) {
    return {
      text: formatValue(value / 1000, { unit: 'decimal', decimalPlaces: 2, shortValues: false }),
      unit: whole[1],
      sent: `${formatValue(value, { unit: 'decimal', decimalPlaces: 0, shortValues: false })} ${unit}`,
    };
  }
  return { text: formatValue(value, format), unit };
}
