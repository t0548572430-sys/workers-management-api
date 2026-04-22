import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/responseHandler';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(`[Error] ${err.message}`);
    
    if (err.message.includes("not found")) {
        return sendError(res, err.message, 404);
    }

    return sendError(res, "Internal Server Error", 500);
};