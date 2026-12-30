import { secondsToMilliseconds } from 'date-fns';

export const secondsToTime = (seconds: number): string | undefined => {
    if (!seconds) return '00:00:00';
    return new Date(secondsToMilliseconds(seconds))?.toISOString().slice(11).split('.').shift();
};
