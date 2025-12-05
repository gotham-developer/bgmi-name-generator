import TemplateItem from './TemplateItem';

function TemplateList({ templates, onCopy }) {
  if (!templates.length) {
    return null;
  }

  return (
    <div className='mt-4'>
      <h3 className='h5 mb-3'>Decorated “Special Fonts” Names</h3>
      {templates.map((tpl) => (
        <TemplateItem key={tpl.id} template={tpl} onCopy={onCopy} />
      ))}
    </div>
  );
}

export default TemplateList;
