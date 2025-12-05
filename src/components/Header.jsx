function Header() {
  return (
    <header className='bg-black py-3'>
      <div className='container d-flex align-items-center'>
        <img
          src={`${import.meta.env.BASE_URL}images/bgmi-logo.jpg`}
          alt='BGMI'
          style={{ height: '60px', width: 'auto' }}
        />
      </div>
    </header>
  );
}

export default Header;
