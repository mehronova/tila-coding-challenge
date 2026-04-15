import { Module } from '@nestjs/common';
import { SeaportService } from './seaport.service';
import { SeaportResolver } from './seaport.resolver';
import { PrismaService } from '../prisma.service';

@Module({
  providers: [SeaportService, SeaportResolver, PrismaService],
  exports: [SeaportService],
})
export class SeaportModule {}
