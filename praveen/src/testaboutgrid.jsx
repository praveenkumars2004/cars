import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import car2 from './assets/car2.jpg';
import car4 from './assets/car4.jpg';

function ContainerExample() {
  const imageStyle = {
    width: '100%',
    maxHeight: '350px',
    objectFit: 'cover',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  };

  return (
    <Container style={{ marginTop: '30px' }}>
      
     <h2
  className="text-center mb-5"
  style={{
    
    fontWeight: '1000',
    fontSize: '3rem',
    background: 'linear-gradient(90deg, #ff6f00, #ff3d00)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    letterSpacing: '1.5px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s',
  }}
  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
>
  About
</h2>



      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={car2}
            alt="Electric Thunder"
            style={imageStyle}
          />
        </Col>
        <Col md={6}>
          <h2 style={{ fontWeight: 'bold', color: '#333' }}>
            Electric Thunder - Neon Racer
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#555' }}>
            Welcome to our smart and secure e-commerce platform built for next-generation shoppers.
            Discover a seamless online shopping experience with easy navigation, fast checkout, and 
            real-time product tracking — all at your fingertips.
          </p>
        </Col>
      </Row>

      <Row className="align-items-center">
        <Col md={6}>
          <h2 style={{ fontWeight: 'bold', color: '#333' }}>
            TurboX Cruiser - Street King
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#555' }}>
            Our platform powers thousands of happy customers and growing businesses. Whether you're 
            buying your first gadget or starting your dream brand, we provide tools, support, and 
            reliability that you can count on — anytime, anywhere.
          </p>
        </Col>
        <Col md={6}>
          <img
            src={car4}
            alt="TurboX Cruiser"
            style={imageStyle}
          />
        </Col>
      </Row>
    </Container>
  );
}

export default ContainerExample;
