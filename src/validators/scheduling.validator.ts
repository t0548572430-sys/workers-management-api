import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/responseHandler';

export const validateAvailabilityRequest = (req: Request, res: Response, next: NextFunction) => {
    const { employee_id } = req.query;
    if (!employee_id) {
        return sendError(res, "Missing required parameter: employee_id");
    }
    next();
};

export const validateBookMeetingRequest = (req: Request, res: Response, next: NextFunction) => {
    const { employee_id, slot_id } = req.body;
    if (!employee_id || !slot_id) {
        return sendError(res, "Missing required fields: employee_id and slot_id");
    }
    next();
};