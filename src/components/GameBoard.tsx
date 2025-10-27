'use client';

import React from 'react';
import { Position, GameState, GAME_CONFIG } from '@/types/game';

interface GameBoardProps {
  gameState: GameState;
}

const GameBoard: React.FC<GameBoardProps> = ({ gameState }) => {
  const { snake, food } = gameState;
  const { gridSize } = GAME_CONFIG;

  const renderCell = (x: number, y: number) => {
    const isSnakeHead = snake.length > 0 && snake[0].x === x && snake[0].y === y;
    const isSnakeBody = snake.slice(1).some(segment => segment.x === x && segment.y === y);
    const isFood = food.x === x && food.y === y;

    let cellClass = 'game-cell';
    
    if (isSnakeHead) {
      cellClass += ' snake-head';
    } else if (isSnakeBody) {
      cellClass += ' snake-body';
    } else if (isFood) {
      cellClass += ' food';
    }

    return (
      <div
        key={`${x}-${y}`}
        className={cellClass}
        style={{
          gridColumn: x + 1,
          gridRow: y + 1,
        }}
      />
    );
  };

  const renderGrid = () => {
    const cells = [];
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        cells.push(renderCell(x, y));
      }
    }
    return cells;
  };

  return (
    <div
      className="game-board relative"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
        width: '480px',
        height: '480px',
        gap: '1px',
      }}
    >
      {renderGrid()}
      
      {/* Grid lines effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="w-full h-full opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, #00ff00 1px, transparent 1px),
              linear-gradient(to bottom, #00ff00 1px, transparent 1px)
            `,
            backgroundSize: `${480/gridSize}px ${480/gridSize}px`,
          }}
        />
      </div>
    </div>
  );
};

export default GameBoard;