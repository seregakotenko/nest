import {Injectable} from '@nestjs/common';
import {PrismaService} from "src/prisma.service";
import {CreatedFlowerDto} from "./flowers.dto";
import {ConfigService} from "@nestjs/config";
import {EnumAppMode} from "../types";

@Injectable()
export class FlowersService {
    constructor(private readonly prisma: PrismaService, private readonly configService: ConfigService,) {
    }

    findAll() {
        console.log('findAll MODE', this.configService.get<EnumAppMode>('MODE')); // todo
        return this.prisma.flower.findMany()
    }

    create(dto: CreatedFlowerDto) {
        return this.prisma.flower.create({
            data: dto,
        });
    }
}
