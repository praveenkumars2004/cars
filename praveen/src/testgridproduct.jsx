import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import './product.css';

const products = [
  { img: 'p10.webp', name: 'Ironman Sports Concept', price: 14 },
  { img: 'p1.jpg', name: 'Mercedes SLS AMG Gullwing', price: 15 },
  { img: 'p9.jpg', name: 'Red Pickup Adventure Truck', price: 16 },
  { img: 'p4.webp', name: 'Tesla Cybertruck Model', price: 18 },
  { img: 'p2.jpg', name: 'Lamborghini Centenario', price: 20 },
  { img: 'p6.jpg', name: 'Knight Rider KITT Car', price: 22 },
  { img: 'p3.jpg', name: 'Classic Vintage Coupe', price: 25 },
  { img: 'p11.jpg', name: 'Vintage Ford Parcel Van', price: 26 },
  { img: 'p8.webp', name: 'Range Rover Utility Model', price: 28 },
  { img: 'p7.jpg', name: 'Koenigsegg Jesko', price: 30 },
  { img: 'p5.jpg', name: 'G-Wagon 6x6 Off-Roader', price: 12 },
  { img: 'p0.jpg', name: 'Retro Space Van', price: 10 },
];

function ContainerFluidBreakpointExample() {
  const [orders, setOrders] = useState({});

  // increment (Buy)
  const handleBuy = (productName) => {
    setOrders((prev) => ({
      ...prev,
      [productName]: (prev[productName] || 0) + 1,
    }));
  };

  // decrement
  const handleDecrement = (productName) => {
    setOrders((prev) => {
      const current = prev[productName] || 0;
      if (current > 0) {
        return { ...prev, [productName]: current - 1 };
      }
      return prev;
    });
  };

  // total orders
  const totalOrders = Object.values(orders).reduce((acc, val) => acc + val, 0);

  // total price
  const totalPrice = Object.entries(orders).reduce((acc, [productName, qty]) => {
    const product = products.find(p => p.name === productName);
    return acc + (product.price * qty);
  }, 0);

  return (
    <Container fluid="md" className="my-4">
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
Toy Car Products</h2>

      <Row>
        {products.map((product, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <div className="product-card p-3 border rounded text-center shadow-sm">
              <Image
                src={require(`./assets/${product.img}`)}
                fluid
                className="product-img"
              />
              <h5 className="mt-3">{product.name}</h5>
              <p className="price-tag">${product.price}</p>

              {/* Buy + Decrement buttons */}
              <ButtonGroup className="w-100">
                <Button
                  variant="warning"
                  className="buy-btn"
                  onClick={() => handleBuy(product.name)}
                >
                  Buy 🚀
                </Button>

                {orders[product.name] > 0 && (
                  <Button
                    variant="danger"
                    onClick={() => handleDecrement(product.name)}
                  >
                    ➖
                  </Button>
                )}
              </ButtonGroup>

              {/* Product order count */}
              {orders[product.name] > 0 && (
                <p className="mt-2 text-success">
                  ✅ You ordered {orders[product.name]} time(s)
                </p>
              )}
            </div>
          </Col>
        ))}
      </Row>

      {/* Total orders summary */}
      <div className="text-center mt-4 p-3 bg-dark text-white rounded">
  <h4>Total Products Ordered: {totalOrders}</h4>
  <h5>Total Price: ${totalPrice}</h5>

  {/* Reset button included inside the same div */}
  <button
    onClick={() => setOrders({})}
    className="reset-btn-summary"
  >
    Reset
  </button>
</div>

    </Container>
  );
}

export default ContainerFluidBreakpointExample;
