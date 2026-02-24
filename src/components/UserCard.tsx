import React, { useState } from 'react';
import type { User } from '../api/users';
import { Mail, MapPin, Building2, ArrowRight } from 'lucide-react';
import UserModal from './UserModal';

interface UserCardProps {
    user: User;
}

const initials = (name: string) =>
    name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

const avatarPalette = [
    { bg: '#EFF6FF', text: '#1D4ED8' },
    { bg: '#F5F3FF', text: '#6D28D9' },
    { bg: '#ECFDF5', text: '#065F46' },
    { bg: '#FFF7ED', text: '#C2410C' },
    { bg: '#FDF2F8', text: '#9D174D' },
    { bg: '#F0FDFA', text: '#0F766E' },
];

const UserCard: React.FC<UserCardProps> = ({ user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const palette = avatarPalette[user.id % avatarPalette.length];

    return (
        <>
            <div
                className="animate-slide-up group bg-white rounded-2xl p-6 border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${(user.id - 1) * 50}ms` }}
                onClick={() => setIsModalOpen(true)}
            >
                <div className="flex items-center gap-4 mb-5">
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
                        style={{ backgroundColor: palette.bg, color: palette.text }}
                    >
                        {initials(user.name)}
                    </div>
                    <div className="min-w-0">
                        <p className="font-semibold text-slate-800 truncate leading-snug">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">@{user.username}</p>
                    </div>
                </div>

                <div className="space-y-2.5">
                    <Row icon={<Mail size={13} />} value={user.email} />
                    <Row icon={<Building2 size={13} />} value={user.company.name} />
                    <Row icon={<MapPin size={13} />} value={user.address.city} />
                </div>

                <div className="mt-5 pt-4 border-t border-slate-50 flex justify-end">
                    <button
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                        onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
                    >
                        View profile
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            </div>

            {isModalOpen && (
                <UserModal user={user} onClose={() => setIsModalOpen(false)} />
            )}
        </>
    );
};

const Row: React.FC<{ icon: React.ReactNode; value: string }> = ({ icon, value }) => (
    <div className="flex items-center gap-2.5 text-slate-500">
        <span className="text-slate-400 shrink-0">{icon}</span>
        <span className="text-sm truncate">{value}</span>
    </div>
);

export default UserCard;
