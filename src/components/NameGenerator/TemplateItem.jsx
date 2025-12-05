import messagesConfig from '../../config/messagesConfig';

function TemplateItem({ template, onCopy }) {
  const copyLabel = messagesConfig.buttons.copy;

  return (
    <div className='row g-3 align-items-center mb-3'>
      <div className='col-12 col-md-9'>
        <div className='border rounded-2 px-3 py-2 h-100 d-flex flex-column justify-content-center'>
          <div className='small text-muted mb-1'>{template.label}</div>
          <div className='text-truncate'>{template.value}</div>
        </div>
      </div>
      <div className='col-12 col-md-3 d-grid'>
        <button type='button' className='btn btn-outline-secondary' onClick={() => onCopy(template.value)}>
          {copyLabel}
        </button>
      </div>
    </div>
  );
}

export default TemplateItem;
