export interface User {
    uid: string;
    name: string;
    gender?: 'male' | 'female' | 'other';
    photoURL?: string;
    rating: number;
    wallet: number;
    freeUnlocks?: number;
    subscription?: {
        type: '1-route' | '3-routes' | 'all-routes';
        expiresAt: number;
    };
}

export interface Ride {
    id: string;
    userId: string;
    userName: string;
    userPhoto?: string;
    source: string;
    destination: string;
    date: string;
    time: string;
    gender?: string;
}

export interface Match {
    id: string;
    user1Id: string;
    user2Id: string;
    rideId: string;
    status: 'pending' | 'accepted' | 'completed';
    createdAt: number;
    chatUnlocked: boolean;
}

export interface Message {
    id: string;
    senderId: string;
    text: string;
    createdAt: number;
}
