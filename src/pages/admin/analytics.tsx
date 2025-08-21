import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { AdminLayout } from '../../components/AdminLayout';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { Spinner } from '../../components/Spinner';
import { ErrorMessage } from '../../components/ErrorMessage';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      const response = await axios.get('/api/admin/analytics');
      setAnalyticsData(response.data);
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
        <title>Admin Analytics</title>
      </Head>
      <AdminLayout>
        <AnalyticsDashboard data={analyticsData} />
      </AdminLayout>
    </>
  );
};

export default AdminAnalyticsPage;