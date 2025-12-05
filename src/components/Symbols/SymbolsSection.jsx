import { useState } from 'react';
import symbolsConfig from '../../config/symbolsConfig';
import { copyToClipboard } from '../../utils/clipboard';
import Toast from '../Toast';

function SymbolsSection() {
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const handleCopy = async (symbol) => {
    const res = await copyToClipboard(symbol);
    if (res.success) {
      setToast({ message: `"${symbol}" copied to clipboard.`, type: 'success' });
      setTimeout(() => setToast({ message: '', type: 'success' }), 2000);
    }
  };

  return (
    <>
      <h2 className='h4 mb-3'>Special Symbols</h2>
      <p className='text-muted mb-3'>Click a symbol to copy it and use it inside your BGMI name.</p>

      <div className='row row-cols-3 row-cols-sm-4 row-cols-md-6 row-cols-lg-8 g-2'>
        {symbolsConfig.map((symbol, index) => (
          <div key={`${symbol}-${index}`} className='col'>
            <button
              type='button'
              className='btn btn-outline-secondary w-100 d-flex justify-content-center align-items-center'
              style={{ height: '85px' }}
              onClick={() => handleCopy(symbol)}>
              <span className='fs-3'>{symbol}</span>
            </button>
          </div>
        ))}
      </div>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />
    </>
  );
}

export default SymbolsSection;
