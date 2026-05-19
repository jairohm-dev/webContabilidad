import Phaser from 'phaser'
import { marketDialogue } from '../../data/dialogues'
import { useGameStore } from '../../store/useGameStore'

export class MarketScene extends Phaser.Scene {
  private dialogueOpened = false

  constructor() {
    super('MarketScene')
  }

  create() {
    const { width, height } = this.scale
    const graphics = this.add.graphics()

    graphics.fillStyle(0xf2dfbf, 1)
    graphics.fillRect(0, 0, width, height)
    graphics.fillStyle(0xc98d52, 1)
    graphics.fillRect(0, height * 0.72, width, height * 0.28)

    this.drawShelf(graphics, 60, 130, 250, 320)
    this.drawShelf(graphics, width - 310, 130, 250, 320)
    this.drawCounter(graphics, width * 0.46, height * 0.58)
    this.drawOwner(graphics, width * 0.6, height * 0.58)
    this.drawStudent(graphics, width * 0.28, height * 0.64)
    this.drawCustomer(graphics, width * 0.84, height * 0.66)

    this.add.text(width / 2, 42, 'Misión 1 · Bodega del barrio', {
      fontFamily: 'Arial',
      fontSize: '28px',
      color: '#5b341b',
      fontStyle: 'bold',
    }).setOrigin(0.5, 0)

    this.time.delayedCall(180, () => {
      useGameStore.getState().openDialogue(marketDialogue)
      this.dialogueOpened = true
    })
  }

  update() {
    const state = useGameStore.getState()
    if (state.phase === 'company') {
      this.scene.start('CompanyScene')
      return
    }

    if (this.dialogueOpened && !state.dialogueVisible && !state.quizOpen && state.answeredQuestions === 0) {
      useGameStore.getState().setQuizOpen(true)
    }
  }

  private drawShelf(graphics: Phaser.GameObjects.Graphics, x: number, y: number, width: number, height: number) {
    graphics.fillStyle(0x835126, 1)
    graphics.fillRoundedRect(x, y, width, height, 10)
    graphics.fillStyle(0x6d431f, 1)
    for (let index = 1; index <= 3; index += 1) {
      graphics.fillRect(x + 12, y + index * 72, width - 24, 8)
    }

    const colors = [0xd65745, 0xe5b94d, 0x5fa864, 0x5b8fd8]
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        graphics.fillStyle(colors[(row + col) % colors.length], 1)
        graphics.fillRoundedRect(x + 24 + col * 48, y + 18 + row * 72, 28, 34, 5)
      }
    }
  }

  private drawCounter(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0x8a5729, 1)
    graphics.fillRoundedRect(x - 120, y, 240, 92, 12)
    graphics.fillStyle(0x3f2a18, 1)
    graphics.fillRoundedRect(x + 42, y - 40, 68, 38, 8)
  }

  private drawOwner(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0x24546a, 1)
    graphics.fillRoundedRect(x - 30, y - 110, 60, 90, 16)
    graphics.fillStyle(0xeab28b, 1)
    graphics.fillCircle(x, y - 136, 22)
  }

  private drawStudent(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0xff8a3d, 1)
    graphics.fillRoundedRect(x - 28, y - 92, 56, 76, 18)
    graphics.fillStyle(0xf2c5a0, 1)
    graphics.fillCircle(x, y - 118, 22)
  }

  private drawCustomer(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0x6a4c93, 1)
    graphics.fillRoundedRect(x - 24, y - 86, 48, 72, 16)
    graphics.fillStyle(0xdca77f, 1)
    graphics.fillCircle(x, y - 110, 20)
  }
}
