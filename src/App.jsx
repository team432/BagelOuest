import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import MenuScreen from './components/MenuScreen';
import OrderSummary from './components/OrderSummary';
import DeliveryForm from './components/DeliveryForm';
import ConfirmationScreen from './components/ConfirmationScreen';

/**
 * Main App Component
 *
 * Manages the overall application state and navigation between screens:
 * 1. Welcome - Landing page with start order button
 * 2. Menu - Browse and add items to order
 * 3. Summary - Review order before checkout
 * 4. Delivery - Enter delivery information
 * 5. Confirmation - Order success message
 *
 * All state is local (no backend). This is a demo application.
 */
function App() {
  // Current screen in the flow
  const [currentScreen, setCurrentScreen] = useState('welcome');

  // Items in the current order
  // Each item: { id, name, price, quantity, selectedOption }
  const [orderItems, setOrderItems] = useState([]);

  // Delivery information
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });

  /**
   * Add an item to the order
   * If same item with same option exists, increase quantity
   */
  const handleAddToOrder = (item) => {
    setOrderItems(prevItems => {
      // Check if item with same id and option already exists
      const existingIndex = prevItems.findIndex(
        i => i.id === item.id && i.selectedOption === item.selectedOption
      );

      if (existingIndex >= 0) {
        // Update quantity of existing item
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + item.quantity
        };
        return updated;
      } else {
        // Add new item
        return [...prevItems, item];
      }
    });
  };

  /**
   * Update quantity of an item in the order
   */
  const handleUpdateQuantity = (itemId, selectedOption, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId, selectedOption);
      return;
    }

    setOrderItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId && item.selectedOption === selectedOption
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  /**
   * Remove an item from the order
   */
  const handleRemoveItem = (itemId, selectedOption) => {
    setOrderItems(prevItems =>
      prevItems.filter(
        item => !(item.id === itemId && item.selectedOption === selectedOption)
      )
    );
  };

  /**
   * Update a delivery info field
   */
  const handleUpdateDeliveryInfo = (field, value) => {
    setDeliveryInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  /**
   * Submit the order (demo - just shows confirmation)
   */
  const handleSubmitOrder = () => {
    // In a real app, this would send the order to a backend
    // For this demo, we just navigate to confirmation
    setCurrentScreen('confirmation');
  };

  /**
   * Start a new order (reset everything)
   */
  const handleNewOrder = () => {
    setOrderItems([]);
    setDeliveryInfo({
      name: '',
      phone: '',
      address: '',
      notes: ''
    });
    setCurrentScreen('welcome');
  };

  // Render the current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return (
          <WelcomeScreen
            onStartOrder={() => setCurrentScreen('menu')}
          />
        );

      case 'menu':
        return (
          <MenuScreen
            orderItems={orderItems}
            onAddToOrder={handleAddToOrder}
            onViewOrder={() => setCurrentScreen('summary')}
          />
        );

      case 'summary':
        return (
          <OrderSummary
            orderItems={orderItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onAddMore={() => setCurrentScreen('menu')}
            onContinue={() => setCurrentScreen('delivery')}
          />
        );

      case 'delivery':
        return (
          <DeliveryForm
            deliveryInfo={deliveryInfo}
            onUpdateInfo={handleUpdateDeliveryInfo}
            onSubmit={handleSubmitOrder}
            onBack={() => setCurrentScreen('summary')}
          />
        );

      case 'confirmation':
        return (
          <ConfirmationScreen
            orderItems={orderItems}
            deliveryInfo={deliveryInfo}
            onNewOrder={handleNewOrder}
          />
        );

      default:
        return <WelcomeScreen onStartOrder={() => setCurrentScreen('menu')} />;
    }
  };

  return (
    <main className="app">
      {renderScreen()}
    </main>
  );
}

export default App;
