import { Transform } from "class-transformer";
import { IsString, IsEmail, IsStrongPassword } from "class-validator";

export class RegisterDto {

    @IsString()
    name: string;

    @IsString()
    lastname: string;

    @IsString()
    username: string;

    @IsEmail()
    email: string;

    @Transform(({ value }: { value: string }) => value.trim()) //elimina espacios en blanco
    @IsStrongPassword() // min 8 caracteres, 1 mayuscula, 1 minuscula, 1 numero y 1 caracter especial
    password: string;
}