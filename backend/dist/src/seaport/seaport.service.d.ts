import { PrismaService } from '../prisma.service';
export declare class SeaportService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findByLocode(locode: string): import(".prisma/client").Prisma.Prisma__SeaportClient<{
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
