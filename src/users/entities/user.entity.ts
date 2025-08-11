import { IsEmail, IsString, IsStrongPassword } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {


    @Column()
    @PrimaryGeneratedColumn()
    id: number;

    @IsString()
    @Column({ nullable: true })
    name: string;

    @IsString()
    @Column({ nullable: true })
    lastname: string;

    @IsString()
    @Column({ unique: true, nullable: true })
    username: string;

    @IsEmail()
    @Column({ unique: true, nullable: true })
    email: string;

    @IsStrongPassword()
    @Column({ nullable: true })
    password: string;
}
