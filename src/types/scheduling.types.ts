export interface AvailableSlot {
    slot_id: string;
    date: string;
    time_string: string;
    start_time: string;
    end_time: string;
}

export interface ManagerAvailabilityResponse {
    manager_name: string;
    available_slots: AvailableSlot[];
}

export interface BookMeetingRequest {
    employee_id: string;
    slot_id: string;
    meeting_type?: string;
}

export interface MeetingConfirmation {
    message: string;
    manager_name: string;
    scheduled_time: string;
    meeting_link: string;
    calendar_invite_sent: boolean;
}