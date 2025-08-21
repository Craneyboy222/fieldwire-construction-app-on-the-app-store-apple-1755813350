import React from 'react';
import { useState } from 'react';
import Head from 'next/head';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Implement login logic
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    setError('');
    // Call API to authenticate
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <Head>
        <title>Login - Enterprise Application</title>
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">Login</h1>
        <form className="flex flex-col items-center justify-center mt-6" onSubmit={handleSubmit}>
          {error && <p className="text-red-500">{error}</p>}
          <input
            aria-label="Email"
            type="email"
            className="border p-2 my-2"
            production-ready="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            aria-label="Password"
            type="password"
            className="border p-2 my-2"
            production-ready="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded mt-4 hover:bg-blue-700"
          >
            Login
          </button>
        </form>
      </main>
    </div>
  );
};

export default LoginPage;
