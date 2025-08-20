import {Module} from '@nestjs/common';
import {FlowersService} from './flowers.service';
import {FlowersController} from './flowers.controller';
import {PrismaService} from "../prisma.service";
import {ConfigService} from "@nestjs/config";

@Module({
    controllers: [FlowersController],
    providers: [
        ConfigService,
        FlowersService,
        PrismaService,
    ],
})
export class FlowersModule {
}
