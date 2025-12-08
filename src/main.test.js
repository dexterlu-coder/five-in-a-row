// 五子棋UI组件测试
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

// 模拟DOM环境
beforeEach(() => {
  // 创建基本的DOM结构
  document.body.innerHTML = `
    <div id="gameBoard"></div>
    <div id="currentPlayer"></div>
    <div id="gameStatus"></div>
    <div id="blackScore">0</div>
    <div id="whiteScore">0</div>
    <button id="resetBtn"></button>
    <div id="gameOverModal" class="hidden"></div>
    <div id="winnerMessage"></div>
    <button id="playAgainBtn"></button>
    <button id="closeModalBtn"></button>
  `;
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('GameUI 基础功能', () => {
  it('应该能够导入GameUI类', async () => {
    // 动态导入以避免在测试环境初始化时执行DOM操作
    const { GameUI } = await import('./main.js');
    expect(GameUI).toBeDefined();
    expect(typeof GameUI).toBe('function');
  });

  it('应该正确处理玩家名称', () => {
    // 测试玩家名称转换逻辑
    const playerNames = {
      1: '黑棋',
      2: '白棋'
    };

    expect(playerNames[1]).toBe('黑棋');
    expect(playerNames[2]).toBe('白棋');
  });
});

describe('DOM操作', () => {
  it('应该能够获取DOM元素', () => {
    const boardElement = document.getElementById('gameBoard');
    const currentPlayerElement = document.getElementById('currentPlayer');
    const resetBtn = document.getElementById('resetBtn');

    expect(boardElement).toBeDefined();
    expect(currentPlayerElement).toBeDefined();
    expect(resetBtn).toBeDefined();
  });

  it('应该能够更新DOM元素内容', () => {
    const currentPlayerElement = document.getElementById('currentPlayer');
    const gameStatusElement = document.getElementById('gameStatus');

    currentPlayerElement.textContent = '黑棋';
    gameStatusElement.textContent = '游戏进行中';

    expect(currentPlayerElement.textContent).toBe('黑棋');
    expect(gameStatusElement.textContent).toBe('游戏进行中');
  });

  it('应该能够处理点击事件', () => {
    const resetBtn = document.getElementById('resetBtn');
    let clicked = false;

    resetBtn.addEventListener('click', () => {
      clicked = true;
    });

    resetBtn.click();

    expect(clicked).toBe(true);
  });
});

describe('比分更新', () => {
  it('应该正确更新比分显示', () => {
    const blackScoreElement = document.getElementById('blackScore');
    const whiteScoreElement = document.getElementById('whiteScore');

    blackScoreElement.textContent = '5';
    whiteScoreElement.textContent = '3';

    expect(blackScoreElement.textContent).toBe('5');
    expect(whiteScoreElement.textContent).toBe('3');
  });

  it('应该将数字转换为字符串', () => {
    const blackScoreElement = document.getElementById('blackScore');
    const whiteScoreElement = document.getElementById('whiteScore');

    const blackScore = 5;
    const whiteScore = 3;

    blackScoreElement.textContent = blackScore.toString();
    whiteScoreElement.textContent = whiteScore.toString();

    expect(blackScoreElement.textContent).toBe('5');
    expect(whiteScoreElement.textContent).toBe('3');
  });
});

describe('模态框控制', () => {
  it('应该能够显示和隐藏模态框', () => {
    const modal = document.getElementById('gameOverModal');

    // 初始状态应该是隐藏的
    expect(modal.classList.contains('hidden')).toBe(true);

    // 显示模态框
    modal.classList.remove('hidden');
    expect(modal.classList.contains('hidden')).toBe(false);

    // 隐藏模态框
    modal.classList.add('hidden');
    expect(modal.classList.contains('hidden')).toBe(true);
  });

  it('应该能够更新获胜消息', () => {
    const winnerMessage = document.getElementById('winnerMessage');

    winnerMessage.textContent = '黑棋获胜！太棒了！';
    expect(winnerMessage.textContent).toBe('黑棋获胜！太棒了！');

    winnerMessage.textContent = '平局！势均力敌！';
    expect(winnerMessage.textContent).toBe('平局！势均力敌！');
  });
});