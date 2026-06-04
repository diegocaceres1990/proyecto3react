import { createContext, useState } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {

  const [factor, setFactor] = useState(20);


  const [isModalOpen, setIsModalOpen] = useState(false);


  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <DataContext.Provider value={{
      factor, 
      setFactor,
      isModalOpen, 
      setIsModalOpen,
      selectedProduct, 
      setSelectedProduct
    }}>
      {children}
    </DataContext.Provider>
  );
};