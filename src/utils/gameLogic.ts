import { Position, Direction, GameState, GameStatus, GAME_CONFIG } from '@/types/game';

export const generateRandomPosition = (gridSize: number, snake: Position[]): Position => {
  let newPosition: Position;
  
  do {
    newPosition = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize),
    };
  } while (snake.some(segment => segment.x === newPosition.x && segment.y === newPosition.y));
  
  return newPosition;
};

export const getNextPosition = (head: Position, direction: Direction): Position => {
  switch (direction) {
    case Direction.UP:
      return { x: head.x, y: head.y - 1 };
    case Direction.DOWN:
      return { x: head.x, y: head.y + 1 };
    case Direction.LEFT:
      return { x: head.x - 1, y: head.y };
    case Direction.RIGHT:
      return { x: head.x + 1, y: head.y };
    default:
      return head;
  }
};

export const checkCollision = (position: Position, snake: Position[], gridSize: number): boolean => {
  // Check wall collision
  if (position.x < 0 || position.x >= gridSize || position.y < 0 || position.y >= gridSize) {
    return true;
  }
  
  // Check self collision
  return snake.some(segment => segment.x === position.x && segment.y === position.y);
};

export const checkFoodCollision = (head: Position, food: Position): boolean => {
  return head.x === food.x && head.y === food.y;
};

export const getOppositeDirection = (direction: Direction): Direction => {
  switch (direction) {
    case Direction.UP:
      return Direction.DOWN;
    case Direction.DOWN:
      return Direction.UP;
    case Direction.LEFT:
      return Direction.RIGHT;
    case Direction.RIGHT:
      return Direction.LEFT;
  }
};

export const isValidDirectionChange = (currentDirection: Direction, newDirection: Direction): boolean => {
  return getOppositeDirection(currentDirection) !== newDirection;
};

export const initializeGame = (): GameState => {
  const { gridSize, initialSnakeLength, initialSpeed } = GAME_CONFIG;
  
  const initialSnake: Position[] = [];
  const startX = Math.floor(gridSize / 2);
  const startY = Math.floor(gridSize / 2);
  
  for (let i = 0; i < initialSnakeLength; i++) {
    initialSnake.push({ x: startX, y: startY + i });
  }
  
  return {
    snake: initialSnake,
    food: generateRandomPosition(gridSize, initialSnake),
    direction: Direction.UP,
    score: 0,
    gameStatus: GameStatus.IDLE,
    speed: initialSpeed,
  };
};

export const updateGameState = (gameState: GameState): GameState => {
  if (gameState.gameStatus !== GameStatus.PLAYING) {
    return gameState;
  }
  
  const { snake, direction, food, score, speed } = gameState;
  const head = snake[0];
  const nextPosition = getNextPosition(head, direction);
  
  // Check collision
  if (checkCollision(nextPosition, snake, GAME_CONFIG.gridSize)) {
    return {
      ...gameState,
      gameStatus: GameStatus.GAME_OVER,
    };
  }
  
  const newSnake = [nextPosition, ...snake];
  let newFood = food;
  let newScore = score;
  let newSpeed = speed;
  
  // Check if food is eaten
  if (checkFoodCollision(nextPosition, food)) {
    newFood = generateRandomPosition(GAME_CONFIG.gridSize, newSnake);
    newScore = score + 10;
    newSpeed = Math.max(50, speed - GAME_CONFIG.speedIncrement);
  } else {
    newSnake.pop(); // Remove tail if no food eaten
  }
  
  return {
    ...gameState,
    snake: newSnake,
    food: newFood,
    score: newScore,
    speed: newSpeed,
  };
};