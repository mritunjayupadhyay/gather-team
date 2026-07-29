export const SOCKET_NAMESPACE = '/world' as const;

export const SOCKET_EVENTS = {
  PLAYER_JOIN: 'player:join',
  PLAYER_LEAVE: 'player:leave',
  PLAYER_MOVE: 'player:move',
  PLAYER_STATE: 'player:state',
  WORLD_STATE: 'world:state',
} as const;
