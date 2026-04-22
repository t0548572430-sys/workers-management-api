import { mockAvailableSlots } from '../db/mockDb';
import { ManagerAvailabilityResponse, MeetingConfirmation } from '../types/scheduling.types';

export const getManagerAvailability = async (employeeId: string, daysAhead?: string): Promise<ManagerAvailabilityResponse> => {
    // בעתיד: קריאה ל-DB או ל-API של יומנים לפי employeeId
    return {
        manager_name: "יואב",
        available_slots: mockAvailableSlots
    };
};

export const bookMeeting = async (employeeId: string, slotId: string, meetingType?: string): Promise<MeetingConfirmation> => {
    // מציאת הפגישה במאגר
    const selectedSlot = mockAvailableSlots.find(slot => slot.slot_id === slotId);
    
    if (!selectedSlot) {
        throw new Error("Slot not found or no longer available.");
    }

    return {
        message: "Meeting successfully scheduled.",
        manager_name: "יואב",
        scheduled_time: selectedSlot.time_string,
        meeting_link: "https://zoom.us/j/123456789",
        calendar_invite_sent: true
    };
};