import { Router } from "express";
import validateResource from "../middleware/validate-resource.middleware.js";
import { createSessionSchema, deleteSessionSchema } from "../schema/session.schema.js";
import { createSessionHandler, deleteSessionHandler, getSessionsHandler } from "../controller/session.controller.js";


const sessionRouter = Router()

sessionRouter.post(
    '/',
    validateResource(createSessionSchema),
    createSessionHandler
)

sessionRouter.get(
    '/',
    getSessionsHandler
)

sessionRouter.delete(
    '/:id',
    validateResource(deleteSessionSchema),
    deleteSessionHandler
)

export default sessionRouter

