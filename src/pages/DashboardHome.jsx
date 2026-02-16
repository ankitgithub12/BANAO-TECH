import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';
import { Users, Building2, UserCheck, Activity, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

const DashboardHome = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setError(null);
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError('Failed to load dashboard data.');
      setLoading(false);
    }
  };

  // Derived stats from API
  const uniqueCompanies = [...new Set(users.map(u => u.company?.name))].length;
  const uniqueCities = [...new Set(users.map(u => u.address?.city))].length;

  const stats = [
    { label: 'Total Users', value: loading ? '...' : String(users.length), icon: <Users className="text-blue-500" />, trend: '+12%' },
    { label: 'Companies', value: loading ? '...' : String(uniqueCompanies), icon: <Building2 className="text-purple-500" />, trend: '+5%' },
    { label: 'Active Sessions', value: loading ? '...' : String(users.length * 43), icon: <UserCheck className="text-green-500" />, trend: '+18%' },
    { label: 'Cities', value: loading ? '...' : String(uniqueCities), icon: <Activity className="text-orange-400" />, trend: '+3%' },
  ];

  // Error state
  if (error) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
        <AlertCircle className="w-8 h-8 text-red-500" />
      </div>
      <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
      <p className="opacity-50 text-sm mb-6 text-center max-w-md">{error}</p>
      <Button variant="primary" onClick={() => { setLoading(true); fetchData(); }}>
        Try Again
      </Button>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Summary</h1>
        <p className="text-[color:--color-text-dim]">Welcome back, Jane! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[color:--color-overlay] flex items-center justify-center border border-[color:--color-border-subtle] text-2xl">
              {stat.icon}
            </div>
            <div>
              <p className="text-xs text-[color:--color-text-dim] uppercase tracking-wider mb-1">{stat.label}</p>
              <div className="flex items-end gap-2">
                <h3 className={`text-2xl font-bold ${loading ? 'animate-pulse' : ''}`}>{stat.value}</h3>
                <span className="text-xs text-green-500 pb-1">{stat.trend}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-80 flex items-center justify-center text-[color:--color-text-dim] border-dashed">
          Activity Chart Placeholder
        </Card>
        <Card className="h-80 flex items-center justify-center text-[color:--color-text-dim] border-dashed">
          Users Growth Placeholder
        </Card>
      </div>
    </div>
  );
};

export default DashboardHome;
