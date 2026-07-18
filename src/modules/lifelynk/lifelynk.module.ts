import { Module } from '@nitrostack/core';

import { LifeLynkService } from './lifelynk.service.js';
import { LifeLynkTools } from './lifelynk.tools.js';

@Module({
    name: 'lifelynk',
    controllers: [LifeLynkTools],
    providers: [LifeLynkService],
})
export class LifeLynkModule {}