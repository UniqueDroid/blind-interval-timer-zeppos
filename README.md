# Blind Interval Timer

A haptic-only workout interval timer for the **Amazfit Bip Max** (Zepp OS, device code `PikeW`, square display). Work/rest rounds signaled by vibration, with a "stealth" full-screen blackout mode for zero visual distraction.

## Status (20.08.2026)

First build compiles clean. Not yet installed on a real device.

## About the source

Same pattern as the rest of this batch: `@zeppos/ui`/`@zeppos/sensor` → `@zos/*`, `setPageBrightScreen({time})` → `setPageBrightTime({brightTime})` (milliseconds), `Vibrator.setMode(<number>)` → `start({mode: VIBRATOR_SCENE_*})`. There's no "double/triple pulse" vibration API - the original design's short/double/triple/long distinction is approximated with different `VIBRATOR_SCENE_*` intensity levels instead. Emoji stripped from all button/title text (known to throw off centering on this device). Built on the `@zeppos/zml` BasePage architecture with `getDeviceInfo()` for layout width/height (never hardcoded - see the other projects' READMEs for why that matters here).

## Building

```
npm install
zeus build
```

## Not implemented yet

- Real-device verification.
- App Store submission (placeholder `appId` 1004422).
