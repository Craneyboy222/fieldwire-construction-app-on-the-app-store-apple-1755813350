import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { CategoryList } from '../components/CategoryList';
import { Spinner } from '../components/Spinner';
import { ErrorMessage } from '../components/ErrorMessage';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/categories');
      setCategories(response.data);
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
        <title>Categories</title>
      </Head>
      <main>
        <CategoryList categories={categories} />
      </main>
    </>
  );
};

export default CategoriesPage;