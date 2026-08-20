import { getDeviceInfo } from '@zos/device'
import { px } from '@zos/utils'
import ui from '@zos/ui'

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = getDeviceInfo()

const M = 30
const FULL_W = DEVICE_WIDTH - M * 2

export const COLOR = {
  dim: 0x888888,
  cyan: 0x00e5ff,
  green: 0x00ff66,
  amber: 0xffb300,
  btnIdle: 0x1e293b,
  btnActive: 0x3e1f1f,
  btnPress: 0x334155,
  btnQuiet: 0x0f172a,
  btnQuietPress: 0x1e293b,
  btnQuietText: 0x94a3b8,
  white: 0xffffff,
}

export const TITLE_STYLE = {
  x: 0,
  y: px(58),
  w: DEVICE_WIDTH,
  h: px(32),
  color: COLOR.dim,
  text_size: px(22),
  align_h: ui.align.CENTER_H,
  text: 'BLIND HAPTIC INTERVAL',
}

export const TIME_STYLE = {
  x: 0,
  y: px(104),
  w: DEVICE_WIDTH,
  h: px(120),
  color: COLOR.green,
  text_size: px(100),
  align_h: ui.align.CENTER_H,
  align_v: ui.align.CENTER_V,
  text: '00:30',
}

export const ROUND_STYLE = {
  x: 0,
  y: px(232),
  w: DEVICE_WIDTH,
  h: px(32),
  color: COLOR.cyan,
  text_size: px(24),
  align_h: ui.align.CENTER_H,
  text: 'Runde: 1 / 8',
}

export const BTN_CONTROL_STYLE = {
  x: M,
  y: 288,
  w: FULL_W,
  h: 68,
  radius: 20,
  normal_color: COLOR.btnIdle,
  press_color: COLOR.btnPress,
  color: COLOR.white,
  text_size: 24,
  text: 'Workout Starten',
}

export const BTN_DIM_STYLE = {
  x: M,
  y: 368,
  w: FULL_W,
  h: 58,
  radius: 20,
  normal_color: COLOR.btnQuiet,
  press_color: COLOR.btnQuietPress,
  color: COLOR.btnQuietText,
  text_size: 20,
  text: 'Stealth / Blind Mode',
}

// Vollflaechiges schwarzes Overlay fuer 0% Display-Ablenkung. Startet
// ausserhalb des sichtbaren Bereichs (x negativ) und wird per
// setProperty(x: 0) hereingeschoben statt neu erzeugt.
export const DIM_OVERLAY_STYLE = {
  x: -DEVICE_WIDTH,
  y: 0,
  w: DEVICE_WIDTH,
  h: DEVICE_HEIGHT,
  color: 0x000000,
}
