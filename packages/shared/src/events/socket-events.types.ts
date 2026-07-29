import type { SOCKET_EVENTS } from '../constants/socket.constants';
import type { PlayerMoveIntent, PlayerState } from '../schemas/player.schema';
import type { WorldState } from '../schemas/world.schema';

/** Events emitted by the client, received by the server. */
export interface ClientToServerEvents {
  [SOCKET_EVENTS.PLAYER_MOVE]: (intent: PlayerMoveIntent) => void;
}

/** Events emitted by the server, received by the client. */
export interface ServerToClientEvents {
  [SOCKET_EVENTS.WORLD_STATE]: (state: WorldState) => void;
  [SOCKET_EVENTS.PLAYER_JOIN]: (player: PlayerState) => void;
  [SOCKET_EVENTS.PLAYER_LEAVE]: (playerId: string) => void;
  [SOCKET_EVENTS.PLAYER_STATE]: (player: PlayerState) => void;
}
