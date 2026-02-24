import React from 'react';
import type { User } from '../api/users';
import { X, Mail, Phone, Globe, MapPin, Building2, User as UserIcon } from 'lucide-react';

interface UserModalProps {
    user: User;
    onClose: () => void;
}

const avatarGradients = [
    'from-blue-500 to-indigo-600',
    'from-violet-500 to-purple-600',
    'from-emerald-500 to-teal-600',
    'from-rose-500 to-pink-600',
    'from-amber-500 to-orange-600',
    'from-cyan-500 to-sky-600',
];

const UserModal: React.FC<UserModalProps> = ({ user, onClose }) => {
    const gradient = avatarGradients[user.id % avatarGradients.length];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
            style={{ backgroundColor: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(8px)' }}
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-zoom-in"
                onClick={(e) => e.stopPropagation()}
            >
                <div className={`relative h-36 bg-gradient-to-br ${gradient}`}>
                    <div className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
                    />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors duration-200"
                        aria-label="Close modal"
                    >
                        <X size={18} />
                    </button>
                    <div className="absolute -bottom-10 left-8">
                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-3xl font-black shadow-xl border-4 border-white`}>
                            {user.name.charAt(0)}
                        </div>
                    </div>
                </div>

                <div className="pt-14 pb-8 px-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-black text-slate-900 leading-tight">{user.name}</h2>
                        <div className="flex items-center gap-2 mt-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
                                @{user.username}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="text-sm text-slate-400">ID #{user.id}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        <InfoRow icon={<Mail size={16} />} label="Email" value={user.email} color="blue" />
                        <InfoRow icon={<Phone size={16} />} label="Phone" value={user.phone} color="emerald" />
                        <InfoRow icon={<Globe size={16} />} label="Website" value={user.website} color="violet" />
                        <InfoRow
                            icon={<Building2 size={16} />}
                            label="Company"
                            value={user.company.name}
                            sub={user.company.catchPhrase}
                            color="amber"
                        />
                        <InfoRow
                            icon={<MapPin size={16} />}
                            label="Address"
                            value={`${user.address.street}, ${user.address.suite}`}
                            sub={`${user.address.city} — ${user.address.zipcode}`}
                            color="rose"
                        />
                        <InfoRow icon={<UserIcon size={16} />} label="Catchphrase" value={user.company.bs} color="slate" />
                    </div>

                    <button
                        onClick={onClose}
                        className="mt-8 w-full py-3.5 bg-slate-900 hover:bg-slate-800 active:scale-[.98] text-white font-bold rounded-2xl transition-all duration-200 shadow-lg shadow-slate-900/10"
                    >
                        Close Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

type ColorKey = 'blue' | 'emerald' | 'violet' | 'amber' | 'rose' | 'slate';

const colorMap: Record<ColorKey, string> = {
    blue: 'bg-blue-50 text-blue-500',
    emerald: 'bg-emerald-50 text-emerald-500',
    violet: 'bg-violet-50 text-violet-500',
    amber: 'bg-amber-50 text-amber-500',
    rose: 'bg-rose-50 text-rose-500',
    slate: 'bg-slate-100 text-slate-500',
};

const InfoRow: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string;
    sub?: string;
    color: ColorKey;
}> = ({ icon, label, value, sub, color }) => (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors duration-200">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${colorMap[color]}`}>
            {icon}
        </div>
        <div className="min-w-0">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{label}</p>
            <p className="text-sm font-semibold text-slate-800 truncate mt-0.5">{value}</p>
            {sub && <p className="text-xs text-slate-400 truncate mt-0.5">{sub}</p>}
        </div>
    </div>
);

export default UserModal;
