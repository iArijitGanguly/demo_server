import { findAllUsers, findUserById, createUser } from "../services/user.services.js";
import { Request, Response, NextFunction } from "express";

export async function getAllUsersController(_req: Request, res: Response, next: NextFunction) {
    try {
        const email = _req.query.email as string | undefined;
        console.log("QUERY EMAIL:", email);

        const response = await findAllUsers(email);
        res.json({
            message: 'OK',
            status: 200,
            data: response
        });
    } catch (error) {
        next(error);
    }
}

export async function getUserByIdController(req: Request, res: Response, next: NextFunction) {
    try {
        const { id } = req.params;
        const response = await findUserById(Number(id));
        res.json({
            message: 'OK',
            status: 200,
            data: response
        });
    } catch (error) {
        next(error);
    }
}

export async function createUserController(req: Request, res: Response, next: NextFunction) {
    try {
        const response = await createUser(req.body);
        res.status(201).json({
            data: response
        });
    } catch (error) {
        next(error)
    }
}

export async function getUsersWithQueryController(req: Request, res: Response, next: NextFunction) {
    try {
        const { limit = 10, search } = req.query;
        
        const limitNum = Number(limit);
        const response = await findAllUsers();

        // Filter based on search if provided
        let filteredData = response;
        if (search && typeof search === 'string') {
            filteredData = response.filter((user: any) =>
                user.name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Apply limit
        const limitedData = filteredData.slice(0, limitNum);

        res.json({
            message: 'OK',
            status: 200,
            limit: limitNum,
            total: filteredData.length,
            data: limitedData
        });
    } catch (error) {
        next(error);
    }
}