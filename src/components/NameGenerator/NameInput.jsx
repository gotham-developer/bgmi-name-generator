import messagesConfig from '../../config/messagesConfig';

function NameInput({ value, onChange, onSubmit, isGenerating }) {
  const { nameInput } = messagesConfig.placeholders;
  const maxLength = messagesConfig.limits.nameMaxLength;
  const buttonLabel = messagesConfig.buttons.generate;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className='row g-3 align-items-center mb-4'>
      <div className='col-12 col-md-8'>
        <input
          type='text'
          className='form-control'
          placeholder={nameInput}
          value={value}
          maxLength={maxLength}
          autoComplete='off'
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <div className='col-12 col-md-4 d-grid'>
        <button type='submit' className='btn btn-success' disabled={isGenerating}>
          {buttonLabel}
        </button>
      </div>
    </form>
  );
}

export default NameInput;
