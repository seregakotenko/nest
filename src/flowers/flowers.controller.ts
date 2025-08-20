import {
    Body,
    Controller,
    Get,
    ParseIntPipe,
    Post,
    Query,
    UseGuards,
    UseInterceptors,
    UsePipes,
    ValidationPipe
} from '@nestjs/common';
import {FlowersService} from './flowers.service';
import {AuthGuard} from "../conception/guard";
import {LoggingInterceptor} from "../conception/interseptor";
import {CreatedFlowerDto} from "./flowers.dto";

@Controller('flowers')
@UseInterceptors(LoggingInterceptor)
export class FlowersController {
    constructor(private readonly flowersService: FlowersService) {
    }

    @Get()
    @UseGuards(AuthGuard)
    findAll(@Query('pageNumber', ParseIntPipe) pageNumber: number) {
        console.log('pageNumber', pageNumber);
        return this.flowersService.findAll();
    }

    @Post()
    @UsePipes(new ValidationPipe())
    @UseGuards(AuthGuard)
    create(@Body() dto: CreatedFlowerDto) {
        console.log('dto', dto);
        return this.flowersService.create(dto);
    }
}
