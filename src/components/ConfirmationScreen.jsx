import Button from './Button';
import { formatPrice, calculateTotal } from '../data/menuItems';
import './ConfirmationScreen.css';

/**
 * Order confirmation screen - shown after successful order placement
 * Displays a thank you message with order summary
 *
 * Props:
 * - orderItems: Array of ordered items
 * - deliveryInfo: Delivery information
 * - onNewOrder: Callback to start a new order
 */
function ConfirmationScreen({ orderItems, deliveryInfo, onNewOrder }) {
  const total = calculateTotal(orderItems);

  return (
    <div className="confirmation-screen screen fade-in">
      {/* Success icon */}
      <div className="success-icon checkmark-animate">
        <span role="img" aria-label="Success checkmark">✓</span>
      </div>

      {/* Thank you message */}
      <header className="confirmation-header">
        <h1 className="confirmation-title">Thank You!</h1>
        <p className="confirmation-message">
          Your order has been placed. A driver will deliver your breakfast shortly.
        </p>
      </header>

      {/* Order summary */}
      <div className="confirmation-summary card">
        <h2 className="summary-title">Order Summary</h2>

        <ul className="summary-items">
          {orderItems.map((item) => (
            <li key={`${item.id}-${item.selectedOption}`} className="summary-item">
              <span className="item-qty">{item.quantity}x</span>
              <span className="item-name">
                {item.name}
                {item.selectedOption && ` (${item.selectedOption})`}
              </span>
              <span className="item-price">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="summary-total">
          <span className="total-label">Total</span>
          <span className="total-amount price">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Delivery info */}
      <div className="delivery-summary card">
        <h2 className="summary-title">Delivering To</h2>
        <p className="delivery-name">{deliveryInfo.name}</p>
        <p className="delivery-address">{deliveryInfo.address}</p>
        <p className="delivery-phone">{deliveryInfo.phone}</p>
        {deliveryInfo.notes && (
          <p className="delivery-notes">Note: {deliveryInfo.notes}</p>
        )}
      </div>

      {/* Contact info */}
      <div className="contact-info">
        <p className="contact-text">Questions about your order?</p>
        <a href="tel:555-123-4567" className="phone-link">
          <span role="img" aria-label="Phone">📞</span>
          Call us: (555) 123-4567
        </a>
      </div>

      {/* New order button */}
      <div className="confirmation-actions">
        <Button onClick={onNewOrder} variant="secondary">
          Start a New Order
        </Button>
      </div>
    </div>
  );
}

export default ConfirmationScreen;
