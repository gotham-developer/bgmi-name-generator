function SectionContainer({ children }) {
  return (
    <section className='py-5'>
      <div className='container'>
        <div className='bg-white p-4 p-md-5 rounded-3 shadow-sm'>{children}</div>
      </div>
    </section>
  );
}

export default SectionContainer;
