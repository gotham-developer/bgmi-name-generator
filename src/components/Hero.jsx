import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/scrollingBackground.css';

export default function Hero() {
  return (
    <header
      className='position-relative overflow-hidden bg-black d-flex flex-column justify-content-center'
      style={{ minHeight: '35vh' }}>
      {/* Scrolling Background */}
      <div className='scrolling-bg position-absolute top-0 start-0 w-100 h-100'></div>

      {/* Foreground Content */}
      <div className='container position-relative text-center text-white' style={{ zIndex: 5 }}>
        <h1 className='display-4 fw-bold'>BGMI Name Generator</h1>
        <p className='lead'>Create powerful and stylish BGMI names instantly.</p>
      </div>
    </header>
  );
}
