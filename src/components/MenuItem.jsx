import { useState } from 'react';
import Button from './Button';
import QuantitySelector from './QuantitySelector';
import { formatPrice } from '../data/menuItems';
import './MenuItem.css';

/**
 * Menu item card - NEW DESIGN
 * - Description at top
 * - Large product image
 * - Add to Cart button at bottom
 */
function MenuItem({ item, onAddToOrder }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(item.defaultOption || null);
  const [justAdded, setJustAdded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAdd = () => {
    onAddToOrder({
      ...item,
      quantity,
      selectedOption
    });

    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setQuantity(1);
    }, 1500);
  };

  const getFallbackEmoji = (name) => {
    if (name.toLowerCase().includes('bagel')) return '🥯';
    if (name.toLowerCase().includes('cheese') && !name.toLowerCase().includes('danish')) return '🧀';
    if (name.toLowerCase().includes('chocolate')) return '🍫';
    if (name.toLowerCase().includes('danish')) return '🥐';
    if (name.toLowerCase().includes('apple') || name.toLowerCase().includes('turnover')) return '🍎';
    return '🥯';
  };

  return (
    <div className={`menu-item ${justAdded ? 'menu-item--added' : ''}`}>
      {/* Header: Name, Description, Price */}
      <div className="menu-item-header">
        <div className="menu-item-info">
          <h3 className="menu-item-name">{item.name}</h3>
          <p className="menu-item-description">{item.description}</p>
        </div>
        <p className="menu-item-price">{formatPrice(item.price)}</p>
      </div>

      {/* Large Product Image */}
      <div className="menu-item-image-container">
        {!imageError && item.imageUrl ? (
          <>
            {!imageLoaded && (
              <div className="menu-item-image-placeholder">
                <span className="placeholder-emoji">{getFallbackEmoji(item.name)}</span>
              </div>
            )}
            <img
              src={item.imageUrl}
              alt={item.name}
              className={`menu-item-image ${imageLoaded ? 'loaded' : ''}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          </>
        ) : (
          <div className="menu-item-image-fallback">
            <span className="fallback-emoji">{getFallbackEmoji(item.name)}</span>
          </div>
        )}
      </div>

      {/* Options (for bagels) */}
      {item.options && (
        <div className="menu-item-options">
          <p className="options-label">Choose type:</p>
          <div className="options-list" role="radiogroup" aria-label="Bagel type">
            {item.options.map((option) => (
              <label key={option} className="option-item">
                <input
                  type="radio"
                  name={`option-${item.id}`}
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => setSelectedOption(option)}
                  className="option-radio"
                />
                <span className="option-label">{option}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Footer: Quantity + Add to Cart */}
      <div className="menu-item-footer">
        <QuantitySelector
          quantity={quantity}
          onIncrease={() => setQuantity(q => q + 1)}
          onDecrease={() => setQuantity(q => q - 1)}
          min={1}
          max={10}
          ariaLabel={`Quantity of ${item.name}`}
        />
        <Button
          onClick={handleAdd}
          variant={justAdded ? 'secondary' : 'primary'}
          fullWidth
          ariaLabel={`Add ${item.name} to cart`}
        >
          {justAdded ? '✓ Added!' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  );
}

export default MenuItem;
