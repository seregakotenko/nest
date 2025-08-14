import {BadRequestException, Injectable, PipeTransform} from '@nestjs/common';

@Injectable()
export class ParseIntPipe implements PipeTransform<string, number> {
    transform(value: any) {
        console.log('Pipe'); // todo
        const val = parseInt(value);
        if (isNaN(val)) {
            throw new BadRequestException('Validation failed');
        }
        return val;
    }
}