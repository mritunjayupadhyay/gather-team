import { Module } from '@nestjs/common';

import { WorldGateway } from './world.gateway';

@Module({
  providers: [WorldGateway],
})
export class WorldModule {}
