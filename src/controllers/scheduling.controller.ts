import { Request, Response, NextFunction } from 'express';
import * as schedulingService from '../services/scheduling.service';
import { sendSuccess } from '../utils/responseHandler';
import { BookMeetingRequest } from '../types/scheduling.types';

export const getAvailability = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const employee_id = req.query.employee_id as string;
        const days_ahead = req.query.days_ahead as string | undefined;
        
        const data = await schedulingService.getManagerAvailability(employee_id, days_ahead);
        return sendSuccess(res, data);
    } catch (error) {
        next(error);
    }
};

export const bookMeeting = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { employee_id, slot_id, meeting_type }: BookMeetingRequest = req.body;
        
        const confirmation = await schedulingService.bookMeeting(employee_id, slot_id, meeting_type);
        return sendSuccess(res, { confirmation });
    } catch (error) {
        next(error);
    }
};