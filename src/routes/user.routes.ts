import { Router } from 'express';
import { createUserSchema, getUserSchema, updateUserSchema, deleteUserSchema } from '../schema/user.schema.js';
import validateResource from '../middleware/validate-resource.middleware.js';
import { createUserHandler, deleteUserHandler, getUserHandler, getUsersHandler, updateUserHandler } from '../controller/user.controller.js';

const userRouter = Router();

userRouter.post(
  '/',
  validateResource(createUserSchema),
  createUserHandler
);

userRouter.get(
  '/',
  getUsersHandler
);

userRouter.get(
  '/:id',
  validateResource(getUserSchema),
  getUserHandler
);

userRouter.patch(
  '/:id',
  validateResource(updateUserSchema),
  updateUserHandler
);

userRouter.delete(
  '/:id',
  validateResource(deleteUserSchema),
  deleteUserHandler
);

export default userRouter;