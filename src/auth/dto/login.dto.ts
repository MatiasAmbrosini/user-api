import { Transform } from "class-transformer";
import { IsEmail, IsStrongPassword } from "class-validator";

export class LoginDto {

    @IsEmail()
    email: string;

    @IsStrongPassword() // min 8 caracteres, 1 mayuscula, 1 minuscula, 1 numero y 1 caracter especial
    @Transform(({ value }: { value: string }) => value.trim()) //elimina espacios en blanco
    password: string;
}