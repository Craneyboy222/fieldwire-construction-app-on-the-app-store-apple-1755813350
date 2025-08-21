import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { AdminLayout } from '../../components/AdminLayout';
import { UserList } from '../../components/UserList';
import { Spinner } from '../../components/Spinner';
import { ErrorMessage } from '../../components/ErrorMessage';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/admin/users');
      setUsers(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <Head>
        <title>Admin Users</title>
      </Head>
      <AdminLayout>
        <UserList users={users} />
      </AdminLayout>
    </>
  );
};

export default AdminUsersPage;