import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../api/users';
import UserCard from './UserCard';
import { Loader2, AlertCircle, Users } from 'lucide-react';

const UserList: React.FC = () => {
    const { data: users, isLoading, error } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    });

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-64 gap-4">
                <Loader2 className="animate-spin text-blue-600" size={40} />
                <p className="text-slate-400 font-medium">Fetching users...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-64 gap-4 bg-red-50 rounded-2xl p-10">
                <AlertCircle className="text-red-500" size={40} />
                <div className="text-center">
                    <p className="text-red-600 font-bold text-lg">Failed to load users</p>
                    <p className="text-red-400 text-sm mt-1">Please check your network connection.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
                    <Users size={20} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-900">User Directory</h2>
                    <p className="text-sm text-slate-400">{users?.length} registered users</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {users?.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
};

export default UserList;
