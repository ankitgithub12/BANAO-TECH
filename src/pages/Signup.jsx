import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password) {
      return setError('Please fill in all fields');
    }

    login({ email: formData.email, name: formData.name });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[color:--color-bg-main] flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-mesh opacity-20 pointer-events-none"></div>

      <Card className="w-full max-w-md p-8 border-[color:--color-border-main]">
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-2xl">S</span>
          </div>
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="opacity-50">Start your 15-day free trial today</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <Button type="submit" variant="primary" className="py-4">
            Get Started
          </Button>

          <p className="text-center text-sm opacity-50">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-purple hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Signup;
