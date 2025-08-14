import {Controller, Get, ParseIntPipe, Query, UseGuards, UseInterceptors} from '@nestjs/common';
import {FlowersService} from './flowers.service';
import {AuthGuard} from "../conception/guard";
import {LoggingInterceptor} from "../conception/interseptor";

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
}
