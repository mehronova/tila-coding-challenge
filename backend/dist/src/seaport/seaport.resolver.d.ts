import { SeaportService } from './seaport.service';
export declare class SeaportResolver {
    private seaportService;
    constructor(seaportService: SeaportService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: number;
        portName: string;
        locode: string;
        latitude: number;
        longitude: number;
        timezoneOlson: string | null;
        countryIso: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): import(".prisma/client").Prisma.Prisma__SeaportClient<{
        id: number;
        portName: string;
        locode: string;
        latitude: number;
        longitude: number;
        timezoneOlson: string | null;
        countryIso: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
