import { Router } from 'express';
import * as schedulingController from '../controllers/scheduling.controller';
import * as validators from '../validators/scheduling.validator';

const router = Router();

// GET /api/v1/scheduling/manager-availability
router.get(
    '/manager-availability', 
    validators.validateAvailabilityRequest, 
    schedulingController.getAvailability
);

// POST /api/v1/scheduling/book-meeting
router.post(
    '/book-meeting', 
    validators.validateBookMeetingRequest, 
    schedulingController.bookMeeting
);

export default router;