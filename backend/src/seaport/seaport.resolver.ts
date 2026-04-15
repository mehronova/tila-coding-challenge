import { Resolver, Query } from '@nestjs/graphql';
import { Seaport } from './seaport.model';
import { SeaportService } from './seaport.service';

@Resolver(() => Seaport)
export class SeaportResolver {
  constructor(private seaportService: SeaportService) {}

  @Query(() => [Seaport], { name: 'seaports' })
  findAll() {
    return this.seaportService.findAll();
  }
}
