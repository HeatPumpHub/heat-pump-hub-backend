import { OfferStatus, Prisma } from "@prisma/client";
import { CreateOfferInput, GetOfferInput, UpdateOfferInput } from "../schema/offer.schema.js";
import { prisma } from "../utils/prisma.js";
import { HvacCombination } from "../schema/combination-engine.schema.js";
import { BuildOfferSnapshotOptions } from "../schema/offer-engine.schema.js";
import { buildOfferSnapshotAndPricing } from "../engines/offer.engine.js";
import { AppError } from "../errors/app.error.js";



export async function createOffer(
    input: CreateOfferInput['body'],
    combination: HvacCombination,
    options: Omit<BuildOfferSnapshotOptions, 'offerDiscountPercent'>
) {

    const combinationRecord = await prisma.combination.findUnique({
        where: { id: input.combinationId }
    })
    

    if(!combinationRecord) throw new AppError("Combination not found", 404)

    if(combinationRecord.isArchived) throw new AppError("Cannot create offer from an archived combination", 400)

    const offerDiscountPercent = input.discount ?? 0;
    const { offerSnapshot, basePrice, totalPrice } = buildOfferSnapshotAndPricing(
        combination,
        {
            ...options, 
            offerDiscountPercent
        }
    )

    const data: Prisma.OfferUncheckedCreateInput = {
    userId: input.userId,
    buildingAssessmentId: input.buildingAssessmentId,
    combinationId: input.combinationId,
    offerSnapshot: offerSnapshot as unknown as Prisma.InputJsonValue,
    basePrice,
    totalPrice,
    discount: offerDiscountPercent,
    status: (input.status as OfferStatus | undefined) ?? OfferStatus.ACTIVE,
    expirationDate: input.expirationDate,
  };

    return prisma.offer.create({ data })
}

export async function getOffers(where?: Prisma.OfferWhereInput) {
    return prisma.offer.findMany({
        where: {
            ...where,
            status: where?.status ?? OfferStatus.ACTIVE
        }
    })
}

export async function getOfferById(where: Prisma.OfferWhereUniqueInput) {
    return prisma.offer.findUnique({
        where
    })
}

export async function updateOffer(
    where: Prisma.OfferWhereUniqueInput,
    data: UpdateOfferInput['body']
) {
    const updateData: Prisma.OfferUncheckedUpdateInput = {
        userId: data.userId,
        buildingAssessmentId: data.buildingAssessmentId,
        combinationId: data.combinationId,
        offerSnapshot: data.offerSnapshot,
        basePrice: data.basePrice,
        totalPrice: data.totalPrice,
        discount: data.discount,
        status: data.status as OfferStatus | undefined,
        expirationDate: data.expirationDate,
    };

    return prisma.offer.update({
        where,
        data: updateData
    })
}

export async function deleteOffer(where: Prisma.OfferWhereUniqueInput) {
    return prisma.offer.update({
        where,
        data: {
            status: OfferStatus.ARCHIVED
        }
    })
}