import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from '../../auth/dto/createUserDTO';

// PartialType torna todos os campos de CreateUserDto opcionais.
// Isto é perfeito para uma operação de atualização, onde o cliente pode enviar
// apenas os campos que deseja alterar.
export class UpdateUserDto extends PartialType(CreateUserDto) {}