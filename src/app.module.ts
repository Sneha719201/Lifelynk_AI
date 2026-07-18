import { McpApp, Module } from '@nitrostack/core';

import { LifeLynkModule } from './modules/lifelynk/lifelynk.module.js';

@McpApp({
    module: AppModule,
    server: {
        name: 'lifelynk-ai',
        version: '1.0.0',
    },
})
@Module({
    name: 'app',          // <-- ADD THIS
    imports: [LifeLynkModule],
})
export class AppModule {}