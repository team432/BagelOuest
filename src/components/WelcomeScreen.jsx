import Button from './Button';
import heroImage from '../images/theme.png';
import './WelcomeScreen.css';

/**
 * Welcome screen - Bagel de l'Ouest
 * Features the shop's hero image, branding, and clear call-to-action
 */
function WelcomeScreen({ onStartOrder }) {
  return (
    <div className="welcome-screen fade-in">
      {/* Hero banner with shop image */}
      <div className="welcome-hero-banner">
        <img
          src={heroImage}
          alt="Bagel de l'Ouest - Fresh Montreal-style bagels from our wood-fired oven"
          className="hero-image"
        />
      </div>

      {/* Shop name and tagline */}
      <div className="welcome-content">
        <h1 className="welcome-title">Bagel de l'Ouest</h1>
        <p className="welcome-tagline">Authentic Montreal-Style Bagels</p>
        <p className="welcome-subtitle">
          Fresh from our wood-fired oven, delivered to your door.
          Perfect for breakfast with family and friends!
        </p>
      </div>

      {/* Feature highlights */}
      <div className="welcome-features">
        <div className="feature">
          <span className="feature-icon" role="img" aria-label="Fire">🔥</span>
          <span className="feature-text">Wood-Fired Oven</span>
        </div>
        <div className="feature">
          <span className="feature-icon" role="img" aria-label="Bread">🥯</span>
          <span className="feature-text">Baked Fresh Daily</span>
        </div>
        <div className="feature">
          <span className="feature-icon" role="img" aria-label="Truck">🚚</span>
          <span className="feature-text">Fast Delivery</span>
        </div>
      </div>

      {/* Main call to action */}
      <div className="welcome-action">
        <Button
          onClick={onStartOrder}
          size="large"
          ariaLabel="Start your breakfast order"
        >
          Start Your Order
        </Button>
      </div>

      {/* Help option for those who prefer calling */}
      <div className="welcome-help">
        <p className="help-text">Prefer to order by phone?</p>
        <a href="tel:514-683-2552" className="phone-link">
          <span className="phone-icon" role="img" aria-label="Phone">📞</span>
          Call us: (514) 683-2552
        </a>
        <p className="welcome-address">
          4404 Blvd. Des Sources, Dollard-des-Ormeaux
        </p>
      </div>
    </div>
  );
}

export default WelcomeScreen;
