function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const variantClass = type === 'error' ? 'alert-danger' : 'alert-success';

  return (
    <div className={`alert ${variantClass} position-fixed bottom-0 start-0 m-3`} role='alert'>
      {message}
      <button type='button' className='btn-close ms-2' aria-label='Close' onClick={onClose} />
    </div>
  );
}

export default Toast;
