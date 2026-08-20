import ui from '@zos/ui'
import {
  TITLE_STYLE,
  TIME_STYLE,
  ROUND_STYLE,
  BTN_CONTROL_STYLE,
  BTN_DIM_STYLE,
  DIM_OVERLAY_STYLE,
} from './index.style'

export const layout = {
  refs: {},

  render(vm) {
    this.refs.title = ui.createWidget(ui.widget.TEXT, { ...TITLE_STYLE })
    this.refs.time = ui.createWidget(ui.widget.TEXT, { ...TIME_STYLE })
    this.refs.round = ui.createWidget(ui.widget.TEXT, { ...ROUND_STYLE })

    this.refs.btnControl = ui.createWidget(ui.widget.BUTTON, {
      ...BTN_CONTROL_STYLE,
      click_func: () => vm.handleControlClick(),
    })
    this.refs.btnDim = ui.createWidget(ui.widget.BUTTON, {
      ...BTN_DIM_STYLE,
      click_func: () => vm.toggleStealthMode(),
    })

    // Overlay als letztes Widget erzeugt, liegt also ueber allem
    // anderen - so deckt es beim Einblenden zuverlaessig die ganze
    // Seite ab, auch die Buttons darunter.
    this.refs.dimOverlay = ui.createWidget(ui.widget.FILL_RECT, { ...DIM_OVERLAY_STYLE })
    this.refs.dimOverlay.addEventListener(ui.event.CLICK_DOWN, () => vm.toggleStealthMode())
  },

  setTitle(text) {
    this.refs.title.setProperty(ui.prop.TEXT, text)
  },

  setTime(text, color) {
    this.refs.time.setProperty(ui.prop.MORE, color ? { text, color } : { text })
  },

  setRound(text) {
    this.refs.round.setProperty(ui.prop.TEXT, text)
  },

  setControlButton(text, normalColor) {
    this.refs.btnControl.setProperty(ui.prop.MORE, {
      text,
      normal_color: normalColor,
    })
  },

  setDimmed(isDimmed) {
    this.refs.dimOverlay.setProperty(ui.prop.MORE, {
      x: isDimmed ? 0 : -DIM_OVERLAY_STYLE.w,
    })
  },
}
