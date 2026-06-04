import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export default function Product(props) {

  const { title, price, image } = props;
  

  const { factor, setSelectedProduct, setIsModalOpen } = useContext(DataContext);


  const finalPrice = price * factor;


  const handleOpenModal = () => {
    setSelectedProduct(props); 
    setIsModalOpen(true);     
  };


// Para que solo muestre 1 decimal espero este bien inge:toFixed(1
  return (
    <div className="product-card" onClick={handleOpenModal}>
      <img src={image} alt={title} className="product-image" />
      <p className="product-title">{title}</p>
      {}
      <h3 className="product-price">Q{finalPrice.toFixed(1)}</h3>
    </div>
  );
}