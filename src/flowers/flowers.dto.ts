import {IsNumber, IsString} from "class-validator";

export class CreatedFlowerDto {
    @IsString()
    name: string;

    @IsString()
    color: string;

    @IsNumber()
    price: number;
}

export type UpdatedFlowerDto = Partial<CreatedFlowerDto>;