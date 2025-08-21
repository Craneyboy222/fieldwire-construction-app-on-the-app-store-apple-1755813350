import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { AdminLayout } from '../../components/AdminLayout';
import { ProductList } from '../../components/ProductList';
import { Spinner } from '../../components/Spinner';
import { ErrorMessage } from '../../components/ErrorMessage';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/admin/products');
      setProducts(response.data);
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
        <title>Admin Products</title>
      </Head>
      <AdminLayout>
        <ProductList products={products} />
      </AdminLayout>
    </>
  );
};

export default AdminProductsPage;