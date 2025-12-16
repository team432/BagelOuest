import Button from './Button';
import QuantitySelector from './QuantitySelector';
import { formatPrice, calculateTotal } from '../data/menuItems';
import './OrderSummary.css';

/**
 * Order summary screen - review items before checkout
 * Allows quantity adjustments and item removal
 *
 * Props:
 * - orderItems: Array of items in the order
 * - onUpdateQuantity: Callback to update item quantity (id, newQuantity)
 * - onRemoveItem: Callback to remove item (id)
 * - onAddMore: Callback to return to menu
 * - onContinue: Callback to proceed to delivery form
 */
function OrderSummary({
  orderItems,
  onUpdateQuantity,
  onRemoveItem,
  onAddMore,
  onContinue
}) {
  const total = calculateTotal(orderItems);

  if (orderItems.length === 0) {
    return (
      <div className="order-summary screen fade-in">
        <div className="empty-order">
          <span className="empty-icon" role="img" aria-label="Empty cart">🛒</span>
          <h2 className="empty-title">Your Order is Empty</h2>
          <p className="empty-text">Add some delicious items to get started!</p>
          <Button onClick={onAddMore}>
            Browse Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-summary screen fade-in">
      {/* Header */}
      <header className="page-header">
        <h1 className="page-title">Your Order</h1>
        <p className="page-subtitle">Review your items below</p>
      </header>

      {/* Order items list */}
      <div className="order-items">
        {orderItems.map((item) => (
          <div key={`${item.id}-${item.selectedOption}`} className="order-item card">
            <div className="order-item-details">
              <h3 className="order-item-name">{item.name}</h3>
              {item.selectedOption && (
                <p className="order-item-option">Type: {item.selectedOption}</p>
              )}
              <p className="order-item-price">
                {formatPrice(item.price)} each
              </p>
            </div>

            <div className="order-item-controls">
              <QuantitySelector
                quantity={item.quantity}
                onIncrease={() => onUpdateQuantity(item.id, item.selectedOption, item.quantity + 1)}
                onDecrease={() => {
                  if (item.quantity === 1) {
                    onRemoveItem(item.id, item.selectedOption);
                  } else {
                    onUpdateQuantity(item.id, item.selectedOption, item.quantity - 1);
                  }
                }}
                min={0}
                max={10}
                ariaLabel={`Quantity of ${item.name}`}
              />
              <p className="order-item-subtotal price">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>

            <button
              className="remove-btn"
              onClick={() => onRemoveItem(item.id, item.selectedOption)}
              aria-label={`Remove ${item.name} from order`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Order total */}
      <div className="order-total card">
        <div className="total-row">
          <span className="total-label">Order Total</span>
          <span className="total-amount price price-large">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="order-actions">
        <Button variant="outline" onClick={onAddMore}>
          Add More Items
        </Button>
        <Button onClick={onContinue}>
          Continue to Delivery
        </Button>
      </div>
    </div>
  );
}

export default OrderSummary;
