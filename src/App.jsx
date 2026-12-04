import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCount } from './CartSlice.jsx';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

function currentPage() {
  return window.location.hash.slice(1) || 'home';
}

export default function App() {
  const [page, setPage] = useState(currentPage);
  const count = useSelector(selectCount);
  useEffect(() => {
    function navigate() {
      setPage(currentPage());
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  return (
    <>
      <header><nav className="shell">
        <a className="brand" href="#home">Paradise Nursery</a>
        <a href="#plants" aria-current={page === 'plants' ? 'page' : undefined}>Plants</a>
        <a className="bag" href="#cart" aria-label={'Shopping cart, ' + count + ' items'}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 4h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <span>{count}</span>
        </a>
      </nav></header>
      <main>
        {page === 'plants' ? <ProductList /> : page === 'cart' ? <CartItem /> : <>
          <section className="hero"><div className="shell">
            <h1>Paradise<br/>Nursery</h1>
            <p>Houseplants, kitchen herbs, and seasonal blooms.</p>
            <a className="button light" href="#plants">Get Started <span aria-hidden="true">↗</span></a>
          </div></section>
          <AboutUs />
        </>}
      </main>
    </>
  );
}
