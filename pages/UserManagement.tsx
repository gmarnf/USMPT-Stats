
import React, { useState } from 'react';
import { users as initialUsers } from '../data';
import { User } from '../types';

const UserRow: React.FC<{ user: User, onRoleChange: (id: string, role: User['role']) => void }> = ({ user, onRoleChange }) => (
    <tr>
        <td className="p-4 whitespace-nowrap">
            <div className="flex items-center gap-3">
                <img className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" src={user.avatar} alt={`${user.name} avatar`} />
                <span className="font-medium text-white">{user.name}</span>
            </div>
        </td>
        <td className="p-4 text-text-secondary whitespace-nowrap">{user.email}</td>
        <td className="p-4 whitespace-nowrap">
            <select
                className="form-select w-full max-w-[120px] bg-surface-accent border-none text-white rounded-lg focus:ring-primary focus:border-primary"
                value={user.role}
                onChange={(e) => onRoleChange(user.id, e.target.value as User['role'])}
            >
                <option>Admin</option>
                <option>Coach</option>
                <option>Player</option>
            </select>
        </td>
        <td className="p-4 whitespace-nowrap">
            <div className="flex items-center justify-end gap-2">
                <button className="p-2 text-text-secondary hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>edit</span>
                </button>
                <button className="p-2 text-text-secondary hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>delete</span>
                </button>
            </div>
        </td>
    </tr>
);


const UserManagement: React.FC = () => {
    const [users, setUsers] = useState<User[]>(initialUsers);

    const handleRoleChange = (id: string, role: User['role']) => {
        setUsers(currentUsers => currentUsers.map(u => u.id === id ? { ...u, role } : u));
    };

    return (
        <main className="flex-1 p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-wrap justify-between gap-3 mb-6">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">User & Role Management</h1>
                </div>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                    <div className="flex-1 min-w-[280px] max-w-md">
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">search</span>
                            <input className="form-input w-full bg-surface-accent border-none rounded-lg h-12 pl-10 pr-4 text-white placeholder:text-text-secondary" placeholder="Search by name or email..." />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-primary text-white gap-2 text-sm font-bold tracking-[0.015em] min-w-0 px-5 hover:bg-primary/90 transition-colors">
                            <span className="material-symbols-outlined fill" style={{ fontSize: '20px' }}>add</span>
                            <span className="truncate">Add User</span>
                        </button>
                    </div>
                </div>

                <div className="mt-4 bg-surface-dark rounded-xl overflow-hidden border border-white/10">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-surface-accent/50">
                                <tr>
                                    <th className="p-4 text-sm font-semibold text-text-secondary uppercase tracking-wider">Name</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary uppercase tracking-wider">Email</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary uppercase tracking-wider">Role</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                {users.map(user => <UserRow key={user.id} user={user} onRoleChange={handleRoleChange}/>)}
                            </tbody>
                        </table>
                    </div>
                     <div className="flex items-center justify-between p-4 border-t border-white/10">
                        <span className="text-sm text-text-secondary">Showing 1 to 5 of 20 results</span>
                        <div className="flex items-center gap-2">
                            <button className="flex items-center justify-center size-8 rounded-lg text-text-secondary hover:bg-white/10 hover:text-white transition-colors"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>chevron_left</span></button>
                            <button className="flex items-center justify-center size-8 rounded-lg bg-primary text-white">1</button>
                            <button className="flex items-center justify-center size-8 rounded-lg text-text-secondary hover:bg-white/10 hover:text-white transition-colors">2</button>
                            <button className="flex items-center justify-center size-8 rounded-lg text-text-secondary hover:bg-white/10 hover:text-white transition-colors">3</button>
                            <button className="flex items-center justify-center size-8 rounded-lg text-text-secondary hover:bg-white/10 hover:text-white transition-colors"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>chevron_right</span></button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default UserManagement;
