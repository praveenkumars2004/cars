import React, { useState } from 'react';
import car9 from './assets/cars9.jpg';

function ProductShowcase() {
  const [orderCount, setOrderCount] = useState(0);
  const [isResetPressed, setIsResetPressed] = useState(false);
  const [isFirstOrder, setIsFirstOrder] = useState(true);

  const handleOrder = () => {
    alert('Order Successful for SpeedX Drift King');
    if (isFirstOrder) {
      alert('Thank You');
      setIsFirstOrder(false);
    }
    setOrderCount(prev => prev + 1);
  };

  const handleReset = () => {
    setOrderCount(0);
    setIsFirstOrder(true);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={car9} alt="SpeedX Drift King" style={styles.image} />
        <h2 style={styles.productTitle}>SpeedX Drift King</h2>
        <h4 style={styles.price}>$799</h4>
        <p>Drift through curves with this high-performance toy racer.</p>

        <button onClick={handleOrder} style={styles.orderBtn}>
          Order
        </button>

        <div style={{ marginTop: '20px' }}>
          <p>Total Orders: {orderCount}</p>
          <button
            onMouseDown={() => setIsResetPressed(true)}
            onMouseUp={() => setIsResetPressed(false)}
            onMouseLeave={() => setIsResetPressed(false)}
            onClick={handleReset}
            style={{
              ...styles.resetBtn,
              backgroundColor: isResetPressed ? '#ffc107' : '#0b8cfe'
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div style={styles.textInfo}>
        
        <h1 style={styles.header}>TOYS CARS EXCLUSIVE</h1>
        <p style={styles.subHeader}>Unlock the Future of Fun!</p>
        <p style={styles.description}>
          Experience cutting-edge mini machines with lightning speed and stunning detail.
        </p>
        <p style={styles.description}>
          Designed for thrill, built for imagination – discover our handpicked premium toy cars today!
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "50px",
    padding: "60px 30px",
    flexWrap: "wrap",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f9ff, #dbeafe)",
  },
  card: {
    borderRadius: "15px",
    padding: "25px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
    backgroundColor: "#fff",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "18px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  productTitle: {
    fontSize: "1.7rem",
    margin: "12px 0",
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  price: {
    color: "#16a34a",
    marginBottom: "14px",
    fontSize: "1.2rem",
    fontWeight: "600",
  },
  orderBtn: {
    padding: "12px 25px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },
  orderBtnHover: {
    backgroundColor: "#0056b3",
    transform: "scale(1.05)",
  },
  resetBtn: {
    padding: "10px 20px",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "600",
    marginTop: "12px",
    transition: "all 0.3s ease",
  },
  resetBtnHover: {
    backgroundColor: "#b91c1c",
    transform: "scale(1.05)",
  },
  textInfo: {
    maxWidth: "500px",
    padding: "30px",
    textAlign: "center",
    lineHeight: "1.7",
  },
  header: {
    fontSize: "2.7rem",
    color: "#1e3a8a",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  subHeader: {
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#007bff",
  },
  description: {
    fontSize: "1.1rem",
    color: "#444",
    marginTop: "12px",
  },
};


export default ProductShowcase;
