import React, { useState, useEffect, useCallback, useMemo } from 'react';

// --- MOCK DATA  ---
const initialData = {
    members: [
        { id: 1, name: 'Priya Sharma', email: 'priya.sharma@email.com', phone: '9876543210', plan: 'Gold', status: 'Active', joinDate: '2023-01-15', trainerId: 1, progress: { weight: [{ date: '2023-07-01', value: 65 }, { date: '2023-08-01', value: 64 }, { date: '2023-09-01', value: 63 }], benchPress: [{ date: '2023-07-01', value: 30 }, { date: '2023-08-01', value: 32 }, { date: '2023-09-01', value: 35 }], workouts: [{ id: 1, date: '2023-09-05', exercise: 'Deadlift', sets: 3, reps: 8, weight: 50 }, { id: 2, date: '2023-09-03', exercise: 'Squat', sets: 4, reps: 10, weight: 45 }] }, goals: { currentWeight: 63, targetWeight: 60, benchPressCurrent: 35, benchPressGoal: 40 }, workoutPlan: '3-day split: Push, Pull, Legs. Focus on progressive overload. 2 days of cardio.', dietPlan: { name: 'Balanced Diet', details: 'Breakfast: Poha/Upma\nLunch: Roti, Dal, Sabzi, Salad\nSnack: Sprouts/Fruit\nDinner: Paneer/Chicken curry with brown rice' }, renewalDate: '2024-01-15' },
        { id: 2, name: 'Rohan Verma', email: 'rohan.verma@email.com', phone: '9876543211', plan: 'Silver', status: 'Active', joinDate: '2023-02-20', trainerId: 2, progress: { weight: [{ date: '2023-07-10', value: 82 }, { date: '2023-08-10', value: 81 }, { date: '2023-09-10', value: 80 }], benchPress: [{ date: '2023-07-10', value: 75 }, { date: '2023-08-10', value: 78 }, { date: '2023-09-10', value: 80 }], workouts: [{ id: 3, date: '2023-09-06', exercise: 'Bench Press', sets: 5, reps: 5, weight: 80 }] }, goals: { currentWeight: 80, targetWeight: 78, benchPressCurrent: 80, benchPressGoal: 90 }, workoutPlan: 'Focus on strength training with compound lifts. 4x a week. HIIT once a week.', dietPlan: { name: 'High-Protein Diet', details: 'Breakfast: Eggs/Oats\nLunch: Chicken breast, Roti, Salad\nSnack: Protein shake\nDinner: Fish/Tofu with vegetables' }, renewalDate: '2023-12-20' },
        { id: 3, name: 'Aarav Patel', email: 'aarav.patel@email.com', phone: '9876543212', plan: 'Bronze', status: 'Inactive', joinDate: '2022-11-10', trainerId: 1, progress: { workouts: [] }, goals: {}, workoutPlan: 'Beginner full-body workout. 2x a week.', dietPlan: null, renewalDate: '2023-11-10' },
        { id: 4, name: 'Ananya Reddy', email: 'ananya.r@email.com', phone: '9876543213', plan: 'Gold', status: 'Active', joinDate: '2023-03-05', trainerId: 3, progress: { weight: [{ date: '2023-07-15', value: 58 }, { date: '2023-08-15', value: 57.5 }, { date: '2023-09-15', value: 57 }], benchPress: [{ date: '2023-07-15', value: 25 }, { date: '2023-08-15', value: 27 }, { date: '2023-09-15', value: 28 }], workouts: [] }, goals: { currentWeight: 57, targetWeight: 55, benchPressCurrent: 28, benchPressGoal: 35 }, workoutPlan: 'Functional training and Zumba classes for cardio fitness.', dietPlan: { name: 'Calorie Deficit Diet', details: 'Breakfast: Smoothie\nLunch: Quinoa salad\nSnack: Nuts\nDinner: Soup and grilled vegetables' }, renewalDate: '2024-03-05' },
    ],
    trainers: [
        { id: 1, name: 'Vikram Singh', email: 'vikram.s@flexfit.com', specialization: 'Strength & Conditioning' },
        { id: 2, name: 'Sneha Gupta', email: 'sneha.g@flexfit.com', specialization: 'Yoga & Wellness' },
        { id: 3, name: 'Karan Malhotra', email: 'karan.m@flexfit.com', specialization: 'CrossFit & Functional Fitness' },
    ],
    classes: [
        { id: 1, name: 'Power Yoga', trainerId: 2, day: 'Monday', time: '18:00', capacity: 20, enrolled: [1, 4] },
        { id: 2, name: 'Desi Bhangra Workout', trainerId: 1, day: 'Tuesday', time: '19:00', capacity: 25, enrolled: [2] },
        { id: 3, name: 'Masala Bhangra', trainerId: 3, day: 'Wednesday', time: '17:30', capacity: 25, enrolled: [1, 2, 4] },
        { id: 4, name: 'Morning Meditation', trainerId: 2, day: 'Friday', time: '08:00', capacity: 30, enrolled: [] },
        { id: 5, name: 'Strength 101', trainerId: 1, day: 'Thursday', time: '19:00', capacity: 15, enrolled: [] },
    ],
    finances: {
        monthlyRevenue: [
            { month: 'Apr', revenue: 580000 }, { month: 'May', revenue: 710000 }, { month: 'Jun', revenue: 850000 },
            { month: 'Jul', revenue: 820000 }, { month: 'Aug', revenue: 910000 }, { month: 'Sep', revenue: 950000 }
        ],
        payments: [
            { id: 1, memberId: 1, memberName: 'Priya Sharma', date: '2023-09-01', amount: 2500, type: 'Monthly Fee' },
            { id: 2, memberId: 2, memberName: 'Rohan Verma', date: '2023-09-02', amount: 2000, type: 'Monthly Fee' },
            { id: 3, memberId: 4, memberName: 'Ananya Reddy', date: '2023-09-03', amount: 15000, type: 'Annual Renewal' }
        ]
    },
    enquiries: [
        { id: 1, name: 'Sameer Kumar', phone: '9123456789', date: '2023-09-14', status: 'Follow-up', notes: 'Interested in annual plan.' },
        { id: 2, name: 'Isha Nair', phone: '9123456788', date: '2023-09-12', status: 'Joined', notes: 'Joined the Gold plan.' },
        { id: 3, name: 'Aditya Rao', phone: '9123456787', date: '2023-09-10', status: 'Not Interested', notes: 'Found location too far.' },
    ],
    announcements: [
        { id: 1, title: 'Diwali Fitness Challenge!', content: 'Join our 4-week Diwali fitness challenge. Get in shape before the festivities!', date: '2023-09-15' },
        { id: 2, title: 'New Yoga Mats', content: 'Brand new, high-quality yoga mats are now available in the studio.', date: '2023-09-10' },
    ],
    messages: [
        { id: 1, from: 'member', to: 'trainer', memberId: 1, trainerId: 1, text: 'Hi Vikram, can we check my deadlift form tomorrow?', timestamp: '2023-09-20T10:00:00Z' },
        { id: 2, from: 'trainer', to: 'member', memberId: 1, trainerId: 1, text: 'Of course, Priya. Let\'s do it.', timestamp: '2023-09-20T10:05:00Z' },
        { id: 3, from: 'member', to: 'trainer', memberId: 3, trainerId: 1, text: 'Starting back at the gym today. Any tips?', timestamp: '2023-09-21T09:00:00Z' },
    ]
};

// --- ICONS (as inline SVG components) ---
const ChartBarIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>);
const UsersIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 006-5.197M3 21a6 6 0 019-5.197" /></svg>);
const RupeeIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6m-5 4h4m-8 4h10M6 12h1m11 0h1M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" /></svg>);
const CalendarIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>);
const BellIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>);
const PlusIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>);
const XIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>);
const DumbbellIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.4 14.4 9.6 9.6M18 6 6 18" /><path d="m21 21-1.5-1.5M3 3l1.5 1.5" /><path d="M21 3 3 21" /><path d="M3.5 8.5 9 14" /><path d="m15 4 5 5" /><path d="M4 15l5 5" /></svg>);
const MessageSquareIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>);
const TargetIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="2" /><circle cx="12" cy="12" r="6" strokeWidth="2" /><circle cx="12" cy="12" r="2" strokeWidth="2" /></svg>);
const ClipboardListIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const LogoutIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const MenuIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>);
const BookOpenIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>);
const PhoneIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>);
const TrashIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" /></svg>;
const PencilIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>;
const ChevronLeftIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>;
const SendIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;


// --- REUSABLE COMPONENTS ---
const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-all duration-300 ease-out scale-95" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-5 border-b border-slate-700">
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1 rounded-full"><XIcon className="w-6 h-6" /></button>
                </div>
                <div className="p-6 max-h-[70vh] overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

const KPICard = ({ title, value, icon, change, changeType }) => (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700">
        <div className="flex items-center justify-between">
            <p className="text-slate-300 text-sm font-medium">{title}</p>
            <div className="bg-slate-700 p-2 rounded-full">{icon}</div>
        </div>
        <p className="text-3xl font-bold text-white mt-2">{value}</p>
        {change && <p className={`text-sm mt-1 ${changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>{change}</p>}
    </div>
);

const BarChart = ({ data, title }) => {
    if (!data || data.length === 0) return <div>No data for Bar Chart</div>;
    const maxValue = Math.max(...data.map(d => d.revenue));
    const formatCurrency = (value) => `₹${(value / 100000).toFixed(1)}L`;

    return (
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
            <div className="flex justify-around items-end h-64">
                {data.map((item, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="w-8 md:w-10 bg-indigo-500 rounded-t-lg hover:bg-indigo-400 transition-all" style={{ height: `${(item.revenue / maxValue) * 100}%` }} title={formatCurrency(item.revenue)}></div>
                        <p className="text-xs text-slate-400 mt-2">{item.month}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const LineChart = ({ data, title, color = 'stroke-cyan-400' }) => {
    if (!data || data.length < 2) {
        return (
            <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg text-center border border-slate-700"><h3 className="text-lg font-bold text-white mb-4">{title}</h3><p className="text-slate-400">Not enough data for chart.</p></div>
        );
    }
    const width = 500, height = 200, padding = 30;
    const maxX = data.length - 1;
    const minVal = Math.min(...data.map(p => p.value));
    const maxVal = Math.max(...data.map(p => p.value));
    const getX = (index) => padding + (index / maxX) * (width - 2 * padding);
    const getY = (value) => height - padding - ((value - minVal) / (maxVal - minVal || 1)) * (height - 2 * padding);
    const path = data.map((point, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(point.value)}`).join(' ');

    return (
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
                <path d={path} fill="none" className={color} strokeWidth="3" />
                {data.map((point, i) => (<circle key={i} cx={getX(i)} cy={getY(point.value)} r="4" className="fill-current text-cyan-300" />))}
            </svg>
        </div>
    );
};

const Input = ({ name, placeholder, value, onChange, type = "text" }) => (
    <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
);

const Select = ({ name, value, onChange, children }) => (
    <select name={name} value={value} onChange={onChange} className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500">
        {children}
    </select>
);

const Textarea = ({ name, placeholder, value, onChange }) => (
    <textarea name={name} placeholder={placeholder} value={value} onChange={onChange} rows="3" className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
);


// --- ADMIN SUB-COMPONENTS ---
const AdminDashboardView = ({ data }) => {
    const activeMembers = data.members.filter(m => m.status === 'Active').length;
    const latestRevenue = data.finances.monthlyRevenue[data.finances.monthlyRevenue.length - 1]?.revenue || 0;
    return (
        <div style={{ 
            width: '1265px'
        }}>
            <h1 className="text-3xl font-bold text-white mb-6">Admin Dashboard</h1>
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <KPICard title="Total Revenue (Month)" value={`₹${(latestRevenue / 100000).toFixed(1)}L`} icon={<RupeeIcon className="w-6 h-6 text-green-400" />} change="+10% from last month" changeType="increase" />
                    <KPICard title="Active Members" value={activeMembers} icon={<UsersIcon className="w-6 h-6 text-cyan-400" />} change="+5 new this month" changeType="increase" />
                    <KPICard title="Total Enquiries" value={data.enquiries.length} icon={<PhoneIcon className="w-6 h-6 text-amber-400" />} change="+3 this week" changeType="increase" />
                    <KPICard title="Classes Today" value={data.classes.filter(c => c.day === new Date().toLocaleString('en-us', { weekday: 'long' })).length} icon={<CalendarIcon className="w-6 h-6 text-violet-400" />} />
                </div>
                <BarChart data={data.finances.monthlyRevenue} title="Monthly Revenue (Last 6 Months)" />
            </div>
        </div>
    );
};

const AdminManagementView = ({ title, items, columns, handleAddItem, handleEditItem, handleDeleteItem, itemType }) => {
    return (
        <div>
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-white">{title}</h1>
                <button onClick={handleAddItem} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2">
                    <PlusIcon className="w-5 h-5" /> Add {itemType}
                </button>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-800">
                            <tr className="border-b border-slate-700 text-slate-400 text-sm">
                                {columns.map(col => <th key={col.key} className="p-4 font-medium whitespace-nowrap">{col.label}</th>)}
                                <th className="p-4 font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(item => (
                                <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-700/50">
                                    {columns.map(col => (
                                        <td key={`${item.id}-${col.key}`} className="p-4 text-slate-300 whitespace-nowrap">
                                            {col.render ? col.render(item) : item[col.key]}
                                        </td>
                                    ))}
                                    <td className="p-4">
                                        <div className="flex gap-4">
                                            <button onClick={() => handleEditItem(item)} className="text-slate-400 hover:text-indigo-400"><PencilIcon className="w-5 h-5" /></button>
                                            <button onClick={() => handleDeleteItem(item.id)} className="text-slate-400 hover:text-red-400"><TrashIcon className="w-5 h-5" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const AdminScheduleView = ({ data, handleOpenClassModal }) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const timeSlots = Array.from({ length: 14 }, (_, i) => `${(i + 7).toString().padStart(2, '0')}:00`); // 07:00 to 20:00

    const getClassForSlot = (day, time) => data.classes.find(c => c.day === day && c.time === time);

    return (
        <div>
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-white">Class Schedule</h1>
                <button onClick={() => handleOpenClassModal('class', { day: 'Monday', time: '09:00' })} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2">
                    <PlusIcon className="w-5 h-5" /> Schedule Class
                </button>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-lg p-4 overflow-x-auto">
                <div className="grid grid-cols-8 min-w-[1200px]">
                    <div className="text-slate-400"></div>
                    {days.map(day => <div key={day} className="text-center font-bold text-white p-2 sticky top-0 bg-slate-800/50">{day}</div>)}

                    {timeSlots.map(time => (
                        <React.Fragment key={time}>
                            <div className="p-2 text-sm text-slate-400 text-center">{time}</div>
                            {days.map(day => {
                                const classInSlot = getClassForSlot(day, time);
                                return (
                                    <div key={`${day}-${time}`}
                                        className="border border-slate-700 h-24 p-1 bg-slate-800 hover:bg-slate-700/50 transition-colors cursor-pointer"
                                        onClick={() => handleOpenClassModal(classInSlot ? 'viewClass' : 'class', classInSlot || { day, time })}
                                    >
                                        {classInSlot && (
                                            <div className="bg-indigo-600 text-white rounded-lg p-2 h-full text-xs flex flex-col justify-between">
                                                <p className="font-bold whitespace-nowrap overflow-hidden text-ellipsis">{classInSlot.name}</p>
                                                <p className="text-indigo-200">{data.trainers.find(t => t.id === classInSlot.trainerId)?.name}</p>
                                                <p className="text-indigo-200">{classInSlot.enrolled.length} / {classInSlot.capacity}</p>
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

const AdminFinancialsView = ({ data, handleOpenPaymentModal }) => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">Financials</h1>
            <div className="space-y-6">
                <BarChart data={data.finances.monthlyRevenue} title="Monthly Revenue" />

                <div className="flex flex-wrap justify-between items-center gap-4">
                    <h2 className="text-xl font-bold text-white">Transaction History</h2>
                    <button onClick={() => handleOpenPaymentModal('payment')} className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2">
                        <PlusIcon className="w-5 h-5" /> Log Payment
                    </button>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-800">
                                <tr className="border-b border-slate-700 text-slate-400 text-sm">
                                    <th className="p-4 font-medium whitespace-nowrap">Member Name</th>
                                    <th className="p-4 font-medium whitespace-nowrap">Date</th>
                                    <th className="p-4 font-medium whitespace-nowrap">Amount</th>
                                    <th className="p-4 font-medium whitespace-nowrap">Payment Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...data.finances.payments].sort((a, b) => new Date(b.date) - new Date(a.date)).map(payment => (
                                    <tr key={payment.id} className="border-b border-slate-800 hover:bg-slate-700/50">
                                        <td className="p-4 text-slate-300">{payment.memberName}</td>
                                        <td className="p-4 text-slate-300">{payment.date}</td>
                                        <td className="p-4 text-slate-300">₹{payment.amount.toLocaleString('en-IN')}</td>
                                        <td className="p-4 text-slate-300">{payment.type}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- MAIN ADMIN DASHBOARD ---
const AdminDashboard = ({ data, setData, activeView }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('');
    const [formData, setFormData] = useState({});

    const getCollectionName = (type) => {
        if (type === 'enquiry') return 'enquiries';
        if (type === 'class') return 'classes';
        return type.endsWith('s') ? type : type + 's';
    };

    const handleOpenModal = (type, initialData = {}) => {
        setModalType(type);
        setFormData(initialData);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseInt(value) : value }));
    };

    const handleSubmit = () => {
        if (modalType === 'payment') {
            const member = data.members.find(m => m.id === parseInt(formData.memberId));
            const newPayment = {
                id: Date.now(),
                memberId: parseInt(formData.memberId),
                memberName: member ? member.name : 'Unknown Member',
                date: new Date().toISOString().split('T')[0],
                amount: parseInt(formData.amount),
                type: formData.type
            };

            const currentMonth = new Date().toLocaleString('default', { month: 'short' });
            setData(prev => {
                const updatedPayments = [newPayment, ...prev.finances.payments];
                const updatedRevenue = [...prev.finances.monthlyRevenue];
                const monthIndex = updatedRevenue.findIndex(m => m.month === currentMonth);
                if (monthIndex > -1) {
                    updatedRevenue[monthIndex].revenue += newPayment.amount;
                }
                return { ...prev, finances: { payments: updatedPayments, monthlyRevenue: updatedRevenue } };
            });
        } else {
            const collection = getCollectionName(modalType);
            if (formData.id) {
                setData(prev => ({ ...prev, [collection]: prev[collection].map(item => item.id === formData.id ? formData : item) }));
            } else {
                const newItem = { ...formData, id: Date.now() };
                if (modalType === 'class') newItem.enrolled = [];
                if (modalType === 'member') newItem.joinDate = new Date().toISOString().split('T')[0];
                if (modalType === 'enquiry') newItem.date = new Date().toISOString().split('T')[0];
                setData(prev => ({ ...prev, [collection]: [newItem, ...prev[collection]] }));
            }
        }
        handleCloseModal();
    };

    const handleDelete = (id, itemType) => {
        const collection = getCollectionName(itemType);
        if (window.confirm('Are you sure you want to delete this item?')) {
            setData(prev => ({ ...prev, [collection]: prev[collection].filter(item => item.id !== id) }));
        }
    };

    const renderModalContent = () => {
        switch (modalType) {
            case 'member':
                return (<div className="space-y-4">
                    <Input name="name" placeholder="Full Name" value={formData.name || ''} onChange={handleChange} />
                    <Input name="email" placeholder="Email Address" value={formData.email || ''} onChange={handleChange} type="email" />
                    <Input name="phone" placeholder="Phone Number" value={formData.phone || ''} onChange={handleChange} />
                    <Select name="plan" value={formData.plan || 'Bronze'} onChange={handleChange}><option>Bronze</option><option>Silver</option><option>Gold</option></Select>
                    <Select name="status" value={formData.status || 'Active'} onChange={handleChange}><option>Active</option><option>Inactive</option></Select>
                    <Select name="trainerId" value={formData.trainerId || ''} onChange={handleChange}><option value="">Assign Trainer</option>{data.trainers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</Select>
                </div>);
            case 'trainer':
                return (<div className="space-y-4">
                    <Input name="name" placeholder="Full Name" value={formData.name || ''} onChange={handleChange} />
                    <Input name="email" placeholder="Email Address" value={formData.email || ''} onChange={handleChange} type="email" />
                    <Input name="specialization" placeholder="Specialization" value={formData.specialization || ''} onChange={handleChange} />
                </div>);
            case 'enquiry':
                return (<div className="space-y-4">
                    <Input name="name" placeholder="Full Name" value={formData.name || ''} onChange={handleChange} />
                    <Input name="phone" placeholder="Phone Number" value={formData.phone || ''} onChange={handleChange} />
                    <Select name="status" value={formData.status || 'Follow-up'} onChange={handleChange}><option>Follow-up</option><option>Joined</option><option>Not Interested</option></Select>
                    <Textarea name="notes" placeholder="Notes" value={formData.notes || ''} onChange={handleChange} />
                </div>);
            case 'class':
                return (<div className="space-y-4">
                    <Input name="name" placeholder="Class Name" value={formData.name || ''} onChange={handleChange} />
                    <Select name="trainerId" value={formData.trainerId || ''} onChange={handleChange}><option value="">Select Trainer</option>{data.trainers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</Select>
                    <Select name="day" value={formData.day || ''} onChange={handleChange}><option value="">Select Day</option>{['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => <option key={d} value={d}>{d}</option>)}</Select>
                    <Input name="time" placeholder="Time (e.g., 18:00)" value={formData.time || ''} onChange={handleChange} type="time" />
                    <Input name="capacity" placeholder="Capacity" value={formData.capacity || ''} onChange={handleChange} type="number" />
                </div>);
            case 'viewClass':
                const enrolledMembers = data.members.filter(m => formData.enrolled.includes(m.id));
                return (<div>
                    <h4 className="text-lg font-bold text-white mb-2">{formData.name}</h4>
                    <p className="text-slate-300 mb-1">Trainer: {data.trainers.find(t => t.id === formData.trainerId)?.name}</p>
                    <p className="text-slate-300 mb-4">Time: {formData.day} at {formData.time}</p>
                    <h5 className="font-semibold text-white mb-2">Enrolled Members ({enrolledMembers.length}/{formData.capacity})</h5>
                    <ul className="space-y-2 max-h-48 overflow-y-auto">{enrolledMembers.length > 0 ? enrolledMembers.map(m => <li key={m.id} className="text-slate-300 bg-slate-700 p-2 rounded-md">{m.name}</li>) : <p className="text-slate-400">No members enrolled yet.</p>}</ul>
                </div>);
            case 'payment':
                return (<div className="space-y-4">
                    <Select name="memberId" value={formData.memberId || ''} onChange={handleChange}><option value="">Select Member</option>{data.members.filter(m => m.status === 'Active').map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</Select>
                    <Input name="amount" placeholder="Amount (₹)" value={formData.amount || ''} onChange={handleChange} type="number" />
                    <Input name="type" placeholder="Payment Type (e.g., Monthly Fee)" value={formData.type || ''} onChange={handleChange} />
                </div>);
            default: return null;
        }
    }
 
    const views = {
        'dashboard': <AdminDashboardView data={data} />,
        'members': <AdminManagementView title="Member Management" items={data.members} itemType="Member" handleAddItem={() => handleOpenModal('member')} handleEditItem={(item) => handleOpenModal('member', item)} handleDeleteItem={(id) => handleDelete(id, 'member')} columns={[
            { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'plan', label: 'Plan' },
            { key: 'status', label: 'Status', render: (item) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'Active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>{item.status}</span> },
        ]} />,
        'trainers': <AdminManagementView title="Trainer Management" items={data.trainers} itemType="Trainer" handleAddItem={() => handleOpenModal('trainer')} handleEditItem={(item) => handleOpenModal('trainer', item)} handleDeleteItem={(id) => handleDelete(id, 'trainer')} columns={[
            { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'specialization', label: 'Specialization' },
        ]} />,
        'schedule': <AdminScheduleView data={data} handleOpenClassModal={handleOpenModal} />,
        'reports': <AdminFinancialsView data={data} handleOpenPaymentModal={handleOpenModal} />,
        'enquiries': <AdminManagementView title="Enquiry Management" items={data.enquiries} itemType="Enquiry" handleAddItem={() => handleOpenModal('enquiry')} handleEditItem={(item) => handleOpenModal('enquiry', item)} handleDeleteItem={(id) => handleDelete(id, 'enquiry')} columns={[
            { key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' }, { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status', render: (item) => <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'Joined' ? 'bg-green-500/20 text-green-300' : item.status === 'Follow-up' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-600/20 text-slate-300'}`}>{item.status}</span> },
            { key: 'notes', label: 'Notes' },
        ]} />,
    };

    return (
        <div>
            {views[activeView] || <AdminDashboardView data={data} />}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={
                modalType === 'viewClass' ? 'Class Details' : `${formData.id ? 'Edit' : 'Add'} ${modalType.charAt(0).toUpperCase() + modalType.slice(1)}`
            }>
                {renderModalContent()}
                {modalType !== 'viewClass' && (
                    <button onClick={handleSubmit} className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                        {formData.id ? 'Save Changes' : 'Submit'}
                    </button>
                )}
            </Modal>
        </div>
    );
};


// --- TRAINER SUB-COMPONENTS ---

const TrainerDashboardView = ({ data, trainer, onClientSelect }) => {
    const today = new Date().toLocaleString('en-us', { weekday: 'long' });
    const myClients = data.members.filter(m => m.trainerId === trainer.id);
    const myTodaysClasses = data.classes.filter(c => c.trainerId === trainer.id && c.day === today).sort((a, b) => a.time.localeCompare(b.time));
    const recentActivities = myClients.flatMap(client => client.progress.workouts?.map(w => ({ ...w, clientName: client.name, type: 'workout' })) || [])
        .sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {trainer.name.split(' ')[0]}!</h1>
            <p className="text-slate-400 mb-6">Here's what's happening today.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <KPICard title="Total Clients" value={myClients.length} icon={<UsersIcon className="w-6 h-6 text-cyan-400" />} />
                <KPICard title="Classes Today" value={myTodaysClasses.length} icon={<CalendarIcon className="w-6 h-6 text-violet-400" />} />
                <KPICard title="Active Clients" value={myClients.filter(m => m.status === 'Active').length} icon={<UsersIcon className="w-6 h-6 text-green-400" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Today's Schedule</h2>
                    <div className="space-y-4">
                        {myTodaysClasses.length > 0 ? myTodaysClasses.map(c => (
                            <div key={c.id} className="flex items-center gap-4">
                                <span className="bg-slate-700 text-indigo-400 font-bold p-3 rounded-lg">{c.time}</span>
                                <div>
                                    <p className="font-semibold text-white">{c.name}</p>
                                    <p className="text-sm text-slate-400">{c.enrolled.length} / {c.capacity} members</p>
                                </div>
                            </div>
                        )) : <p className="text-slate-400">No classes scheduled for today.</p>}
                    </div>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Recent Client Activity</h2>
                    <div className="space-y-3">
                        {recentActivities.length > 0 ? recentActivities.map((act, i) => (
                            <div key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-slate-700/50">
                                <DumbbellIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                                <p className="text-sm text-slate-300">
                                    <span className="font-bold text-white">{act.clientName}</span> logged a workout: {act.exercise}.
                                </p>
                            </div>
                        )) : <p className="text-slate-400">No recent client activity.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TrainerClientsView = ({ clients, onClientSelect }) => (
    <div>
        <h1 className="text-3xl font-bold text-white mb-6">My Clients</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map(client => (
                <div key={client.id} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-white">{client.name}</h3>
                        <p className={`mt-1 text-sm ${client.status === 'Active' ? 'text-green-400' : 'text-red-400'}`}>{client.status}</p>
                        <p className="text-slate-400 mt-2">Plan: {client.plan}</p>
                    </div>
                    <button onClick={() => onClientSelect(client.id)} className="mt-4 bg-indigo-600 text-white w-full py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                        View Details
                    </button>
                </div>
            ))}
        </div>
    </div>
);

const TrainerClientDetailView = ({ client, trainerId, onBack, onUpdateClient, onSendMessage }) => {
    const [modalType, setModalType] = useState(null); // 'diet' or 'workout'
    const [formData, setFormData] = useState({});
    const [newMessage, setNewMessage] = useState('');
    const clientMessages = useMemo(() => initialData.messages.filter(m => m.memberId === client.id && m.trainerId === trainerId).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp)), [client.id, trainerId]);

    const handleOpenModal = (type) => {
        setModalType(type);
        setFormData(type === 'diet' ? client.dietPlan || {} : { workoutPlan: client.workoutPlan });
    };

    const handleUpdate = () => {
        const updatedClient = { ...client };
        if (modalType === 'diet') {
            updatedClient.dietPlan = formData;
        } else {
            updatedClient.workoutPlan = formData.workoutPlan;
        }
        onUpdateClient(updatedClient);
        setModalType(null);
    };

    const handleSend = () => {
        if (!newMessage.trim()) return;
        onSendMessage(client.id, newMessage);
        setNewMessage('');
    };

    return (
        <div>
            <button onClick={onBack} className="flex items-center gap-2 text-slate-300 hover:text-white mb-6">
                <ChevronLeftIcon className="w-5 h-5" /> Back to Clients
            </button>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 mb-6">
                <h1 className="text-3xl font-bold text-white">{client.name}</h1>
                <p className="text-slate-400">{client.email} | {client.phone}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Workout Plan</h2>
                            <button onClick={() => handleOpenModal('workout')} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold">Edit</button>
                        </div>
                        <p className="text-slate-300 whitespace-pre-wrap">{client.workoutPlan || 'No workout plan assigned.'}</p>
                    </div>
                    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Diet Plan</h2>
                            <button onClick={() => handleOpenModal('diet')} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold">Edit</button>
                        </div>
                        {client.dietPlan ? (
                            <div className="text-slate-300 whitespace-pre-wrap">
                                <h4 className="font-semibold text-white">{client.dietPlan.name}</h4>
                                {client.dietPlan.details}
                            </div>
                        ) : <p className="text-slate-400">No diet plan assigned.</p>}
                    </div>
                    <LineChart data={client.progress.weight} title="Weight Progress (kg)" />
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 flex flex-col">
                    <h2 className="text-xl font-bold text-white mb-4">Messages</h2>
                    <div className="flex-1 space-y-4 overflow-y-auto mb-4 pr-2">
                        {clientMessages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.from === 'trainer' ? 'justify-end' : 'justify-start'}`}>
                                <p className={`max-w-xs px-4 py-2 rounded-2xl ${msg.from === 'trainer' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>{msg.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <Input name="message" placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
                        <button onClick={handleSend} className="bg-indigo-600 p-3 rounded-lg shrink-0 hover:bg-indigo-700"><SendIcon className="w-5 h-5 text-white" /></button>
                    </div>
                </div>
            </div>

            <Modal isOpen={!!modalType} onClose={() => setModalType(null)} title={`Edit ${modalType} plan`}>
                {modalType === 'diet' ? (
                    <div className="space-y-4">
                        <Input name="name" placeholder="Diet Plan Name" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                        <Textarea name="details" placeholder="Plan details..." value={formData.details || ''} onChange={(e) => setFormData({ ...formData, details: e.target.value })} rows="6" />
                    </div>
                ) : (
                    <Textarea name="workoutPlan" placeholder="Workout plan details..." value={formData.workoutPlan || ''} onChange={(e) => setFormData({ workoutPlan: e.target.value })} rows="6" />
                )}
                <button onClick={handleUpdate} className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                    Save Changes
                </button>
            </Modal>
        </div>
    );
};

const TrainerScheduleView = ({ classes, trainers, handleOpenClassModal }) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const timeSlots = Array.from({ length: 14 }, (_, i) => `${(i + 7).toString().padStart(2, '0')}:00`);

    const getClassForSlot = (day, time) => classes.find(c => c.day === day && c.time === time);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">My Schedule</h1>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-lg p-4 overflow-x-auto">
                <div className="grid grid-cols-8 min-w-[1200px]">
                    <div></div>
                    {days.map(day => <div key={day} className="text-center font-bold text-white p-2">{day}</div>)}

                    {timeSlots.map(time => (
                        <React.Fragment key={time}>
                            <div className="p-2 text-sm text-slate-400 text-center">{time}</div>
                            {days.map(day => {
                                const classInSlot = getClassForSlot(day, time);
                                return (
                                    <div key={`${day}-${time}`} className="border border-slate-700 h-24 p-1 bg-slate-800" onClick={() => classInSlot && handleOpenClassModal('viewClass', classInSlot)}>
                                        {classInSlot && (
                                            <div className="bg-indigo-600 text-white rounded-lg p-2 h-full text-xs flex flex-col justify-between cursor-pointer">
                                                <p className="font-bold">{classInSlot.name}</p>
                                                <p className="text-indigo-200">{trainers.find(t => t.id === classInSlot.trainerId)?.name}</p>
                                                <p className="text-indigo-200">{classInSlot.enrolled.length} / {classInSlot.capacity}</p>
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

const TrainerMessagesView = ({ data, trainerId, onSendMessage }) => {
    const [selectedClientId, setSelectedClientId] = useState(null);
    const [newMessage, setNewMessage] = useState('');

    const conversations = useMemo(() => {
        const trainerMessages = data.messages.filter(m => m.trainerId === trainerId);
        const grouped = trainerMessages.reduce((acc, msg) => {
            const clientId = msg.memberId;
            if (!acc[clientId]) {
                acc[clientId] = [];
            }
            acc[clientId].push(msg);
            return acc;
        }, {});

        return Object.keys(grouped).map(clientId => {
            const client = data.members.find(m => m.id === parseInt(clientId));
            const messages = grouped[clientId];
            const lastMessage = messages[messages.length - 1];
            return {
                clientId: parseInt(clientId),
                clientName: client ? client.name : 'Unknown Member',
                lastMessage: lastMessage.text,
                timestamp: lastMessage.timestamp,
            };
        }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }, [data.messages, data.members, trainerId]);

    useEffect(() => {
        if (!selectedClientId && conversations.length > 0) {
            setSelectedClientId(conversations[0].clientId);
        }
    }, [conversations, selectedClientId]);

    const activeChat = useMemo(() => {
        if (!selectedClientId) return [];
        return data.messages
            .filter(m => m.trainerId === trainerId && m.memberId === selectedClientId)
            .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }, [data.messages, selectedClientId, trainerId]);

    const handleSend = () => {
        if (!newMessage.trim() || !selectedClientId) return;
        onSendMessage(selectedClientId, newMessage);
        setNewMessage('');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">Messages</h1>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-lg h-[70vh] flex">
                <div className="w-1/3 border-r border-slate-700 flex flex-col">
                    <div className="p-4 border-b border-slate-700">
                        <h2 className="font-bold text-white">Conversations</h2>
                    </div>
                    <ul className="overflow-y-auto">
                        {conversations.map(conv => (
                            <li key={conv.clientId}
                                className={`p-4 cursor-pointer border-b border-slate-800 ${selectedClientId === conv.clientId ? 'bg-indigo-600/30' : 'hover:bg-slate-700/50'}`}
                                onClick={() => setSelectedClientId(conv.clientId)}>
                                <p className="font-semibold text-white">{conv.clientName}</p>
                                <p className="text-sm text-slate-400 truncate">{conv.lastMessage}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="w-2/3 flex flex-col">
                    {selectedClientId ? (
                        <>
                            <div className="p-4 border-b border-slate-700">
                                <h2 className="font-bold text-white">{data.members.find(m => m.id === selectedClientId)?.name}</h2>
                            </div>
                            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                                {activeChat.map(msg => (
                                    <div key={msg.id} className={`flex ${msg.from === 'trainer' ? 'justify-end' : 'justify-start'}`}>
                                        <p className={`max-w-md px-4 py-2 rounded-2xl ${msg.from === 'trainer' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>{msg.text}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-4 flex gap-2 border-t border-slate-700">
                                <Input name="message" placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
                                <button onClick={handleSend} className="bg-indigo-600 p-3 rounded-lg shrink-0 hover:bg-indigo-700"><SendIcon className="w-5 h-5 text-white" /></button>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-slate-400">Select a conversation to start chatting.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- MAIN TRAINER DASHBOARD ---
const TrainerDashboard = ({ data, setData, activeView, trainerId = 1 }) => {
    const [selectedClientId, setSelectedClientId] = useState(null);
    const trainer = useMemo(() => data.trainers.find(t => t.id === trainerId), [data.trainers, trainerId]);
    const myClients = useMemo(() => data.members.filter(m => m.trainerId === trainerId), [data.members, trainerId]);
    const selectedClient = useMemo(() => data.members.find(m => m.id === selectedClientId), [data.members, selectedClientId]);
    const [isClassModalOpen, setClassModalOpen] = useState(false);
    const [classModalData, setClassModalData] = useState(null);


    const handleUpdateClient = (updatedClient) => {
        setData(prev => ({
            ...prev,
            members: prev.members.map(m => m.id === updatedClient.id ? updatedClient : m)
        }));
    };

    const handleSendMessage = (clientId, text) => {
        const newMessage = {
            id: Date.now(),
            from: 'trainer',
            to: 'member',
            memberId: clientId,
            trainerId,
            text,
            timestamp: new Date().toISOString()
        };
        setData(prev => ({ ...prev, messages: [...prev.messages, newMessage] }));
    };

    const handleOpenClassModal = (type, classData) => {
        setClassModalData(classData);
        setClassModalOpen(true);
    };

    if (selectedClientId && selectedClient) {
        return <TrainerClientDetailView client={selectedClient} trainerId={trainerId} onBack={() => setSelectedClientId(null)} onUpdateClient={handleUpdateClient} onSendMessage={handleSendMessage} />;
    }

    const views = {
        'dashboard': <TrainerDashboardView data={data} trainer={trainer} onClientSelect={setSelectedClientId} />,
        'clients': <TrainerClientsView clients={myClients} onClientSelect={setSelectedClientId} />,
        'schedule': <TrainerScheduleView classes={data.classes.filter(c => c.trainerId === trainerId)} trainers={data.trainers} handleOpenClassModal={handleOpenClassModal} />,
        'messages': <TrainerMessagesView data={data} trainerId={trainerId} onSendMessage={handleSendMessage} />,
    };

    const enrolledMembers = classModalData ? data.members.filter(m => classModalData.enrolled.includes(m.id)) : [];

    return (
        <div>
            {views[activeView] || views['dashboard']}
            <Modal isOpen={isClassModalOpen} onClose={() => setClassModalOpen(false)} title="Class Details">
                {classModalData && (
                    <div>
                        <h4 className="text-lg font-bold text-white mb-2">{classModalData.name}</h4>
                        <p className="text-slate-300 mb-1">Trainer: {data.trainers.find(t => t.id === classModalData.trainerId)?.name}</p>
                        <p className="text-slate-300 mb-4">Time: {classModalData.day} at {classModalData.time}</p>
                        <h5 className="font-semibold text-white mb-2">Enrolled Members ({enrolledMembers.length}/{classModalData.capacity})</h5>
                        <ul className="space-y-2 max-h-48 overflow-y-auto">
                            {enrolledMembers.length > 0 ? enrolledMembers.map(m => <li key={m.id} className="text-slate-300 bg-slate-700 p-2 rounded-md">{m.name}</li>) : <p className="text-slate-400">No members enrolled yet.</p>}
                        </ul>
                    </div>
                )}
            </Modal>
        </div>
    );
};


// --- MEMBER DASHBOARD ---
const MemberDashboard = ({ data, setData, activeView, memberId = 1 }) => {
    return <div><h1 className="text-3xl font-bold text-white mb-6">Member Dashboard - Coming Soon!</h1></div>
};

// --- SIDEBAR COMPONENT ---
const Sidebar = ({ currentUser, activeView, setActiveView, isSidebarOpen }) => {
    const adminViews = [
        { id: 'dashboard', label: 'Dashboard', icon: <ChartBarIcon className="w-5 h-5" /> },
        { id: 'members', label: 'Members', icon: <UsersIcon className="w-5 h-5" /> },
        { id: 'trainers', label: 'Trainers', icon: <UsersIcon className="w-5 h-5" /> },
        { id: 'schedule', label: 'Schedule', icon: <CalendarIcon className="w-5 h-5" /> },
        { id: 'reports', label: 'Financials', icon: <RupeeIcon className="w-5 h-5" /> },
        { id: 'enquiries', label: 'Enquiries', icon: <PhoneIcon className="w-5 h-5" /> },
    ];
    const trainerViews = [
        { id: 'dashboard', label: 'Dashboard', icon: <ChartBarIcon className="w-5 h-5" /> },
        { id: 'clients', label: 'My Clients', icon: <UsersIcon className="w-5 h-5" /> },
        { id: 'schedule', label: 'My Schedule', icon: <CalendarIcon className="w-5 h-5" /> },
        { id: 'messages', label: 'Messages', icon: <MessageSquareIcon className="w-5 h-5" /> },
    ];
    const memberViews = [
        { id: 'dashboard', label: 'Dashboard', icon: <ChartBarIcon className="w-5 h-5" /> },
        { id: 'progress', label: 'My Progress', icon: <TargetIcon className="w-5 h-5" /> },
        { id: 'diet', label: 'Diet Plan', icon: <BookOpenIcon className="w-5 h-5" /> },
        { id: 'schedule', label: 'Classes', icon: <CalendarIcon className="w-5 h-5" /> },
        { id: 'trainer', label: 'My Trainer', icon: <MessageSquareIcon className="w-5 h-5" /> },
    ];

    const views = currentUser === 'admin' ? adminViews : currentUser === 'trainer' ? trainerViews : memberViews;

    return (
        <aside className={`bg-slate-900/70 backdrop-blur-lg border-r border-slate-800 flex-col flex transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}`}>
            <div className="flex items-center gap-2 p-4 border-b border-slate-800 h-16 shrink-0">
                <DumbbellIcon className="w-8 h-8 text-indigo-500" />
                <h1 className="text-xl font-bold text-white whitespace-nowrap">FlexFit Dynamics</h1>
            </div>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {views.map(view => (
                    <button key={view.id} onClick={() => setActiveView(view.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeView === view.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
                        {view.icon}
                        <span>{view.label}</span>
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-800 shrink-0">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white text-sm font-medium transition-colors whitespace-nowrap">
                    <LogoutIcon className="w-5 h-5" />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

// --- MAIN APP COMPONENT ---
export default function App() {
    const [currentUser, setCurrentUser] = useState('admin');
    const [data, setData] = useState(initialData);
    const [showNotifications, setShowNotifications] = useState(false);
    const [activeView, setActiveView] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    useEffect(() => {
        setActiveView('dashboard');
    }, [currentUser]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsSidebarOpen(false);
            } else {
                setIsSidebarOpen(true);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const notifications = {
        admin: [{ text: "Payment of ₹2500 received from Priya Sharma." }, { text: "New enquiry from Sameer Kumar." }],
        trainer: [{ text: "New message from Priya Sharma." }, { text: "Rohan Verma completed a workout." }, { text: "Your Power Yoga class is today at 6 PM." }],
        member: [{ text: "Your Power Yoga class starts in 1 hour." }, { text: "Your membership renewal is due next month." }, { text: "Vikram updated your diet plan." }]
    };

    const renderActiveView = () => {
        const trainerId = data.trainers[0]?.id || 1;
        const memberId = data.members[0]?.id || 1;

        switch (currentUser) {
            case 'admin':
                return <AdminDashboard data={data} setData={setData} activeView={activeView} />;
            case 'trainer':
                return <TrainerDashboard data={data} setData={setData} activeView={activeView} trainerId={trainerId} />;
            case 'member':
                return <MemberDashboard data={data} setData={setData} activeView={activeView} memberId={memberId} />;
            default:
                return null;
        }
    };

    return (
        <div className="bg-slate-900 min-h-screen text-white font-sans antialiased flex bg-grid-slate-700/[0.05]" >
            <Sidebar currentUser={currentUser} activeView={activeView} setActiveView={setActiveView} isSidebarOpen={isSidebarOpen} />
            
            {/* CHANGE 1: Added min-w-0 to fix flexbox overflow */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="bg-slate-900/70 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-40">
                    <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-400 hover:text-white">
                            <MenuIcon className="w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-4 md:gap-6">
                            <div className="relative">
                                <button onClick={() => setShowNotifications(s => !s)} className="text-slate-400 hover:text-white relative">
                                    <BellIcon className="w-6 h-6" />
                                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                </button>
                                {showNotifications && (
                                    <div className="absolute right-0 mt-2 w-72 bg-slate-800 border border-slate-700 rounded-lg shadow-lg py-2 z-50" onMouseLeave={() => setShowNotifications(false)}>
                                        <p className="text-sm font-bold px-4 py-2 text-white">Notifications</p>
                                        {notifications[currentUser].map((n, i) => <p key={i} className="text-sm px-4 py-2 text-slate-300 hover:bg-slate-700 cursor-pointer">{n.text}</p>)}
                                    </div>
                                )}
                            </div>
                            <div className="relative">
                                <select value={currentUser} onChange={(e) => setCurrentUser(e.target.value)} className="bg-slate-700 text-white py-2 pl-3 pr-8 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 capitalize text-sm">
                                    <option value="admin">Admin</option>
                                    <option value="trainer">Trainer</option>
                                    <option value="member">Member</option>
                                </select>
                                <svg className="w-5 h-5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto">
                    {/* CHANGE 2: Removed max-width and centering for a full-width layout, but kept padding */}
                    <div className="w-full">
                        {renderActiveView()}
                    </div>
                </main>
            </div>
        </div>
    );
}