// 五子棋游戏主入口文件
import { Gomoku } from './game.js';

class GameUI {
  constructor() {
    this.game = new Gomoku(); // 创建游戏实例
    this.blackScore = 0; // 黑棋得分
    this.whiteScore = 0; // 白棋得分
    this.initElements(); // 初始化DOM元素
    this.initBoard(); // 初始化棋盘UI
    this.bindEvents(); // 绑定事件
    this.updateUI(); // 更新UI显示
  }

  /**
   * 初始化DOM元素
   */
  initElements() {
    this.boardElement = document.getElementById('gameBoard');
    this.currentPlayerElement = document.getElementById('currentPlayer');
    this.gameStatusElement = document.getElementById('gameStatus');
    this.blackScoreElement = document.getElementById('blackScore');
    this.whiteScoreElement = document.getElementById('whiteScore');
    this.resetBtn = document.getElementById('resetBtn');
    this.modal = document.getElementById('gameOverModal');
    this.winnerMessage = document.getElementById('winnerMessage');
    this.playAgainBtn = document.getElementById('playAgainBtn');
    this.closeModalBtn = document.getElementById('closeModalBtn');
  }

  /**
   * 初始化棋盘UI - 基于交叉点的绝对定位
   */
  initBoard() {
    console.log('开始初始化交叉点棋盘UI...'); // 调试信息
    this.boardElement.innerHTML = ''; // 清空棋盘

    const spacing = 30; // 交叉点间距
    const boardSize = 450; // 棋盘尺寸
    const lineLength = 420; // 线条长度：两端各裁剪15px后，435px - 15px = 420px
    const startPos = 15; // 起点位置（第一条线的位置）
    const endPos = 435; // 终点位置（最后一条线的位置）

    let lineCount = 0; // 线条计数器
    let pointCount = 0; // 交叉点计数器

    // 第一步：创建棋盘网格线
    console.log('开始创建棋盘网格线...');

    // 创建15条横线
    for (let i = 0; i < this.game.boardSize; i++) {
      const position = startPos + i * spacing; // 15, 45, 75, ..., 435px
      const isEdgeLine = position === startPos || position === endPos; // 判断是否为边缘线条

      const horizontalLine = document.createElement('div');
      horizontalLine.className = 'board-line board-line-horizontal';
      if (isEdgeLine) {
        horizontalLine.classList.add('edge-line');
      }

      // 横线定位：左端15px，上端在position位置
      // 注意：横线是水平线，height表示线条粗细，width表示长度
      horizontalLine.style.left = `${startPos}px`;
      horizontalLine.style.top = `${position}px`;

      // 横线居中：由于线条有高度（1px或5px），需要向上偏移一半高度使其居中于position
      const lineThickness = isEdgeLine ? 5 : 1;
      horizontalLine.style.transform = `translateY(-${lineThickness / 2}px)`;

      this.boardElement.appendChild(horizontalLine);
      lineCount++;
    }

    // 创建15条竖线
    for (let i = 0; i < this.game.boardSize; i++) {
      const position = startPos + i * spacing; // 15, 45, 75, ..., 435px
      const isEdgeLine = position === startPos || position === endPos; // 判断是否为边缘线条

      const verticalLine = document.createElement('div');
      verticalLine.className = 'board-line board-line-vertical';
      if (isEdgeLine) {
        verticalLine.classList.add('edge-line');
      }

      // 竖线定位：上端15px，左端在position位置
      // 注意：竖线是垂直线，width表示线条粗细，height表示长度
      verticalLine.style.left = `${position}px`;
      verticalLine.style.top = `${startPos}px`;

      // 竖线居中：由于线条有宽度（1px或5px），需要向左偏移一半宽度使其居中于position
      const lineThickness = isEdgeLine ? 5 : 1;
      verticalLine.style.transform = `translateX(-${lineThickness / 2}px)`;

      this.boardElement.appendChild(verticalLine);
      lineCount++;
    }

    console.log(`棋盘网格线创建完成，共创建 ${lineCount} 条线（${this.game.boardSize}横${this.game.boardSize}竖）`);

    // 第二步：创建15x15的交叉点（0-14）
    for (let row = 0; row < this.game.boardSize; row++) {
      for (let col = 0; col < this.game.boardSize; col++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.row = row; // 存储行索引
        cell.dataset.col = col; // 存储列索引

        // 绝对定位到交叉点坐标
        cell.style.left = `${col * spacing}px`;
        cell.style.top = `${row * spacing}px`;

        this.boardElement.appendChild(cell);
        pointCount++;
      }
    }
    console.log(`交叉点创建完成，共创建 ${pointCount} 个交叉点，间距${spacing}px`);
    console.log('棋盘UI初始化完成');
  }

  /**
   * 绑定事件处理器
   */
  bindEvents() {
    // 棋盘点击事件
    this.boardElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('cell')) {
        this.handleCellClick(e.target);
      }
    });

    // 重新开始按钮
    this.resetBtn.addEventListener('click', () => {
      this.resetGame();
    });

    // 再玩一局按钮
    this.playAgainBtn.addEventListener('click', () => {
      this.hideModal();
      this.resetGame();
    });

    // 关闭模态框按钮
    this.closeModalBtn.addEventListener('click', () => {
      this.hideModal();
    });

    // 点击模态框背景关闭
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.hideModal();
      }
    });
  }

  /**
   * 处理格子点击事件
   * @param {HTMLElement} cell - 被点击的格子元素
   */
  handleCellClick(cell) {
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    // 尝试放置棋子
    if (this.game.placePiece(row, col)) {
      this.renderPiece(cell, this.game.board[row][col]);
      this.updateUI();

      // 检查游戏是否结束
      if (this.game.gameOver) {
        this.handleGameOver();
      }
    }
  }

  /**
   * 渲染棋子 - 交叉点定位
   * @param {HTMLElement} cell - 格子元素（交叉点区域）
   * @param {number} player - 玩家编号 (1: 黑棋, 2: 白棋)
   */
  renderPiece(cell, player) {
    // 先检查格子是否已有棋子
    if (cell.querySelector('.piece')) {
      return; // 已有棋子，不再重复添加
    }

    const piece = document.createElement('div');
    piece.className = `piece ${player === 1 ? 'black' : 'white'}`;

    // 棋子精确放置在交叉点（格子中心）
    cell.appendChild(piece);

    // 添加调试信息
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    console.log(`棋子已放置: ${player === 1 ? '黑棋' : '白棋'} 在交叉点(${row}, ${col})`);
  }

  /**
   * 更新UI显示
   */
  updateUI() {
    // 更新当前玩家
    if (!this.game.gameOver) {
      this.currentPlayerElement.textContent = this.game.getCurrentPlayerName();
      this.gameStatusElement.textContent = '游戏进行中';
      this.gameStatusElement.style.color = '#38a169';
    } else {
      this.gameStatusElement.textContent = '游戏结束';
      this.gameStatusElement.style.color = '#e53e3e';
    }

    // 更新比分
    this.blackScoreElement.textContent = this.blackScore;
    this.whiteScoreElement.textContent = this.whiteScore;
  }

  /**
   * 处理游戏结束
   */
  handleGameOver() {
    const winnerName = this.game.getWinnerName();

    // 更新比分
    if (winnerName === '黑棋') {
      this.blackScore++;
    } else if (winnerName === '白棋') {
      this.whiteScore++;
    }

    // 显示获胜消息
    if (winnerName === '平局') {
      this.winnerMessage.textContent = '平局！势均力敌！';
      this.winnerMessage.style.color = '#ed8936';
    } else {
      this.winnerMessage.textContent = `${winnerName}获胜！太棒了！`;
      this.winnerMessage.style.color = '#38a169';
    }

    // 显示模态框
    this.showModal();
    this.updateUI();
  }

  /**
   * 显示模态框
   */
  showModal() {
    this.modal.classList.remove('hidden');
  }

  /**
   * 隐藏模态框
   */
  hideModal() {
    this.modal.classList.add('hidden');
  }

  /**
   * 重置游戏
   */
  resetGame() {
    this.game.resetGame();
    this.initBoard();
    this.updateUI();
  }
}

// DOM加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
  new GameUI();
});