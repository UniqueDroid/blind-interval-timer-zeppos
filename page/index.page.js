import { BasePage } from '@zeppos/zml/base-page'
import { layout } from './index.layout'
import { COLOR } from './index.style'
import { Vibrator, VIBRATOR_SCENE_SHORT_LIGHT, VIBRATOR_SCENE_SHORT_MIDDLE, VIBRATOR_SCENE_SHORT_STRONG, VIBRATOR_SCENE_STRONG_REMINDER } from '@zos/sensor'
import { setPageBrightTime } from '@zos/display'

// Boilerplate-Korrekturen: @zeppos/ui/@zeppos/sensor -> @zos/*.
// setPageBrightScreen({time}) existiert nicht, real setPageBrightTime
// ({brightTime}, Millisekunden). Vibrator.setMode(<Zahl>) -> start
// ({mode: VIBRATOR_SCENE_*}) mit echten Konstanten - es gibt keine
// "N-fach-Impuls"-API, unterschiedliche Intensitaeten (kurz/doppelt/
// dreifach/lang aus dem urspruenglichen Entwurf) werden stattdessen
// durch unterschiedlich starke VIBRATOR_SCENE_*-Stufen angenaehert.

const PHASES = { IDLE: 'IDLE', WORK: 'WORK', REST: 'REST' }

Page(
  BasePage({
    state: {
      vibrator: null,
      phase: PHASES.IDLE,
      round: 1,
      maxRounds: 8,
      workSec: 30,
      restSec: 15,
      timeLeft: 30,
      intervalId: null,
      isDimmed: false,
    },

    build() {
      layout.render(this)

      try {
        setPageBrightTime({ brightTime: 45 * 60 * 1000 })
      } catch (e) {
        // kosmetisch, kein Blocker
      }

      try {
        this.state.vibrator = new Vibrator()
      } catch (e) {
        // Vibration ist rein kosmetisch, kein Blocker
      }
    },

    handleControlClick() {
      if (this.state.phase === PHASES.IDLE) {
        this.startWorkout()
      } else {
        this.resetWorkout()
      }
    },

    startWorkout() {
      this.state.phase = PHASES.WORK
      this.state.timeLeft = this.state.workSec
      this.state.round = 1
      layout.setTitle('POWER / WORK')
      layout.setTime(this.formatTime(), COLOR.green)
      layout.setRound(`Runde: ${this.state.round} / ${this.state.maxRounds}`)
      layout.setControlButton('Workout Stopp', COLOR.btnActive)

      this.vibe(VIBRATOR_SCENE_SHORT_STRONG)
      this.startLoop()
    },

    startLoop() {
      if (this.state.intervalId) clearInterval(this.state.intervalId)
      this.state.intervalId = setInterval(() => {
        this.state.timeLeft--
        layout.setTime(this.formatTime())

        if (this.state.timeLeft <= 3 && this.state.timeLeft > 0) {
          this.vibe(VIBRATOR_SCENE_SHORT_LIGHT)
        }

        if (this.state.timeLeft <= 0) {
          this.switchPhase()
        }
      }, 1000)
    },

    switchPhase() {
      if (this.state.phase === PHASES.WORK) {
        this.state.phase = PHASES.REST
        this.state.timeLeft = this.state.restSec
        layout.setTitle('PAUSE / ERHOLUNG')
        layout.setTime(this.formatTime(), COLOR.amber)
        this.vibe(VIBRATOR_SCENE_SHORT_MIDDLE)
      } else if (this.state.round < this.state.maxRounds) {
        this.state.round++
        this.state.phase = PHASES.WORK
        this.state.timeLeft = this.state.workSec
        layout.setTitle('POWER / WORK')
        layout.setTime(this.formatTime(), COLOR.green)
        layout.setRound(`Runde: ${this.state.round} / ${this.state.maxRounds}`)
        this.vibe(VIBRATOR_SCENE_SHORT_STRONG)
      } else {
        this.resetWorkout()
        layout.setTitle('FINISHED!')
        this.vibe(VIBRATOR_SCENE_STRONG_REMINDER)
      }
    },

    toggleStealthMode() {
      this.state.isDimmed = !this.state.isDimmed
      layout.setDimmed(this.state.isDimmed)
      this.vibe(VIBRATOR_SCENE_SHORT_LIGHT)
    },

    resetWorkout() {
      if (this.state.intervalId) clearInterval(this.state.intervalId)
      this.state.phase = PHASES.IDLE
      this.state.timeLeft = this.state.workSec
      this.state.round = 1
      this.state.isDimmed = false
      layout.setDimmed(false)

      layout.setTitle('BLIND HAPTIC INTERVAL')
      layout.setTime(this.formatTime(), COLOR.green)
      layout.setRound(`Runde: 1 / ${this.state.maxRounds}`)
      layout.setControlButton('Workout Starten', COLOR.btnIdle)
    },

    formatTime() {
      return `00:${String(this.state.timeLeft).padStart(2, '0')}`
    },

    vibe(mode) {
      if (!this.state.vibrator) return
      try {
        this.state.vibrator.start({ mode })
      } catch (e) {}
    },

    onDestroy() {
      if (this.state.intervalId) clearInterval(this.state.intervalId)
      if (this.state.vibrator) this.state.vibrator.stop()
    },
  }),
)
