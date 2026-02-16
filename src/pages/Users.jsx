import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Search, ChevronLeft, ChevronRight, Eye, Edit2, Trash2, X, AlertCircle, UserX, Mail, Phone, Globe, MapPin, Building2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUser, setNewUser] = useState({ name: '', email: '', company: '' });
  const usersPerPage = 4;

  useEffect(() => {
    fetchUsers();
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setSelectedUser(null);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const fetchUsers = async () => {
    try {
      setError(null);
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError('Failed to load users. Please check your connection and try again.');
      setLoading(false);
    }
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const id = users.length + 1;
    const userToAdd = {
      id,
      name: newUser.name,
      email: newUser.email,
      phone: '—',
      website: '—',
      company: { name: newUser.company, catchPhrase: '—', bs: '—' },
      address: { street: '—', suite: '—', city: '—', zipcode: '—' },
    };
    setUsers([userToAdd, ...users]);
    setNewUser({ name: '', email: '', company: '' });
    setIsModalOpen(false);
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
  };

  const filteredUsers = users
    .filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortOrder]);

  // Loading state
  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 animate-pulse">
      <div className="w-12 h-12 border-4 border-primary-purple border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="opacity-50 font-medium">Loading Users...</p>
    </div>
  );

  // Error state
  if (error) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
        <AlertCircle className="w-8 h-8 text-red-500" />
      </div>
      <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
      <p className="opacity-50 text-sm mb-6 text-center max-w-md">{error}</p>
      <Button variant="primary" onClick={() => { setLoading(true); fetchUsers(); }}>
        Try Again
      </Button>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 tracking-tight">Users Management</h1>
          <p className="opacity-50">Manage your team members and their account permissions.</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>+ Add User</Button>
      </div>

      <Card className="p-0 border-[color:--color-border-main] overflow-hidden shadow-2xl bg-[color:--color-surface]/50 backdrop-blur-xl">
        <div className="p-6 flex flex-col sm:flex-row gap-4 border-b border-[color:--color-border-main] bg-[color:--color-text-main]/[0.02]">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30" size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full bg-[color:--color-surface] border border-[color:--color-border-main] rounded-xl pl-10 pr-4 py-3 text-sm text-[color:--color-text-main] focus:outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search users"
            />
          </div>
          <select
            className="bg-[color:--color-surface] border border-[color:--color-border-main] rounded-xl px-4 py-3 text-sm text-[color:--color-text-main] focus:outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple transition-all cursor-pointer shadow-inner"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort order"
          >
            <option value="asc">Name: A-Z</option>
            <option value="desc">Name: Z-A</option>
          </select>
        </div>

        {/* Empty state */}
        {filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-[color:--color-overlay] flex items-center justify-center mb-6">
              <UserX className="w-8 h-8 opacity-40" />
            </div>
            <h3 className="text-lg font-bold mb-1">No users found</h3>
            <p className="opacity-40 text-sm">Try adjusting your search term or filters.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[640px]">
                <thead>
                  <tr className="bg-[color:--color-text-main]/[0.03] text-xs uppercase tracking-wider opacity-50">
                    <th className="px-6 py-5 font-bold">User</th>
                    <th className="px-6 py-5 font-bold">Email</th>
                    <th className="px-6 py-5 font-bold">Company</th>
                    <th className="px-6 py-5 font-bold">Status</th>
                    <th className="px-6 py-5 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[color:--color-border-main]">
                  {currentUsers.map(user => (
                    <tr key={user.id} className="hover:bg-[color:--color-text-main]/[0.02] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                              alt={`${user.name}'s avatar`}
                              className="w-10 h-10 rounded-full border border-[color:--color-border-main] group-hover:border-primary-purple/50 transition-colors"
                            />
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[color:--color-surface]"></div>
                          </div>
                          <span className="font-bold tracking-tight">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 opacity-70 text-sm">{user.email}</td>
                      <td className="px-6 py-4 opacity-70 text-sm">{user.company.name}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]">Active</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleViewUser(user)} className="p-2 hover:bg-[color:--color-text-main]/10 rounded-lg transition-colors text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50" title="View" aria-label={`View ${user.name}`}><Eye size={16} /></button>
                          <button className="p-2 hover:bg-[color:--color-text-main]/10 rounded-lg transition-colors text-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50" title="Edit" aria-label={`Edit ${user.name}`}><Edit2 size={16} /></button>
                          <button className="p-2 hover:bg-[color:--color-text-main]/10 rounded-lg transition-colors text-red-400 focus:outline-none focus:ring-2 focus:ring-red-400/50" title="Delete" aria-label={`Delete ${user.name}`}><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 flex items-center justify-between border-t border-[color:--color-border-main] bg-[color:--color-text-main]/[0.01]">
              <p className="text-sm opacity-40">
                Showing <span className="font-bold">{indexOfFirstUser + 1}</span> to <span className="font-bold">{Math.min(indexOfLastUser, filteredUsers.length)}</span> of <span className="font-bold">{filteredUsers.length}</span> users
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-[color:--color-border-main] rounded-xl hover:bg-[color:--color-text-main]/5 disabled:opacity-20 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-purple/50"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-[color:--color-border-main] rounded-xl hover:bg-[color:--color-text-main]/5 disabled:opacity-20 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-purple/50"
                  aria-label="Next page"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Add User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[color:--color-bg-main]/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)} role="dialog" aria-modal="true" aria-label="Add new user">
          <Card className="w-full max-w-lg p-8 relative border-[color:--color-border-main] shadow-[0_0_50px_rgba(0,0,0,0.5)]" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 opacity-30 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary-purple/50 rounded-lg" aria-label="Close modal">
              <X size={24} />
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-1">Add New User</h2>
              <p className="opacity-50 text-sm">Fill in the details to invite a new team member.</p>
            </div>

            <form onSubmit={handleAddUser} className="space-y-6">
              <Input
                label="Full Name"
                placeholder="ex. Jane Cooper"
                required
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              />
              <Input
                label="Email Address"
                placeholder="jane@example.com"
                type="email"
                required
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
              <Input
                label="Company"
                placeholder="Design Systems Inc."
                required
                value={newUser.company}
                onChange={(e) => setNewUser({ ...newUser, company: e.target.value })}
              />

              <div className="flex gap-4 pt-4">
                <Button variant="secondary" className="flex-1" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button variant="primary" className="flex-1" type="submit">Create User</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[color:--color-bg-main]/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setSelectedUser(null)} role="dialog" aria-modal="true" aria-label="User details">
          <Card className="w-full max-w-lg p-0 relative border-[color:--color-border-main] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="relative bg-gradient-to-r from-primary-purple/20 to-primary/20 p-8 pb-16">
              <button onClick={() => setSelectedUser(null)} className="absolute top-4 right-4 opacity-50 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary-purple/50 rounded-lg p-1" aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            {/* Avatar overlapping header */}
            <div className="flex justify-center -mt-12 mb-4">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedUser.name}`}
                alt={`${selectedUser.name}'s avatar`}
                className="w-24 h-24 rounded-full border-4 border-[color:--color-surface] bg-[color:--color-surface] shadow-xl"
              />
            </div>

            {/* Name + Status */}
            <div className="text-center px-8 mb-6">
              <h2 className="text-2xl font-bold mb-1">{selectedUser.name}</h2>
              <p className="text-sm opacity-50">{selectedUser.company?.catchPhrase || '—'}</p>
              <span className="inline-block mt-3 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-green-500/20">Active</span>
            </div>

            {/* Details Grid */}
            <div className="px-8 pb-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DetailItem icon={<Mail size={16} />} label="Email" value={selectedUser.email} />
                <DetailItem icon={<Phone size={16} />} label="Phone" value={selectedUser.phone} />
                <DetailItem icon={<Globe size={16} />} label="Website" value={selectedUser.website} />
                <DetailItem icon={<Building2 size={16} />} label="Company" value={selectedUser.company?.name} />
                <DetailItem icon={<MapPin size={16} />} label="City" value={selectedUser.address?.city} />
                <DetailItem icon={<MapPin size={16} />} label="Zipcode" value={selectedUser.address?.zipcode} />
              </div>

              <div className="pt-4">
                <Button variant="secondary" className="w-full" onClick={() => setSelectedUser(null)}>Close</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

/* Small detail row component for the user detail modal */
const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-[color:--color-overlay] border border-[color:--color-border-subtle]">
    <div className="text-primary-purple mt-0.5 shrink-0">{icon}</div>
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-wider opacity-40 font-bold mb-0.5">{label}</p>
      <p className="text-sm font-medium truncate">{value || '—'}</p>
    </div>
  </div>
);

export default UsersPage;
