import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectItems } from './CartSlice.jsx';
import plants from './plants.json';

const categories = [...new Set(plants.map(plant => plant.category))];
export const money = value => '$' + value.toFixed(2);
export const plantPhoto = id => import.meta.env.BASE_URL + 'images/' + id + '.webp';

export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  return (
    <div className="shell content">
      <h1>Plant collection</h1>
      {categories.map(category => (
        <section key={category}>
          <h2>{category}</h2>
          <div className="grid">{plants.filter(plant => plant.category === category).map(plant => {
            const added = items.some(item => item.id === plant.id);
            return (
              <article className="card" key={plant.id}>
                <img src={plantPhoto(plant.id)} alt={plant.name} loading="lazy" />
                <div className="details"><div className="name-price"><h3>{plant.name}</h3><strong>{money(plant.price)}</strong></div>
                  <p>{plant.description}</p>
                  <button disabled={added} onClick={() => dispatch(addItem(plant))}>{added ? 'Added to Cart' : 'Add to Cart'}</button>
                </div>
              </article>
            );
          })}</div>
        </section>
      ))}
    </div>
  );
}
