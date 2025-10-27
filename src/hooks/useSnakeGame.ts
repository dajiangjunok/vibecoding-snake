'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Direction, GameStatus, DIRECTION_MAP } from '@/types/game';
import { initializeGame, updateGameState, isValidDirectionChange } from '@/utils/gameLogic';
import { useSoundEffects } from './useSoundEffects';

export const useSnakeGame = () => {
  const [gameState, setGameState] = useState<GameState>(initializeGame);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const lastDirectionRef = useRef<Direction>(gameState.direction);
  const { playEat, playGameOver, playMove, toggleMute, isMuted } = useSoundEffects();
  const prevScoreRef = useRef(gameState.score);
  const prevGameStatusRef = useRef(gameState.gameStatus);

  const startGame = useCallback(() => {
    setGameState(prev => ({ ...prev, gameStatus: GameStatus.PLAYING }));
  }, []);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({ ...prev, gameStatus: GameStatus.PAUSED }));
  }, []);

  const restartGame = useCallback(() => {
    setGameState(initializeGame());
    lastDirectionRef.current = Direction.UP;
  }, []);

  const changeDirection = useCallback((newDirection: Direction) => {
    setGameState(prev => {
      if (prev.gameStatus === GameStatus.PLAYING && 
          isValidDirectionChange(lastDirectionRef.current, newDirection)) {
        lastDirectionRef.current = newDirection;
        return { ...prev, direction: newDirection };
      }
      return prev;
    });
  }, []);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    const { key } = event;
    
    // Prevent default behavior for game keys
    if (key in DIRECTION_MAP || ['Space', ' ', 'Escape', 'Enter'].includes(key)) {
      event.preventDefault();
    }
    
    if (key in DIRECTION_MAP) {
      changeDirection(DIRECTION_MAP[key as keyof typeof DIRECTION_MAP]);
      playMove();
    } else if (key === ' ' || key === 'Space') {
      if (gameState.gameStatus === GameStatus.IDLE || gameState.gameStatus === GameStatus.GAME_OVER) {
        restartGame();
        startGame();
      } else if (gameState.gameStatus === GameStatus.PLAYING) {
        pauseGame();
      } else if (gameState.gameStatus === GameStatus.PAUSED) {
        startGame();
      }
    } else if (key === 'Escape') {
      if (gameState.gameStatus === GameStatus.PLAYING) {
        pauseGame();
      }
    } else if (key === 'Enter') {
      if (gameState.gameStatus === GameStatus.GAME_OVER) {
        restartGame();
        startGame();
      }
    }
  }, [gameState.gameStatus, changeDirection, startGame, pauseGame, restartGame, playMove]);

  // Game loop
  useEffect(() => {
    if (gameState.gameStatus === GameStatus.PLAYING) {
      gameLoopRef.current = setTimeout(() => {
        setGameState(prev => {
          const newState = updateGameState(prev);
          lastDirectionRef.current = newState.direction;
          return newState;
        });
      }, gameState.speed);
    } else {
      if (gameLoopRef.current) {
        clearTimeout(gameLoopRef.current);
        gameLoopRef.current = null;
      }
    }

    return () => {
      if (gameLoopRef.current) {
        clearTimeout(gameLoopRef.current);
      }
    };
  }, [gameState.gameStatus, gameState.speed, gameState.snake]);

  // Keyboard event listeners
  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  // Sound effects
  useEffect(() => {
    // Play eat sound when score increases
    if (gameState.score > prevScoreRef.current) {
      playEat();
    }
    prevScoreRef.current = gameState.score;

    // Play game over sound
    if (gameState.gameStatus === GameStatus.GAME_OVER && 
        prevGameStatusRef.current === GameStatus.PLAYING) {
      playGameOver();
    }
    prevGameStatusRef.current = gameState.gameStatus;
  }, [gameState.score, gameState.gameStatus, playEat, playGameOver]);

  return {
    gameState,
    startGame,
    pauseGame,
    restartGame,
    changeDirection,
    toggleMute,
    isMuted,
  };
};