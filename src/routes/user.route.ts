import { Router } from "express";
import { getAllUsersController, getUserByIdController, createUserController, getUsersWithQueryController } from "../controllers/user.controller.js";
import { validateRequestBody } from "../middlewares/validation.middleware.js";
import { createUserSchema,getUserByIdParamsSchema,getUsersQuerySchema } from "../dtos/user.dto.js";

import {validateRequestParams,validateRequestQuery} from "../middlewares/validation.middleware.js";

export const userRouter = Router();



userRouter.get('/search', getUsersWithQueryController);

userRouter.get('/', getAllUsersController);

userRouter.get('/:id', getUserByIdController);
userRouter.get('/',validateRequestQuery(getUsersQuerySchema), getAllUsersController);
userRouter.get('/:id',validateRequestParams(getUserByIdParamsSchema),getUserByIdController);

userRouter.post('/', validateRequestBody(createUserSchema), createUserController);