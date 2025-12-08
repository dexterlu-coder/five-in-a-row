// 五子棋游戏逻辑单元测试
import { Gomoku } from './game.js';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Gomoku 游戏逻辑', () => {
  let game;

  beforeEach(() => {
    game = new Gomoku();
  });

  describe('初始化', () => {
    it('应该正确初始化棋盘', () => {
      expect(game.boardSize).toBe(15);
      expect(game.board).toHaveLength(15);
      expect(game.board[0]).toHaveLength(15);
      expect(game.board[0][0]).toBe(0); // 空位
    });

    it('应该设置正确的初始玩家', () => {
      expect(game.currentPlayer).toBe(1); // 黑棋先手
    });

    it('游戏初始状态应为未结束', () => {
      expect(game.gameOver).toBe(false);
      expect(game.winner).toBeNull();
    });
  });

  describe('放置棋子', () => {
    it('应该在有效位置放置棋子', () => {
      const result = game.placePiece(0, 0);
      expect(result).toBe(true);
      expect(game.board[0][0]).toBe(1); // 黑棋
    });

    it('放置棋子后应该切换玩家', () => {
      game.placePiece(0, 0);
      expect(game.currentPlayer).toBe(2); // 切换到白棋

      game.placePiece(0, 1);
      expect(game.currentPlayer).toBe(1); // 切换回黑棋
    });

    it('不应该在已有棋子的位置放置', () => {
      game.placePiece(0, 0);
      const result = game.placePiece(0, 0); // 重复放置
      expect(result).toBe(false);
      expect(game.board[0][0]).toBe(1); // 保持原样
    });

    it('不应该在棋盘外放置棋子', () => {
      expect(game.placePiece(-1, 0)).toBe(false);
      expect(game.placePiece(0, -1)).toBe(false);
      expect(game.placePiece(15, 0)).toBe(false);
      expect(game.placePiece(0, 15)).toBe(false);
    });

    it('游戏结束后不应该再放置棋子', () => {
      // 模拟游戏结束
      game.gameOver = true;
      const result = game.placePiece(0, 0);
      expect(result).toBe(false);
    });
  });

  describe('胜负判断', () => {
    it('应该检测水平五子连珠', () => {
      // 黑棋水平五子
      game.placePiece(7, 0); // 黑
      game.placePiece(0, 0); // 白
      game.placePiece(7, 1); // 黑
      game.placePiece(0, 1); // 白
      game.placePiece(7, 2); // 黑
      game.placePiece(0, 2); // 白
      game.placePiece(7, 3); // 黑
      game.placePiece(0, 3); // 白
      const result = game.placePiece(7, 4); // 黑 - 应该获胜

      expect(result).toBe(true);
      expect(game.gameOver).toBe(true);
      expect(game.winner).toBe(1); // 黑棋获胜
    });

    it('应该检测垂直五子连珠', () => {
      // 黑棋垂直五子
      game.placePiece(0, 7); // 黑
      game.placePiece(0, 0); // 白
      game.placePiece(1, 7); // 黑
      game.placePiece(1, 0); // 白
      game.placePiece(2, 7); // 黑
      game.placePiece(2, 0); // 白
      game.placePiece(3, 7); // 黑
      game.placePiece(3, 0); // 白
      const result = game.placePiece(4, 7); // 黑 - 应该获胜

      expect(result).toBe(true);
      expect(game.gameOver).toBe(true);
      expect(game.winner).toBe(1); // 黑棋获胜
    });

    it('应该检测对角线五子连珠（\\方向）', () => {
      // 黑棋对角线
      for (let i = 0; i < 4; i++) {
        game.placePiece(i, i); // 黑
        game.placePiece(i, 14 - i); // 白 - 干扰
      }
      const result = game.placePiece(4, 4); // 黑 - 应该获胜

      expect(result).toBe(true);
      expect(game.gameOver).toBe(true);
      expect(game.winner).toBe(1);
    });

    it('应该检测对角线五子连珠（/方向）', () => {
      // 黑棋对角线（从右上到左下）
      for (let i = 0; i < 4; i++) {
        game.placePiece(i, 14 - i); // 黑
        game.placePiece(i, i); // 白 - 干扰
      }
      const result = game.placePiece(4, 10); // 黑 - 应该获胜 (14-4=10)

      expect(result).toBe(true);
      expect(game.gameOver).toBe(true);
      expect(game.winner).toBe(1);
    });

    it('四子连珠不应该判定为获胜', () => {
      // 黑棋四子
      game.placePiece(7, 0);
      game.placePiece(0, 0);
      game.placePiece(7, 1);
      game.placePiece(0, 1);
      game.placePiece(7, 2);
      game.placePiece(0, 2);
      const result = game.placePiece(7, 3); // 黑 - 四子，不应该获胜

      expect(result).toBe(true); // 放置成功
      expect(game.gameOver).toBe(false); // 游戏未结束
      expect(game.winner).toBeNull();
    });
  });

  describe('平局检测', () => {
    it('应该检测平局（棋盘已满）', () => {
      // 直接测试checkDraw方法
      // 填满棋盘
      for (let row = 0; row < 15; row++) {
        for (let col = 0; col < 15; col++) {
          game.board[row][col] = 1; // 全部放黑棋（实际上会获胜，但这里只测试棋盘是否已满）
        }
      }

      expect(game.checkDraw()).toBe(true);
    });

    it('棋盘未满时不应该判定为平局', () => {
      // 只下一个棋子
      game.placePiece(0, 0);
      expect(game.checkDraw()).toBe(false);
    });
  });

  describe('重置游戏', () => {
    it('应该正确重置游戏状态', () => {
      // 先进行一些游戏操作
      game.placePiece(0, 0);
      game.placePiece(0, 1);
      game.gameOver = true;
      game.winner = 1;

      game.resetGame();

      expect(game.board[0][0]).toBe(0); // 清空
      expect(game.board[0][1]).toBe(0); // 清空
      expect(game.currentPlayer).toBe(1); // 重置为黑棋
      expect(game.gameOver).toBe(false);
      expect(game.winner).toBeNull();
    });
  });

  describe('玩家名称', () => {
    it('应该返回正确的玩家名称', () => {
      expect(game.getCurrentPlayerName()).toBe('黑棋');

      game.placePiece(0, 0); // 黑棋下
      expect(game.getCurrentPlayerName()).toBe('白棋');
    });

    it('应该返回正确的获胜者名称', () => {
      expect(game.getWinnerName()).toBeNull();

      game.winner = 1;
      expect(game.getWinnerName()).toBe('黑棋');

      game.winner = 2;
      expect(game.getWinnerName()).toBe('白棋');

      game.winner = 0;
      expect(game.getWinnerName()).toBe('平局');
    });
  });
});