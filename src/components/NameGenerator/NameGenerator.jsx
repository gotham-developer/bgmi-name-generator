import { useState } from 'react';
import messagesConfig from '../../config/messagesConfig';
import { copyToClipboard } from '../../utils/clipboard';
import { generateTemplates, generateVariants } from '../../utils/textTransforms';
import Toast from '../Toast';
import NameInput from './NameInput';
import TemplateList from './TemplateList';
import VariantList from './VariantList';

function NameGenerator() {
  const [inputValue, setInputValue] = useState('');
  const [variants, setVariants] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type }), 2000);
  };

  const handleGenerate = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      showToast(messagesConfig.toasts.emptyInputError, 'error');
      return;
    }

    setVariants(generateVariants(trimmed));
    setTemplates(generateTemplates(trimmed));
  };

  const handleCopy = async (value) => {
    if (!value) {
      showToast(messagesConfig.toasts.emptyCopyError, 'error');
      return;
    }

    const outcome = await copyToClipboard(value);
    if (outcome.success) {
      showToast(messagesConfig.toasts.copied(value), 'success');
    } else {
      showToast('Could not copy to clipboard.', 'error');
    }
  };

  return (
    <>
      <h2 className='h4 mb-4 text-center text-md-start'>Generate BGMI Stylish Names</h2>

      <NameInput value={inputValue} onChange={setInputValue} onSubmit={handleGenerate} />

      <h3 className='h5 mb-3'>Stylish Text Variants</h3>
      <VariantList variants={variants} onCopy={handleCopy} />

      <TemplateList templates={templates} onCopy={handleCopy} />

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />
    </>
  );
}

export default NameGenerator;
