import React from 'react';
import type { User } from '../api/users';
import { X, Mail, Phone, Globe, MapPin, Building2, Briefcase } from 'lucide-react';

interface UserModalProps {
    user: User;
    onClose: () => void;
}

const avatarPalette = [
    { bg: '#EFF6FF', text: '#1D4ED8', banner: 'linear-gradient(135deg,#3B82F6,#6366F1)' },
    { bg: '#F5F3FF', text: '#6D28D9', banner: 'linear-gradient(135deg,#7C3AED,#A855F7)' },
    { bg: '#ECFDF5', text: '#065F46', banner: 'linear-gradient(135deg,#10B981,#14B8A6)' },
    { bg: '#FFF7ED', text: '#C2410C', banner: 'linear-gradient(135deg,#F97316,#EF4444)' },
    { bg: '#FDF2F8', text: '#9D174D', banner: 'linear-gradient(135deg,#EC4899,#D946EF)' },
    { bg: '#F0FDFA', text: '#0F766E', banner: 'linear-gradient(135deg,#06B6D4,#0EA5E9)' },
];

const initials = (name: string) =>
    name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

const UserModal: React.FC<UserModalProps> = ({ user, onClose }) => {
    const palette = avatarPalette[user.id % avatarPalette.length];

    return (
        <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center animate-fade-in"
            style={{ backgroundColor: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
        >
            <div
                className="bg-white w-full sm:max-w-md sm:mx-4 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-zoom-in"
                style={{ maxHeight: '95dvh' }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Banner */}
                <div className="relative h-28 sm:h-32 shrink-0" style={{ background: palette.banner }}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center text-white transition-colors"
                        aria-label="Close"
                    >
                        <X size={16} />
                    </button>

                    {/* Mobile drag handle */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-white/40 sm:hidden" />

                    <div className="absolute -bottom-8 left-5 sm:left-6">
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black border-4 border-white shadow-lg"
                            style={{ backgroundColor: palette.bg, color: palette.text }}
                        >
                            {initials(user.name)}
                        </div>
                    </div>
                </div>

                {/* Scrollable content */}
                <div className="overflow-y-auto" style={{ maxHeight: 'calc(95dvh - 7rem)' }}>
                    <div className="pt-12 pb-6 px-5 sm:px-6">
                        {/* Name & badge */}
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-slate-900 leading-snug">{user.name}</h2>
                            <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                <span
                                    className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                                    style={{ backgroundColor: palette.bg, color: palette.text }}
                                >
                                    @{user.username}
                                </span>
                                <span className="text-xs text-slate-400">ID #{user.id}</span>
                            </div>
                        </div>

                        {/* Info rows */}
                        <div className="space-y-2">
                            <InfoRow
                                icon={<Mail size={14} />}
                                label="Email"
                                value={user.email}
                                palette={palette}
                            />
                            <InfoRow
                                icon={<Phone size={14} />}
                                label="Phone"
                                value={user.phone}
                                palette={palette}
                            />
                            <InfoRow
                                icon={<Globe size={14} />}
                                label="Website"
                                value={user.website}
                                palette={palette}
                            />
                            <InfoRow
                                icon={<Building2 size={14} />}
                                label="Company"
                                value={user.company.name}
                                sub={user.company.catchPhrase}
                                palette={palette}
                            />
                            <InfoRow
                                icon={<MapPin size={14} />}
                                label="Address"
                                value={`${user.address.street}, ${user.address.suite}`}
                                sub={`${user.address.city} ${user.address.zipcode}`}
                                palette={palette}
                            />
                            <InfoRow
                                icon={<Briefcase size={14} />}
                                label="Business"
                                value={user.company.bs}
                                palette={palette}
                            />
                        </div>

                        <button
                            onClick={onClose}
                            className="mt-6 w-full py-3 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[.98]"
                            style={{ background: palette.banner }}
                        >
                            Close Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoRow: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string;
    sub?: string;
    palette: { bg: string; text: string };
}> = ({ icon, label, value, sub, palette }) => (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50">
        <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
            style={{ backgroundColor: palette.bg, color: palette.text }}
        >
            {icon}
        </div>
        <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
            <p className="text-sm font-medium text-slate-800 break-words mt-0.5">{value}</p>
            {sub && <p className="text-xs text-slate-400 break-words mt-0.5">{sub}</p>}
        </div>
    </div>
);

export default UserModal;
