import React from 'react';
import Head from 'next/head';

const ProfilePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <Head>
        <title>Profile - Enterprise Application</title>
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">User Profile</h1>
        <p className="mt-3 text-2xl">
          Manage your profile and account settings.
        </p>
        {/* Add profile management components here */}
      </main>
    </div>
  );
};

export default ProfilePage;
