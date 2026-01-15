
import React, { useState } from 'react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Pro' | 'User';
  status: 'Active' | 'Suspended';
  lastActive: string;
}

const AdminView: React.FC = () => {
  const [users] = useState<AdminUser[]>([
    { id: '1', name: 'John Doe', email: 'j.doe@example.com', role: 'Admin', status: 'Active', lastActive: '2 mins ago' },
    { id: '2', name: 'Sarah Smith', email: 's.smith@crypto.com', role: 'Pro', status: 'Active', lastActive: '4 hours ago' },
    { id: '3', name: 'Mike Jones', email: 'mike.j@gmail.com', role: 'User', status: 'Suspended', lastActive: '2 days ago' },
    { id: '4', name: 'Alex Wong', email: 'alex.w@tech.net', role: 'User', status: 'Active', lastActive: '1 day ago' },
    { id: '5', name: 'Emma Davis', email: 'emma.d@studio.io', role: 'Pro', status: 'Active', lastActive: '12 mins ago' },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-black dark:text-white">Admin Console</h1>
          <p className="text-gray-500 dark:text-gray-400">System monitoring and user management.</p>
        </div>
        <div className="flex items-center gap-3">
             <span className="flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-black dark:text-white text-xs font-bold uppercase tracking-widest">System Healthy</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: '12,405', change: '+124 today', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
          { label: 'Server Load', value: '24%', change: 'Optimal', icon: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01' },
          { label: '24h Volume', value: '$4.2M', change: '+8.5%', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
          { label: 'Pending KYC', value: '12', change: 'Action Req.', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-black dark:text-white">
               <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
               </svg>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold font-outfit text-black dark:text-white mb-2">{stat.value}</h3>
            <span className="text-xs font-bold text-black dark:text-white bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700">{stat.change}</span>
          </div>
        ))}
      </div>

      <div className="w-full">
        {/* User Management Table */}
        <div className="glass-panel rounded-3xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h2 className="text-lg font-bold font-outfit text-black dark:text-white">User Management</h2>
            <div className="flex gap-2">
               <input type="text" placeholder="Search users..." className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-xs text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white placeholder:text-gray-400" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">User</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Role</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Last Active</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-black dark:bg-white flex items-center justify-center text-xs font-bold text-white dark:text-black">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-black dark:text-white">{user.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        user.role === 'Admin' ? 'bg-black dark:bg-white text-white dark:text-black' : 
                        user.role === 'Pro' ? 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200' : 
                        'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`flex items-center gap-1.5 text-xs font-medium text-black dark:text-white`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-black dark:bg-white' : 'bg-gray-400'}`}></span>
                          {user.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500 dark:text-gray-400">{user.lastActive}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminView;
