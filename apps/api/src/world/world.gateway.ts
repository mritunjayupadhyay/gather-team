import { SOCKET_NAMESPACE } from '@gather-lite/shared';
import { Logger } from '@nestjs/common';
import type { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { WebSocketGateway } from '@nestjs/websockets';
import type { Socket } from 'socket.io';

/**
 * Entry point for realtime world traffic. Presence, movement sync, and
 * broadcasting are implemented in later milestones — this only
 * establishes the authoritative connection boundary.
 */
@WebSocketGateway({
  namespace: SOCKET_NAMESPACE,
  cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' },
})
export class WorldGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(WorldGateway.name);

  handleConnection(client: Socket): void {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket): void {
    this.logger.log(`Client disconnected: ${client.id}`);
  }
}
