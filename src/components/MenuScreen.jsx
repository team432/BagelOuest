import MenuItem from './MenuItem';
import Button from './Button';
import { menuItems } from '../data/menuItems';
import './MenuScreen.css';

/**
 * Menu screen - displays items in a grid
 * - 2 columns on desktop
 * - 1 column on mobile
 */
function MenuScreen({ orderItems, onAddToOrder, onViewOrder }) {
  const itemCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="menu-screen">
      {/* Header */}
      <header className="menu-header">
        <h1 className="page-title">Our Menu</h1>
        <p className="page-subtitle">Fresh baked goods, made daily</p>
      </header>

      {/* Menu items GRID */}
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div
            key={item.id}
            className="menu-grid-item fade-in"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <MenuItem
              item={item}
              onAddToOrder={onAddToOrder}
            />
          </div>
        ))}
      </div>

      {/* Fixed bottom bar with order button */}
      {itemCount > 0 && (
        <div className="menu-footer">
          <div className="menu-footer-content">
            <div className="order-badge">
              <span className="badge-count">{itemCount}</span>
              <span className="badge-text">{itemCount === 1 ? 'item' : 'items'} in cart</span>
            </div>
            <Button
              onClick={onViewOrder}
              ariaLabel={`View your cart with ${itemCount} items`}
            >
              View Cart
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuScreen;
