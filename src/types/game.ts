export interface Position {
  x: number;
  y: number;
}

export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  score: number;
  gameStatus: GameStatus;
  speed: number;
}

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
}

export interface GameConfig {
  gridSize: number;
  initialSnakeLength: number;
  initialSpeed: number;
  speedIncrement: number;
}

export const GAME_CONFIG: GameConfig = {
  gridSize: 20,
  initialSnakeLength: 3,
  initialSpeed: 200,
  speedIncrement: 10,
};

export const DIRECTION_MAP = {
  ArrowUp: Direction.UP,
  ArrowDown: Direction.DOWN,
  ArrowLeft: Direction.LEFT,
  ArrowRight: Direction.RIGHT,
  w: Direction.UP,
  s: Direction.DOWN,
  a: Direction.LEFT,
  d: Direction.RIGHT,
  W: Direction.UP,
  S: Direction.DOWN,
  A: Direction.LEFT,
  D: Direction.RIGHT,
};