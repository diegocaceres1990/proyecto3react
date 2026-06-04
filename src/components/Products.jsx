import { useState, useEffect } from 'react';
import Product from './Product';

export default function Products() {

  const [products, setProducts] = useState(null);


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <h2>Productos disponibles:</h2>
      <div className='container'>
        {
          products ? (
            products.map(p => (
            
              <Product key={p.id} {...p} />
            ))
          ) : <p>No se Han encontrado productos</p>
        }
      </div>
    </>
  );
}