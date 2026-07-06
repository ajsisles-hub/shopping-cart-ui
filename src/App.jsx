
import { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
const App = () => {



  return (
    // FIX: Changed 'main-h-screen' to 'min-h-screen'
    <div className='min-h-screen bg-gray-100 p-6'>
      <h1 className="text-3xl font-bold mb-6">🛒 Product Catalog</h1>

      {loading && <p>Loading...</p>}
      {error && <div className='text-red-500 font-bold'>{error}</div>}
      <ProductList products={products} />

    </div>
  );
};


export default App;
