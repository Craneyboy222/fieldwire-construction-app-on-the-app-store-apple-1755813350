import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <Head>
        <title>Home - Enterprise Application</title>
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">
          Welcome to the Enterprise Application
        </h1>
        <p className="mt-3 text-2xl">
          Get started by exploring our features.
        </p>
        <div className="flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full">
          <Link href="/dashboard">
            <a className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">Dashboard &rarr;</h3>
              <p className="mt-4 text-xl">
                Manage your projects and tasks efficiently.
              </p>
            </a>
          </Link>
          <Link href="/login">
            <a className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">Login &rarr;</h3>
              <p className="mt-4 text-xl">
                Access your account and start collaborating.
              </p>
            </a>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
