import { Router } from "express";
import validateResource from "../middleware/validate-resource.middleware.js";
import { createSessionSchema, deleteSessionSchema } from "../schema/session.schema.js";
import { createSessionHandler, deleteSessionHandler, getSessionsHandler } from "../controller/session.controller.js";
import requireUser from "../middleware/require-user.middleware.js";


const sessionRouter = Router()

sessionRouter.post(
    '/',
    validateResource(createSessionSchema),
    createSessionHandler
)

sessionRouter.get(
    '/',
    requireUser,
    getSessionsHandler
)

sessionRouter.delete(
    '/:id',
    requireUser,
    validateResource(deleteSessionSchema),
    deleteSessionHandler
)

export default sessionRouter

