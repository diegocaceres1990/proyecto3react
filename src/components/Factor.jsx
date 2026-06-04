import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export default function Factor() {
  
  const { factor, setFactor } = useContext(DataContext);

  return (
    <div className="factor-container">
      <p>Multiplicador:</p>
      {}
      <input 
        type="number" 
        value={factor} 
        onChange={(e) => setFactor(Number(e.target.value))} 
        className="factor-input"
      />
    </div>
  );
}