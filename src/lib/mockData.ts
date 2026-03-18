import { Ride } from "./types";

export const mockRides: Ride[] = [
    {
        id: '1',
        userId: 'user1',
        userName: 'Rahul Sharma',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
        source: 'Delhi',
        destination: 'Chandigarh',
        date: '2024-03-20',
        time: '08:00 AM',
        gender: 'male',
    },
    {
        id: '2',
        userId: 'user2',
        userName: 'Anjali Gupta',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali',
        source: 'Delhi',
        destination: 'Chandigarh',
        date: '2024-03-20',
        time: '09:30 AM',
        gender: 'female',
    },
    {
        id: '3',
        userId: 'user3',
        userName: 'Vikram Singh',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
        source: 'Mumbai',
        destination: 'Pune',
        date: '2024-03-21',
        time: '07:00 AM',
        gender: 'male',
    }
];
