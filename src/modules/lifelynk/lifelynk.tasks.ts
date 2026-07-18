import { Module } from '@nitrostack/core';
import { LifeLynkService } from './lifelynk.service.js';
import { LifeLynkTools } from './lifelynk.tools.js';

@Module({
    name: 'lifelynk',
    description: 'Health-record management and transplant coordination tools',
    providers: [
        LifeLynkService,
        LifeLynkTools
    ],
})
export class LifeLynkModule {}