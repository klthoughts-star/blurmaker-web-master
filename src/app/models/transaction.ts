import { Tracking } from './tracking';
import { TransactionType } from '@/enums';
export interface Transaction {
    id: number;
    date_created: string;
    type: TransactionType;
    amount: number;
    tracking?: Tracking;
}
