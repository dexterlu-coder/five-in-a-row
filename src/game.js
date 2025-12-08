// 五子棋游戏核心逻辑
export class Gomoku {
  constructor() {
    this.boardSize = 15; // 棋盘大小15x15
    this.board = []; // 棋盘数组
    this.currentPlayer = 1; // 当前玩家 (1: 黑棋, 2: 白棋)
    this.gameOver = false; // 游戏是否结束
    this.winner = null; // 获胜者
    this.initBoard(); // 初始化棋盘
  }

  /**
   * 初始化棋盘
   */
  initBoard() {
    this.board = Array(this.boardSize).fill(null).map(() => Array(this.boardSize).fill(0));
  }

  /**
   * 放置棋子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @returns {boolean} 是否放置成功
   */
  placePiece(row, col) {
    // 检查游戏是否已结束
    if (this.gameOver) {
      return false;
    }

    // 检查位置是否有效
    if (row < 0 || row >= this.boardSize || col < 0 || col >= this.boardSize) {
      return false;
    }

    // 检查位置是否已有棋子
    if (this.board[row][col] !== 0) {
      return false;
    }

    // 放置棋子
    this.board[row][col] = this.currentPlayer;

    // 检查是否获胜
    if (this.checkWin(row, col)) {
      this.gameOver = true;
      this.winner = this.currentPlayer;
      return true;
    }

    // 检查是否平局
    if (this.checkDraw()) {
      this.gameOver = true;
      this.winner = 0;
      return true;
    }

    // 切换玩家
    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    return true;
  }

  /**
   * 检查是否获胜
   * @param {number} row - 最后放置的行
   * @param {number} col - 最后放置的列
   * @returns {boolean} 是否获胜
   */
  checkWin(row, col) {
    return this.checkDirection(row, col, 0, 1) || // 水平方向
           this.checkDirection(row, col, 1, 0) || // 垂直方向
           this.checkDirection(row, col, 1, 1) || // 对角线\\
           this.checkDirection(row, col, 1, -1); // 对角线/
  }

  /**
   * 检查某个方向是否有五子连珠
   * @param {number} row - 起始行
   * @param {number} col - 起始列
   * @param {number} deltaRow - 行增量
   * @param {number} deltaCol - 列增量
   * @returns {boolean} 是否五子连珠
   */
  checkDirection(row, col, deltaRow, deltaCol) {
    const player = this.board[row][col];
    let count = 1; // 包含当前位置

    // 向正方向检查
    let r = row + deltaRow;
    let c = col + deltaCol;
    while (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && this.board[r][c] === player) {
      count++;
      r += deltaRow;
      c += deltaCol;
    }

    // 向负方向检查
    r = row - deltaRow;
    c = col - deltaCol;
    while (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && this.board[r][c] === player) {
      count++;
      r -= deltaRow;
      c -= deltaCol;
    }

    return count >= 5;
  }

  /**
   * 检查是否平局
   * @returns {boolean} 是否平局
   */
  checkDraw() {
    for (let row = 0; row < this.boardSize; row++) {
      for (let col = 0; col < this.boardSize; col++) {
        if (this.board[row][col] === 0) {
          return false; // 还有空位，不是平局
        }
      }
    }
    return true; // 棋盘已满，平局
  }

  /**
   * 重置游戏
   */
  resetGame() {
    this.initBoard();
    this.currentPlayer = 1;
    this.gameOver = false;
    this.winner = null;
  }

  /**
   * 获取当前玩家名称
   * @returns {string} 玩家名称
   */
  getCurrentPlayerName() {
    return this.currentPlayer === 1 ? '黑棋' : '白棋';
  }

  /**
   * 获取获胜者名称
   * @returns {string|null} 获胜者名称
   */
  getWinnerName() {
    if (this.winner === null) {
      return null;
    }
    if (this.winner === 0) {
      return '平局';
    }
    return this.winner === 1 ? '黑棋' : '白棋';
  }
}