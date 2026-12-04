import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, selectItems, selectTotal, selectCount } from './CartSlice.jsx';
import { money, plantPhoto } from './ProductList.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const total = useSelector(selectTotal);
  const count = useSelector(selectCount);
  const [checkout, setCheckout] = useState(false);

  function change(item, delta) {
    setCheckout(false);
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + delta }));
  }

  return (
    <div className="shell content">
      <h1>Your cart</h1>
      <p>{count} {count === 1 ? 'plant' : 'plants'} in your cart</p>
      {items.length === 0 && <p>Your cart is empty.</p>}
      {items.map(item => (
        <article className="cart-row" key={item.id}>
          <img src={plantPhoto(item.id)} alt={item.name} />
          <div><h3>{item.name}</h3><p>{money(item.price)} each</p>
            <div className="stepper">
              <button aria-label={'Decrease ' + item.name} onClick={() => change(item, -1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={'Increase ' + item.name} onClick={() => change(item, 1)}>+</button>
            </div>
          </div>
          <div className="row-end"><strong>{money(item.price * item.quantity)}</strong>
            <button className="text-button" onClick={() => { setCheckout(false); dispatch(removeItem(item.id)); }}>Delete</button>
          </div>
        </article>
      ))}
      <div className="total"><h2>Total</h2><strong>{money(total)}</strong></div>
      <div className="actions"><a href="#plants">Continue Shopping</a>
        <button disabled={!count} onClick={() => setCheckout(true)}>Checkout</button>
      </div>
      {checkout && <p role="status">Checkout is coming soon.</p>}
    </div>
  );
}
