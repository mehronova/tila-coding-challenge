import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class Seaport {
  @Field(() => Int)
  id!: number;

  @Field()
  portName!: string;

  @Field()
  locode!: string;

  @Field(() => Float)
  latitude!: number;

  @Field(() => Float)
  longitude!: number;

  @Field({ nullable: true })
  timezoneOlson?: string;

  @Field({ nullable: true })
  countryIso?: string;

  @Field()
  createdAt!: Date;

  @Field()
  updatedAt!: Date;
}
