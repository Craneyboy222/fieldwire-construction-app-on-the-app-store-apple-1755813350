import React from 'react';
import Head from 'next/head';
import { AdminLayout } from '../components/AdminLayout';
import { Dashboard } from '../components/Dashboard';

const AdminPage = () => {
  return (
    <>
      <Head>
        <title>Admin Dashboard</title>
      </Head>
      <AdminLayout>
        <Dashboard />
      </AdminLayout>
    </>
  );
};

export default AdminPage;