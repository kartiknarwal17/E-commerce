import React from 'react';
import NavBar from './NavBar';
import HomePage from './HomePage';
import Footer from './Footer';

function App() {
  return (
    <div>
      <NavBar />
      <main style={{ padding: '1rem' }}>
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
