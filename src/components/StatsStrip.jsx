function StatsStrip({ stats }) {
  return (
    <section className='bg-white py-4'>
      <div className='container'>
        <div className='row g-4'>
          {stats.map((item) => (
            <div key={item.id} className='col-12 col-md-6 text-center'>
              <div className='fs-4 fw-bold' dangerouslySetInnerHTML={{ __html: item.labelHtml }} />
              <p className='mt-2 mb-0 text-muted'>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsStrip;
