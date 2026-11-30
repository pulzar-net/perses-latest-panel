import { Box, Stack, Typography, useTheme } from '@mui/material';
import { formatValue } from '@perses-dev/components';
import { useTimeRange } from '@perses-dev/plugin-system';
import { formatDistanceStrict } from 'date-fns';
import { ChannelScale, paletteVars } from '@pulzr/ui';
import type { ReactElement } from 'react';

import { currentOf } from './current';
import { hostPalette } from './palette';
import type { PulzrLatestPanelProps } from './pulzr-latest-panel-types';
import { thresholdColor } from './threshold';
import { figureOf } from './unit';

/** "just now" inside a minute, otherwise "5 minutes ago". */
function ago(time: number, at: number): string {
  return at - time < 60_000 ? 'just now' : `${formatDistanceStrict(time, at)} ago`;
}

export function PulzrLatestPanelComponent({ queryResults, spec }: PulzrLatestPanelProps): ReactElement {
  const theme = useTheme();
  // The dashboard's now, which moves when it refreshes.
  const at = useTimeRange().absoluteTimeRange.end.getTime();
  const rows = queryResults.flatMap((result) => currentOf(result.data));

  if (rows.length === 0) {
    return (
      <Stack height="100%" alignItems="center" justifyContent="center">
        <Typography color="text.secondary">No data</Typography>
      </Stack>
    );
  }

  if (spec.scale) {
    // Channels of one quantity on one axis: the channel scale a device's own
    // page draws, in the board's colors.
    const { scale } = spec;
    const unitless = spec.format ?? { unit: 'decimal' as const };
    // Series that say where it should be are the line and the band, not channels.
    const latest = (name: string | undefined): number | undefined => rows.find((r) => r.name === name)?.value ?? undefined;
    const target = scale.target ?? latest(scale.targetSeries) ?? undefined;
    const low = latest(scale.bandSeries?.[0]);
    const high = latest(scale.bandSeries?.[1]);
    const band: [number, number] | undefined = scale.band ?? (low !== undefined && high !== undefined ? [low, high] : undefined);
    const marks = new Set([scale.targetSeries, ...(scale.bandSeries ?? [])].filter(Boolean));
    const suffix = (text: string): string => (scale.unit ? `${text} ${scale.unit}` : text);
    return (
      <Box height="100%" px={2} py={1} sx={{ overflowY: 'auto' }} style={paletteVars(hostPalette(theme))}>
        <ChannelScale
          mark={scale.mark ?? 'bar'}
          min={scale.min}
          max={scale.max}
          unit={scale.unit}
          target={target}
          band={band}
          targetLabel={target === undefined ? undefined : `${spec.labels?.[scale.targetSeries ?? ''] ?? 'Target'} ${suffix(formatValue(target, unitless))}`}
          bandLabel={band ? `${suffix(`${formatValue(band[0], unitless)}–${formatValue(band[1], unitless)}`)}` : undefined}
          readings={rows.filter((now) => !marks.has(now.name)).map((now) => ({
            label: spec.labels?.[now.name] ?? now.name,
            value: now.value,
            text: now.value === null ? undefined : suffix(formatValue(now.value, spec.formats?.[now.name] ?? spec.format)),
            stale: spec.staleAfter !== undefined && at - now.time > spec.staleAfter * 1000,
            title: ago(now.time, at),
          }))}
        />
      </Box>
    );
  }

  // Figures: a label, the value with its unit beside it, and under it the
  // value as sent, a note, or when it was read.
  return (
    <Box
      sx={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        alignContent: 'start',
        gap: 2,
        px: 2,
        py: 1,
        overflowY: 'auto',
      }}
    >
      {rows.map((now) => {
        const stale = spec.staleAfter !== undefined && at - now.time > spec.staleAfter * 1000;
        const figure = now.value === null ? null : figureOf(now.value, spec.formats?.[now.name] ?? spec.format, spec.units?.[now.name]);
        return (
          <Stack key={now.name} spacing={0.25} sx={{ opacity: stale ? 0.5 : 1, minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600} noWrap>
              {spec.labels?.[now.name] ?? now.name}
            </Typography>
            <Typography
              sx={{ fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}
              color={
                now.value === null
                  ? 'text.secondary'
                  : thresholdColor(now.value, spec.thresholds, theme.palette.text.primary)
              }
              noWrap
            >
              {figure ? figure.text : '–'}
              {figure?.unit && (
                <Box component="span" sx={{ ml: 0.5, fontSize: '0.75rem', fontWeight: 500, letterSpacing: 0, color: 'text.secondary' }}>
                  {figure.unit}
                </Box>
              )}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {figure?.sent ?? spec.notes?.[now.name] ?? ago(now.time, at)}
            </Typography>
          </Stack>
        );
      })}
    </Box>
  );
}
