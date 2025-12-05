import VariantItem from './VariantItem';

function VariantList({ variants, onCopy }) {
  if (!variants.length) {
    return <p className='text-muted mb-0'>Generated styles will appear here after you enter a name.</p>;
  }

  return (
    <div>
      {variants.map((variant) => (
        <VariantItem key={variant.id} variant={variant} onCopy={onCopy} />
      ))}
    </div>
  );
}

export default VariantList;
