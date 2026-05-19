import Phaser from 'phaser'
import { companyDialogue } from '../../data/dialogues'
import { useGameStore } from '../../store/useGameStore'

export class CompanyScene extends Phaser.Scene {
  private dialogueOpened = false

  constructor() {
    super('CompanyScene')
  }

  create() {
    const { width, height } = this.scale
    const graphics = this.add.graphics()

    graphics.fillStyle(0xeaf0f7, 1)
    graphics.fillRect(0, 0, width, height)
    graphics.fillStyle(0xc9d5e4, 1)
    graphics.fillRect(0, height * 0.74, width, height * 0.26)

    graphics.fillStyle(0x18324a, 1)
    graphics.fillRoundedRect(56, 50, width - 112, 110, 18)
    this.add.text(86, 76, 'Panel financiero', {
      fontFamily: 'Arial',
      fontSize: '28px',
      color: '#ffffff',
      fontStyle: 'bold',
    })
    this.drawChart(graphics, width - 310, 76)
    this.drawDesk(graphics, width * 0.58, height * 0.58)
    this.drawManager(graphics, width * 0.66, height * 0.58)
    this.drawStudent(graphics, width * 0.3, height * 0.66)

    this.time.delayedCall(180, () => {
      useGameStore.getState().openDialogue(companyDialogue)
      this.dialogueOpened = true
    })
  }

  update() {
    const state = useGameStore.getState()
    if (this.dialogueOpened && !state.dialogueVisible && !state.calculatorOpen && state.phase === 'company') {
      useGameStore.getState().setCalculatorOpen(true)
    }
  }

  private drawChart(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0xffffff, 0.12)
    graphics.fillRoundedRect(x, y, 220, 60, 10)
    graphics.fillStyle(0x5fd6b5, 1)
    graphics.fillRect(x + 18, y + 34, 28, 16)
    graphics.fillRect(x + 62, y + 24, 28, 26)
    graphics.fillRect(x + 106, y + 12, 28, 38)
    graphics.fillRect(x + 150, y + 4, 28, 46)
  }

  private drawDesk(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0x8b5a2b, 1)
    graphics.fillRoundedRect(x - 180, y, 360, 40, 12)
    graphics.fillStyle(0x5b3920, 1)
    graphics.fillRect(x - 150, y + 36, 16, 110)
    graphics.fillRect(x + 134, y + 36, 16, 110)
    graphics.fillStyle(0x202936, 1)
    graphics.fillRoundedRect(x - 42, y - 66, 84, 52, 8)
  }

  private drawManager(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0x314c63, 1)
    graphics.fillRoundedRect(x - 34, y - 112, 68, 92, 18)
    graphics.fillStyle(0xe0b08c, 1)
    graphics.fillCircle(x, y - 140, 24)
  }

  private drawStudent(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0xff8a3d, 1)
    graphics.fillRoundedRect(x - 28, y - 90, 56, 78, 18)
    graphics.fillStyle(0xf2c5a0, 1)
    graphics.fillCircle(x, y - 118, 22)
  }
}
