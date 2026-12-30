export interface User {
    id: string;
    email: string;
    wallet: {
        id: string;
        balance: number;
        user: string;
    };
}
