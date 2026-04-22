import { AvailableSlot } from '../types/scheduling.types';

export const mockAvailableSlots: AvailableSlot[] = [
    {
        slot_id: "slot_001",
        date: "2026-04-22",
        time_string: "מחר ב-10:00 בבוקר",
        start_time: "2026-04-22T10:00:00Z",
        end_time: "2026-04-22T10:30:00Z"
    },
    {
        slot_id: "slot_002",
        date: "2026-04-22",
        time_string: "מחר ב-14:00 בצהריים",
        start_time: "2026-04-22T14:00:00Z",
        end_time: "2026-04-22T14:30:00Z"
    }
];