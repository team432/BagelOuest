import './QuantitySelector.css';

/**
 * Large quantity selector with + and - buttons
 * Designed for easy touch interaction
 *
 * Props:
 * - quantity: Current quantity value
 * - onIncrease: Handler for increasing quantity
 * - onDecrease: Handler for decreasing quantity
 * - min: Minimum value (default: 1)
 * - max: Maximum value (default: 99)
 * - ariaLabel: Accessibility label for the quantity
 */
function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  ariaLabel = "Quantity"
}) {
  const canDecrease = quantity > min;
  const canIncrease = quantity < max;

  return (
    <div className="quantity-selector" role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className="quantity-btn quantity-btn--decrease"
        onClick={onDecrease}
        disabled={!canDecrease}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="quantity-value" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="quantity-btn quantity-btn--increase"
        onClick={onIncrease}
        disabled={!canIncrease}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
