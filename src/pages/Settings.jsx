import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Moon, Sun, User, Bell, Shield } from 'lucide-react';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('settings');
    return saved ? JSON.parse(saved).profile : {
      name: 'Jane Doe',
      email: 'jane@example.com',
      bio: 'Software Engineer & Designer'
    };
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('settings', JSON.stringify({ profile }));
    alert('Settings saved successfully!');
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
        <p className="opacity-50">Manage your profile, preferences and security settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Tabs */}
        <div className="space-y-2">
          {[
            { icon: <User size={18} />, label: 'Profile', id: 'profile' },
            { icon: <Bell size={18} />, label: 'Notifications', id: 'notifications' },
            { icon: <Shield size={18} />, label: 'Security', id: 'security' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-gradient-primary text-white shadow-lg' : 'opacity-50 hover:bg-[color:--color-surface] hover:opacity-100'}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form Content */}
        <Card className="col-span-2 border-[color:--color-border-main] relative overflow-hidden">
          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-center gap-6 pb-6 border-b border-[color:--color-border-main]">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                  alt="Avatar"
                  className="w-20 h-20 rounded-full border border-[color:--color-border-main]"
                />
                <Button variant="secondary" type="button">Change Avatar</Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
                <Input
                  label="Email Address"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium opacity-70">Theme Preference</label>
                <div className="flex items-center justify-between p-4 bg-[color:--color-surface] rounded-xl border border-[color:--color-border-main]">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon size={20} className="text-primary-purple" /> : <Sun size={20} className="text-yellow-400" />}
                    <div>
                      <p className="text-sm font-medium">{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
                      <p className="text-xs opacity-50">Current theme of the application</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-12 h-6 rounded-full transition-all relative ${darkMode ? 'bg-primary-purple' : 'bg-gray-600'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${darkMode ? 'right-1' : 'left-1'}`}></div>
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <Button variant="primary" type="submit" className="w-full sm:w-auto">
                  Save Changes
                </Button>
              </div>
            </form>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-xl font-bold mb-4">Notification Preferences</h3>
              {/* ... */}
              {[
                { title: 'Email Notifications', desc: 'Receive updates via your email address.' },
                { title: 'Push Notifications', desc: 'Get real-time updates on your device.' },
                { title: 'Weekly Reports', desc: 'A summary of your weekly activity.' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-[color:--color-surface] rounded-xl border border-[color:--color-border-main]">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs opacity-50">{item.desc}</p>
                  </div>
                  <button className="w-10 h-5 rounded-full bg-primary-purple relative">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-xl font-bold mb-4">Security Settings</h3>
              <div className="space-y-6">
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <Input label="New Password" type="password" placeholder="••••••••" />
                <Button variant="primary">Update Password</Button>

                <div className="pt-6 border-t border-[color:--color-border-main]">
                  <p className="text-sm font-medium text-red-500 mb-2">Danger Zone</p>
                  <Button variant="secondary" className="border-red-500/50 text-red-500 hover:bg-red-500/10">Delete Account</Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div >
    </div >
  );
};

export default SettingsPage;
