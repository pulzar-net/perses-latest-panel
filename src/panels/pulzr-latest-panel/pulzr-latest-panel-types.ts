import type { FormatOptions, ThresholdOptions } from '@perses-dev/components';
import type { PanelProps } from '@perses-dev/plugin-system';
import type { TimeSeriesData } from '@perses-dev/spec';

export interface PulzrLatestPanelOptions {
  /** Unit and decimals for every value. */
  format?: FormatOptions;
  /** Unit and decimals by series name, where they differ. */
  formats?: Record<string, FormatOptions>;
  /** Colors a value by the highest step it reaches. */
  thresholds?: ThresholdOptions;
  /** Seconds after which a value is shown as stale. */
  staleAfter?: number;
  /** Display names by series name. */
  labels?: Record<string, string>;
  /**
   * A unit after a series' value, by series name: mV, °C. A milli unit (mV,
   * mA, mW, mWh) at a thousand or more reads in its whole unit, the value as
   * sent under it.
   */
  units?: Record<string, string>;
  /** A word under a series' value in place of when it was read: its channel ("Internal"). */
  notes?: Record<string, string>;
  /**
   * Draw the series as channels of one quantity on a shared axis, with where
   * it should be, instead of as figures: a chamber's temperatures, a field's
   * moisture by depth.
   */
  scale?: LatestScale;
}

export interface LatestScale {
  /** The axis; taken from the values, target and band when not given. */
  min?: number;
  max?: number;
  /** A line across every channel: the setpoint. */
  target?: number;
  /** A shaded range on the axis: where it should stay. */
  band?: [number, number];
  /** `bar` fills from the axis' start (a level, a share); `dot` marks the value, for a quantity with no meaningful zero. */
  mark?: 'bar' | 'dot';
  /** A series that is the target rather than a channel: its latest value is the line. */
  targetSeries?: string;
  /** Two series, low and high, whose latest values are the band. */
  bandSeries?: [string, string];
  /** After each value and the axis' last tick: "°C". */
  unit?: string;
}

export type PulzrLatestPanelProps = PanelProps<PulzrLatestPanelOptions, TimeSeriesData>;
