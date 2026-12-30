import { TrackingStatus } from '@/enums';

interface Range {
    id: string;
    frameStart: number;
    frameEnd: number;
}

export interface Tracking {
    id: string;
    status: TrackingStatus;
    ranges: Range[];
    extension: string;
    frame_rate: string;
    file_path: string;
    frames: number;
    total_seconds: string;
    date_created: string;
}
