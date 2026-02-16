import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Fake validation
    if (!email || !password) {
      return setError('Please fill in all fields');
    }

    // Fake login
    login({ email, name: email.split('@')[0] });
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
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="opacity-50">Login to your account to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Input
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <Button type="submit" variant="primary" className="py-4">
            Sign In
          </Button>

          <p className="text-center text-sm opacity-50">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary-purple hover:underline">
              Create one for free
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Login;
