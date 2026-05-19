import Phaser from 'phaser'
import { classroomDialogue } from '../../data/dialogues'
import { courseTitle, courseUnits } from '../../data/courseTopics'
import { useGameStore } from '../../store/useGameStore'

export class ClassroomScene extends Phaser.Scene {
  private boardFocused = false

  constructor() {
    super('ClassroomScene')
  }

  create() {
    const { width, height } = this.scale
    const graphics = this.add.graphics()

    graphics.fillStyle(0xefe4d4, 1)
    graphics.fillRect(0, 0, width, height)
    graphics.fillStyle(0xd2b48c, 1)
    graphics.fillRect(0, height * 0.7, width, height * 0.3)
    graphics.fillStyle(0xf8f2ea, 1)
    graphics.fillRect(0, 0, width, 110)

    this.drawWindow(graphics, 36, 34, 220, 130)
    this.drawWindow(graphics, width - 256, 34, 220, 130)

    const board = graphics.fillStyle(0x174236, 1).fillRoundedRect(width * 0.22, 76, width * 0.56, 230, 16)
    graphics.lineStyle(10, 0x7b4a23, 1)
    graphics.strokeRoundedRect(width * 0.22, 76, width * 0.56, 230, 16)

    this.add
      .text(width / 2, 104, courseTitle, {
        fontFamily: 'Arial',
        fontSize: '26px',
        color: '#fff4d8',
        fontStyle: 'bold',
      })
      .setOrigin(0.5, 0)

    let boardY = 148
    courseUnits.forEach((unit) => {
      this.add.text(width * 0.25, boardY, unit.title, {
        fontFamily: 'Arial',
        fontSize: '16px',
        color: '#ffe8a8',
        fontStyle: 'bold',
      })
      boardY += 24
      unit.topics.forEach((topic) => {
        this.add.text(width * 0.27, boardY, topic, {
          fontFamily: 'Arial',
          fontSize: '13px',
          color: '#f5f0e6',
          wordWrap: { width: width * 0.48 },
        })
        boardY += 18
      })
      boardY += 10
    })

    this.drawProfessor(graphics, width * 0.16, 360)
    this.drawDeskRow(graphics, width * 0.16, height * 0.52, 4, false)
    this.drawDeskRow(graphics, width * 0.14, height * 0.68, 4, true)

    this.add.text(width * 0.83, height * 0.24, 'Aula 302', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#6c5238',
      fontStyle: 'bold',
    })

    board.setDepth(0)
    useGameStore.getState().openDialogue(classroomDialogue)
  }

  update() {
    const state = useGameStore.getState()

    if (state.phase === 'market') {
      this.scene.start('MarketScene')
      return
    }

    if (state.boardFocused && !this.boardFocused) {
      this.boardFocused = true
      this.cameras.main.pan(this.scale.width / 2, 188, 900, 'Sine.easeInOut')
      this.cameras.main.zoomTo(1.55, 900, 'Sine.easeInOut')
    }
  }

  private drawWindow(graphics: Phaser.GameObjects.Graphics, x: number, y: number, width: number, height: number) {
    graphics.fillStyle(0xbfe4ff, 1)
    graphics.fillRoundedRect(x, y, width, height, 12)
    graphics.fillStyle(0xffffff, 0.34)
    graphics.fillRect(x + width / 2 - 4, y, 8, height)
    graphics.fillRect(x, y + height / 2 - 4, width, 8)
  }

  private drawProfessor(graphics: Phaser.GameObjects.Graphics, x: number, y: number) {
    graphics.fillStyle(0x2f4359, 1)
    graphics.fillRoundedRect(x - 30, y - 72, 60, 92, 18)
    graphics.fillStyle(0xf0c8a0, 1)
    graphics.fillCircle(x, y - 100, 24)
    graphics.fillStyle(0x26313d, 1)
    graphics.fillRect(x - 22, y + 18, 18, 64)
    graphics.fillRect(x + 4, y + 18, 18, 64)
    graphics.fillStyle(0xffffff, 1)
    graphics.fillRect(x + 28, y - 48, 42, 8)
  }

  private drawDeskRow(
    graphics: Phaser.GameObjects.Graphics,
    startX: number,
    y: number,
    count: number,
    playerRow: boolean,
  ) {
    for (let index = 0; index < count; index += 1) {
      const x = startX + index * 210
      graphics.fillStyle(0x8a5a2c, 1)
      graphics.fillRoundedRect(x, y, 132, 28, 8)
      graphics.fillStyle(0x4d3320, 1)
      graphics.fillRect(x + 12, y + 26, 10, 56)
      graphics.fillRect(x + 110, y + 26, 10, 56)
      this.drawStudent(graphics, x + 66, y - 18, playerRow && index === 3)
    }
  }

  private drawStudent(graphics: Phaser.GameObjects.Graphics, x: number, y: number, isPlayer: boolean) {
    graphics.fillStyle(isPlayer ? 0xff8a3d : 0x556b7a, 1)
    graphics.fillRoundedRect(x - 24, y - 4, 48, 46, 14)
    graphics.fillStyle(isPlayer ? 0xf2c5a0 : 0xe9bb92, 1)
    graphics.fillCircle(x, y - 24, 18)
    graphics.fillStyle(isPlayer ? 0x2c1c14 : 0x3f2f28, 1)
    graphics.fillRect(x - 20, y - 42, 40, 12)
  }
}
