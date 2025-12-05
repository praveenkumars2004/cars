import React from 'react';

class Footer extends React.Component {
  render() {
    return (
      <footer
        style={{
          backgroundColor: '#222',
          color: '#fff',
          padding: '30px 40px',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>{this.props.brandName || 'Toys Cars'}</h3>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: '1 1 300px' }}>
            <p style={{ margin: '6px 0' }}>
              📍 <strong>Address:</strong> 123 Toy Street, Devakottai, Tamil Nadu
            </p>
            <p style={{ margin: '6px 0' }}>
              📧 <strong>Email:</strong> {this.props.email || 'toyscars@example.com'}
            </p>
            <p style={{ margin: '6px 0' }}>
              📞 <strong>Phone:</strong> +91 98765 43210
            </p>
          </div>

          <div
            style={{
              flex: '1 1 300px',
              textAlign: 'right',
              alignSelf: 'flex-end',
            }}
          >
            <p style={{ marginBottom: '10px', color: '#ccc', fontSize: '14px' }}>
              &copy; 2025 Toys Cars
            </p>
            <p style={{ color: '#aaa', fontSize: '14px' }}>All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer;
