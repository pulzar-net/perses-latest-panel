# Latest values panel for Perses

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/pulzar-net/perses-latest-panel/releases/latest/download/preview-dark.png">
  <img alt="The PulzrLatestPanel: the latest temperature and humidity of three cold rooms, one greyed as stale" src="https://github.com/pulzar-net/perses-latest-panel/releases/latest/download/preview-light.png">
</picture>

`PulzrLatestPanel` shows each series' current value, how long ago it was read ("just now", "5 minutes ago"), and greys a value read longer ago than `staleAfter` seconds. One tile per series, laid out to fit.

```yaml
kind: Panel
spec:
  plugin:
    kind: PulzrLatestPanel
    spec:
      format: { unit: decimal, decimalPlaces: 1 }
      formats:
        cham.rh: { unit: percent, decimalPlaces: 0 }
      labels:
        cham.t: Chamber
        cham.rh: Chamber RH
      staleAfter: 900
```

- `format` is Perses's unit and decimals; `formats` overrides it by series name.
- `thresholds` color a value by the highest step it reaches.
- `labels` rename series.
- `units` put a unit after a series' value, by series name. A milli unit (`mV`, `mA`, `mW`, `mWh`) at a thousand or more reads in its whole unit to two places, the value as sent under it: 3548 mV is **3.55 V**, `3,548 mV`.
- `notes` put a word under a series' value in place of when it was read: its channel, "Internal".

It works with any time series datasource: each series' last value and its time. The query runs in instant mode, and a datasource's `metadata.latest` (`{value, time}` by series name) wins where present, as the [Pulzr Net datasource](https://github.com/pulzar-net/perses-pulzr-datasource) gives it, reaching back past the dashboard's range. Series labelled `band` are left out.

## Scale

With `scale`, the series are channels of one quantity on a shared axis rather than figures: a chamber's temperatures with their setpoint, a field's moisture by depth. `mark: bar` fills from the axis' start; `dot` marks the value alone, for a quantity with no meaningful zero. `target` draws a line across every channel and `band` shades where it should stay; `targetSeries` and `bandSeries` take them from series instead (a setpoint the device reports), which are then not drawn as channels. `min` and `max` fix the axis; `unit` follows each value. A series with no value is listed under the scale. It is [@pulzr/ui](https://github.com/pulzar-net/pulzr-ui)'s channel scale, the part a Pulzr device page draws, in the dashboard theme's colors.

```yaml
plugin:
  kind: PulzrLatestPanel
  spec:
    format: { unit: decimal, decimalPlaces: 1 }
    scale: { mark: dot, min: 15, max: 40, target: 35 }
```

## Install

Put the archive (`PulzrLatestPanel-<version>.tar.gz`, from the releases) in a folder listed in the Perses server's `plugin.archive_paths`, or `npm install @pulzr/perses-latest-panel` to embed it.

## Development

```bash
npm install
npm test
percli plugin test-schemas
npm run build
percli plugin build
```

### Releasing

Set the new version in `package.json` and commit. Write the release notes
in `notes.md`, then tag with them as the tag's message and push it:

```bash
git tag -a v0.2.0 --cleanup=whitespace -F notes.md && git push origin v0.2.0
```

The tag's message is the GitHub release's notes; with none, the workflow
falls back to GitHub's generated notes, and fails if those are empty too.

The Release workflow tests and builds, publishes the package to npm with provenance, and attaches the Perses plugin archive and the npm tarball to a GitHub release.

## License

Apache 2.0
