import { MenuItem, TextField } from '@mui/material';
import {
  FormatControls,
  OptionsEditorColumn,
  OptionsEditorGrid,
  OptionsEditorGroup,
  ThresholdsEditor,
} from '@perses-dev/components';
import type { OptionsEditorProps } from '@perses-dev/plugin-system';
import type { ReactElement } from 'react';

import type { LatestScale, PulzrLatestPanelOptions } from './pulzr-latest-panel-types';

const num = (text: string): number | undefined => (text === '' || Number.isNaN(Number(text)) ? undefined : Number(text));

export function PulzrLatestPanelSettingsEditor({
  value,
  onChange,
}: OptionsEditorProps<PulzrLatestPanelOptions>): ReactElement {
  return (
    <OptionsEditorGrid>
      <OptionsEditorColumn>
        <OptionsEditorGroup title="Values">
          <FormatControls
            value={value.format ?? { unit: 'decimal' }}
            onChange={(format) => onChange({ ...value, format })}
          />
          <TextField
            size="small"
            type="number"
            label="Stale after (seconds)"
            value={value.staleAfter ?? ''}
            onChange={(e) =>
              onChange({ ...value, staleAfter: e.target.value === '' ? undefined : Number(e.target.value) })
            }
          />
        </OptionsEditorGroup>
      </OptionsEditorColumn>
      <OptionsEditorColumn>
        <OptionsEditorGroup title="Layout">
          <TextField
            select
            size="small"
            label="Draw as"
            value={value.scale ? value.scale.mark ?? 'bar' : 'figures'}
            onChange={(e) =>
              onChange({
                ...value,
                scale: e.target.value === 'figures' ? undefined : { ...value.scale, mark: e.target.value as LatestScale['mark'] },
              })
            }
          >
            <MenuItem value="figures">Figures</MenuItem>
            <MenuItem value="bar">Scale, bars</MenuItem>
            <MenuItem value="dot">Scale, dots</MenuItem>
          </TextField>
          {value.scale && (['min', 'max', 'target'] as const).map((key) => (
            <TextField
              key={key}
              size="small"
              type="number"
              label={{ min: 'Axis from', max: 'Axis to', target: 'Target' }[key]}
              value={value.scale?.[key] ?? ''}
              onChange={(e) => onChange({ ...value, scale: { ...value.scale, [key]: num(e.target.value) } })}
            />
          ))}
        </OptionsEditorGroup>
        <ThresholdsEditor
          hideDefault
          disablePercentMode
          thresholds={value.thresholds}
          onChange={(thresholds) => onChange({ ...value, thresholds })}
        />
      </OptionsEditorColumn>
    </OptionsEditorGrid>
  );
}
