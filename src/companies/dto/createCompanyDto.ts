import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateCompanyDTO {
    @IsString()
    @ApiProperty({example: "Empresa X"})
    name: string;
}