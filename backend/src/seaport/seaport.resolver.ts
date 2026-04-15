import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { Seaport } from './seaport.model';
import { SeaportService } from './seaport.service';

@Resolver(() => Seaport)
export class SeaportResolver {
  constructor(private seaportService: SeaportService) {}

  @Query(() => [Seaport], { name: 'seaports' })
  findAll() {
    return this.seaportService.findAll();
  }

  @Query(() => Seaport, { name: 'seaport', nullable: true })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.seaportService.findOne(id);
  }
}
