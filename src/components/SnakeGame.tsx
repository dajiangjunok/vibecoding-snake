'use client';

import React, { useEffect, useState } from 'react';
import { useSnakeGame } from '@/hooks/useSnakeGame';
import GameBoard from './GameBoard';
import GameInfo from './GameInfo';
import { GameStatus } from '@/types/game';

const SnakeGame: React.FC = () => {
  const { gameState, startGame, pauseGame, restartGame, toggleMute, isMuted } = useSnakeGame();
  const [showGameOver, setShowGameOver] = useState(false);

  useEffect(() => {
    if (gameState.gameStatus === GameStatus.GAME_OVER && !showGameOver) {
      setShowGameOver(true);
      setTimeout(() => setShowGameOver(false), 3000);
    }
  }, [gameState.gameStatus, showGameOver]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 max-w-7xl">
        {/* Game Info Panel */}
        <div className="order-2 lg:order-1">
          <GameInfo
            gameState={gameState}
            onStartGame={startGame}
            onPauseGame={pauseGame}
            onRestartGame={restartGame}
            onToggleMute={toggleMute}
            isMuted={isMuted}
          />
        </div>

        {/* Game Board */}
        <div className="order-1 lg:order-2 relative">
          <GameBoard gameState={gameState} />
          
          {/* Game Over Overlay */}
          {showGameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm">
              <div className="text-center animate-bounce">
                <div className="text-6xl font-bold text-red-400 mb-4 animate-pulse">
                  GAME OVER
                </div>
                <div className="text-2xl text-neon-green">
                  最终得分: {gameState.score}
                </div>
                <div className="text-lg text-gray-400 mt-2">
                  按回车键重新开始
                </div>
              </div>
            </div>
          )}
          
          {/* Pause Overlay */}
          {gameState.gameStatus === GameStatus.PAUSED && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-4 animate-pulse">
                  游戏暂停
                </div>
                <div className="text-lg text-gray-400">
                  按空格键继续游戏
                </div>
              </div>
            </div>
          )}
          
          {/* Start Game Overlay */}
          {gameState.gameStatus === GameStatus.IDLE && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-4xl font-bold text-neon-blue mb-4 animate-float">
                  准备开始
                </div>
                <div className="text-lg text-gray-400">
                  按空格键开始游戏
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Animated grid background */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(to right, #00ff00 1px, transparent 1px),
              linear-gradient(to bottom, #00ff00 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            animation: 'float 10s ease-in-out infinite',
          }}
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-neon-green opacity-30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        
        {/* Corner glow effects */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-neon-blue opacity-10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-neon-pink opacity-10 rounded-full blur-3xl animate-pulse" 
             style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
};

export default SnakeGame;