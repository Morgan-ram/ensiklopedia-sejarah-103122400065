
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTokohSejarahDto } from './dto/create-tokoh-sejarah.dto.js';
import { UpdateTokohSejarahDto } from './dto/update-tokoh-sejarah.dto.js';

@Injectable()
export class TokohSejarahService {
  constructor(private prisma: PrismaService) {}

  // CREATE: Menambahkan tokoh
  async create(createTokohSejarahDto: CreateTokohSejarahDto) {
    const namaDuplikat = await this.prisma.tokohSejarah.findFirst({
      where: {
        nama: {
          equals: createTokohSejarahDto.nama,
          mode: 'insensitive',
        },
      },
    });

    if (namaDuplikat) {
      throw new ConflictException('Nama tokoh sudah terdaftar');
    }

    return this.prisma.tokohSejarah.create({
      data: createTokohSejarahDto,
    });
  }

  // READ ALL: Mengambil semua tokoh
  async findAll() {
    return this.prisma.tokohSejarah.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  // READ ONE: Mengambil tokoh berdasarkan ID
  async findOne(id: number) {
    const tokoh = await this.prisma.tokohSejarah.findUnique({
      where: { id },
    });

    if (!tokoh) {
      throw new NotFoundException(
        `Tokoh dengan ID ${id} tidak ditemukan`,
      );
    }

    return tokoh;
  }

  // UPDATE: Mengubah data tokoh
  async update(
    id: number,
    updateTokohSejarahDto: UpdateTokohSejarahDto,
  ) {
    await this.findOne(id);

    if (updateTokohSejarahDto.nama) {
      const namaDuplikat = await this.prisma.tokohSejarah.findFirst({
        where: {
          nama: {
            equals: updateTokohSejarahDto.nama,
            mode: 'insensitive',
          },
          NOT: { id },
        },
      });

      if (namaDuplikat) {
        throw new ConflictException('Nama tokoh sudah terdaftar');
      }
    }

    return this.prisma.tokohSejarah.update({
      where: { id },
      data: updateTokohSejarahDto,
    });
  }

  // DELETE: Menghapus tokoh
  async remove(id: number) {
    const tokoh = await this.findOne(id);

    await this.prisma.tokohSejarah.delete({
      where: { id },
    });

    return {
      message: 'Tokoh berhasil dihapus',
      data: tokoh,
    };
  }
}
