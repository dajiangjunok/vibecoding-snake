'use client';

import React from 'react';
import { GameState, GameStatus } from '@/types/game';

interface GameInfoProps {
  gameState: GameState;
  onStartGame: () => void;
  onPauseGame: () => void;
  onRestartGame: () => void;
  onToggleMute: () => void;
  isMuted: boolean;
}

const GameInfo: React.FC<GameInfoProps> = ({
  gameState,
  onStartGame,
  onPauseGame,
  onRestartGame,
  onToggleMute,
  isMuted,
}) => {
  const { score, gameStatus, speed, snake } = gameState;
  
  const getStatusText = () => {
    switch (gameStatus) {
      case GameStatus.IDLE:
        return '准备开始';
      case GameStatus.PLAYING:
        return '游戏中';
      case GameStatus.PAUSED:
        return '暂停';
      case GameStatus.GAME_OVER:
        return '游戏结束';
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (gameStatus) {
      case GameStatus.IDLE:
        return 'text-neon-blue';
      case GameStatus.PLAYING:
        return 'text-neon-green';
      case GameStatus.PAUSED:
        return 'text-yellow-400';
      case GameStatus.GAME_OVER:
        return 'text-red-400';
      default:
        return 'text-white';
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold neon-text mb-4 animate-glow">
        VIBECODING SNAKE
      </h1>
      
      {/* Game Stats */}
      <div className="grid grid-cols-2 gap-6 text-center">
        <div className="neon-border p-4 rounded-lg bg-black bg-opacity-30">
          <div className="text-neon-green text-2xl font-bold">{score}</div>
          <div className="text-gray-400">得分</div>
        </div>
        
        <div className="neon-border p-4 rounded-lg bg-black bg-opacity-30">
          <div className="text-neon-blue text-2xl font-bold">{snake.length}</div>
          <div className="text-gray-400">长度</div>
        </div>
        
        <div className="neon-border p-4 rounded-lg bg-black bg-opacity-30">
          <div className="text-neon-pink text-2xl font-bold">{Math.max(1, Math.floor(300 - speed) / 10)}</div>
          <div className="text-gray-400">速度</div>
        </div>
        
        <div className="neon-border p-4 rounded-lg bg-black bg-opacity-30">
          <div className={`text-xl font-bold ${getStatusColor()}`}>{getStatusText()}</div>
          <div className="text-gray-400">状态</div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex space-x-4">
        {gameStatus === GameStatus.IDLE && (
          <button
            onClick={onStartGame}
            className="px-6 py-3 neon-border bg-neon-green bg-opacity-20 text-neon-green hover:bg-opacity-30 transition-all duration-300 rounded-lg font-bold animate-pulse-fast"
          >
            开始游戏 (空格)
          </button>
        )}
        
        {gameStatus === GameStatus.PLAYING && (
          <button
            onClick={onPauseGame}
            className="px-6 py-3 neon-border bg-yellow-500 bg-opacity-20 text-yellow-400 hover:bg-opacity-30 transition-all duration-300 rounded-lg font-bold"
          >
            暂停 (空格)
          </button>
        )}
        
        {gameStatus === GameStatus.PAUSED && (
          <button
            onClick={onStartGame}
            className="px-6 py-3 neon-border bg-neon-green bg-opacity-20 text-neon-green hover:bg-opacity-30 transition-all duration-300 rounded-lg font-bold animate-pulse-fast"
          >
            继续 (空格)
          </button>
        )}
        
        {gameStatus === GameStatus.GAME_OVER && (
          <button
            onClick={() => {
              onRestartGame();
              onStartGame();
            }}
            className="px-6 py-3 neon-border bg-neon-pink bg-opacity-20 text-neon-pink hover:bg-opacity-30 transition-all duration-300 rounded-lg font-bold animate-bounce-slow"
          >
            重新开始 (回车)
          </button>
        )}
        
        <button
          onClick={onRestartGame}
          className="px-6 py-3 neon-border bg-gray-600 bg-opacity-20 text-gray-400 hover:bg-opacity-30 transition-all duration-300 rounded-lg font-bold"
        >
          重置游戏
        </button>
        
        <button
          onClick={onToggleMute}
          className={`px-4 py-3 neon-border transition-all duration-300 rounded-lg font-bold ${
            isMuted 
              ? 'bg-red-600 bg-opacity-20 text-red-400 hover:bg-opacity-30' 
              : 'bg-green-600 bg-opacity-20 text-green-400 hover:bg-opacity-30'
          }`}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>

      {/* Controls Instructions */}
      <div className="text-center text-gray-400 text-sm space-y-2">
        <div className="neon-border p-3 rounded bg-black bg-opacity-20">
          <p className="font-bold text-neon-green mb-2">游戏控制</p>
          <p>方向键 / WASD: 控制方向</p>
          <p>空格键: 开始/暂停游戏</p>
          <p>ESC: 暂停游戏</p>
          <p>回车: 重新开始 (游戏结束时)</p>
        </div>
      </div>
    </div>
  );
};

export default GameInfo;