import messagesConfig from '../../config/messagesConfig';

function VariantItem({ variant, onCopy }) {
  const copyLabel = messagesConfig.buttons.copy;

  return (
    <div className='row g-3 align-items-center mb-3'>
      <div className='col-12 col-md-9'>
        <div className='border rounded-2 px-3 py-2 h-100 d-flex flex-column justify-content-center'>
          <div className='small text-muted mb-1'>{variant.label}</div>
          <div className='text-truncate'>{variant.value}</div>
        </div>
      </div>
      <div className='col-12 col-md-3 d-grid'>
        <button type='button' className='btn btn-outline-secondary' onClick={() => onCopy(variant.value)}>
          <i className='fa-regular fa-copy me-1' />
          {copyLabel}
        </button>
      </div>
    </div>
  );
}

export default VariantItem;
