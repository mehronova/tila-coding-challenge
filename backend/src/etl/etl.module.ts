import { Module } from '@nestjs/common';
import { EtlService } from './etl.service';
import { PrismaService } from '../prisma.service';

@Module({
  providers: [PrismaService, EtlService],
  exports: [EtlService],
})
export class EtlModule {}
