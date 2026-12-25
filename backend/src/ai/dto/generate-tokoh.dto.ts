import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class GenerateTokohDto {
  @IsString({ message: 'Deskripsi harus berupa teks' })
  @IsNotEmpty({ message: 'Deskripsi tidak boleh kosong' })
  @MinLength(10, { message: 'Deskripsi minimal 10 karakter' })
  @MaxLength(2000, { message: 'Deskripsi maksimal 2000 karakter' })
  deskripsi: string;
}
