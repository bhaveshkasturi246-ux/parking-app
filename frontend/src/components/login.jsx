import React, { useState } from 'react';

const Login = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const savedUsers = JSON.parse(localStorage.getItem('app_users') || '[]');

    if (isRegister) {
      // Check if user exists
      const userExists = savedUsers.some((u) => u.email === formData.email);
      if (userExists) {
        setError('User already exists! Please Sign In.');
        return;
      }
      // Register user
      const newUser = { id: Date.now(), ...formData };
      localStorage.setItem('app_users', JSON.stringify([...savedUsers, newUser]));
      localStorage.setItem('user', JSON.stringify(newUser));
      onLoginSuccess(newUser);
    } else {
      // Login validation
      const existingUser = savedUsers.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (existingUser) {
        localStorage.setItem('user', JSON.stringify(existingUser));
        onLoginSuccess(existingUser);
      } else {
        // Fallback for immediate sign-in testing
        const fallbackUser = {
          name: formData.email.split('@')[0],
          email: formData.email,
        };
        localStorage.setItem('user', JSON.stringify(fallbackUser));
        onLoginSuccess(fallbackUser);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center">
        {isRegister ? 'Create Account' : 'User Login'}
      </h2>
      {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-cyan-500"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-3 bg-slate-900 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-cyan-500"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 bg-slate-900 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-cyan-500"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
        <button
          type="submit"
          className="w-full py-3 bg-cyan-500 text-slate-950 font-semibold rounded hover:bg-cyan-400 transition"
        >
          {isRegister ? 'Register & Sign In' : 'Sign In'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-400">
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          className="text-cyan-400 hover:underline font-semibold"
        >
          {isRegister ? 'Sign In' : 'Register Here'}
        </button>
      </p>
    </div>
  );
};

export default Login;