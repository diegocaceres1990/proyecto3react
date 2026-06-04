import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export default function ModalProduct() {
 
  const { isModalOpen, setIsModalOpen, selectedProduct, factor } = useContext(DataContext);


  if (!isModalOpen || !selectedProduct) return null;

  
  const finalPrice = selectedProduct.price * factor;

  return (
   
    <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
      
      {}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <img src={selectedProduct.image} alt={selectedProduct.title} className="modal-image" />
        <p className="modal-title">{selectedProduct.title}</p>
        <h3 className="modal-price">Q{finalPrice}</h3>
        
      </div>
      
    </div>
  );
}