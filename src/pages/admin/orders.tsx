import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { AdminLayout } from '../../components/AdminLayout';
import { OrderList } from '../../components/OrderList';
import { Spinner } from '../../components/Spinner';
import { ErrorMessage } from '../../components/ErrorMessage';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/admin/orders');
      setOrders(response.data);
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
        <title>Admin Orders</title>
      </Head>
      <AdminLayout>
        <OrderList orders={orders} />
      </AdminLayout>
    </>
  );
};

export default AdminOrdersPage;