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
    console.log('开始初始化DOM元素...'); // 调试信息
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

    // 验证关键元素是否获取成功
    if (!this.boardElement) {
      console.error('无法获取棋盘元素 #gameBoard');
      return;
    }
    console.log('DOM元素初始化完成');
  }

  /**
   * 初始化棋盘UI
   */
  initBoard() {
    console.log('开始初始化棋盘UI...'); // 调试信息
    this.boardElement.innerHTML = ''; // 清空棋盘

    let cellCount = 0; // 计数器
    // 创建15x15的格子
    for (let row = 0; row < this.game.boardSize; row++) {
      for (let col = 0; col < this.game.boardSize; col++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.row = row; // 存储行索引
        cell.dataset.col = col; // 存储列索引
        this.boardElement.appendChild(cell);
        cellCount++;
      }
    }
    console.log(`棋盘初始化完成，共创建 ${cellCount} 个格子`);
  }

  /**
   * 绑定事件处理器
   */
  bindEvents() {
    console.log('开始绑定事件处理器...'); // 调试信息

    // 棋盘点击事件
    if (this.boardElement) {
      this.boardElement.addEventListener('click', (e) => {
        console.log('棋盘被点击，目标元素:', e.target.classList); // 调试信息
        if (e.target.classList.contains('cell')) {
          this.handleCellClick(e.target);
        } else {
          console.log('点击的��是格子元素');
        }
      });
      console.log('棋盘点击事件绑定成功');
    } else {
      console.error('棋盘元素不存在，无法绑定事件');
    }

    // 重新开始按钮
    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => {
        console.log('重新开始按钮被点击'); // 调试信息
        this.resetGame();
      });
      console.log('重新开始按钮事件绑定成功');
    }

    // 再玩一局按钮
    if (this.playAgainBtn) {
      this.playAgainBtn.addEventListener('click', () => {
        console.log('再玩一局按钮被点击'); // 调试信息
        this.hideModal();
        this.resetGame();
      });
      console.log('再玩一局按钮事件绑定成功');
    }

    // 关闭模态框按钮
    if (this.closeModalBtn) {
      this.closeModalBtn.addEventListener('click', () => {
        console.log('关闭模态框按钮被点击'); // 调试信息
        this.hideModal();
      });
      console.log('关闭模态框按钮事件绑定成功');
    }

    // 点击模态框背景关闭
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          console.log('模态框背景被点击'); // 调试信息
          this.hideModal();
        }
      });
      console.log('模态框背景点击事件绑定成功');
    }

    console.log('所有事件绑定完成');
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
   * 渲染棋子
   * @param {HTMLElement} cell - 格子元素
   * @param {number} player - 玩家编号 (1: 黑棋, 2: 白棋)
   */
  renderPiece(cell, player) {
    const piece = document.createElement('div');
    piece.className = `piece ${player === 1 ? 'black' : 'white'}`;
    cell.appendChild(piece);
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