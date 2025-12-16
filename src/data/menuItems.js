/**
 * Menu items for Bagel de l'Ouest
 * Using local product images from src/images/
 */
import bagelImg from '../images/bagel.png';
import cheeseImg from '../images/cheese.png';
import cheeseDanishImg from '../images/cheese-danish.jpg';
import chocolateDanishImg from '../images/chocolate-danish.jpg';
import appleTurnoverImg from '../images/puff-pastry-apple-turnovers-4.jpg';
import bagelsImg from '../images/bagels.jpg';

export const menuItems = [
  {
    id: 1,
    name: "Fresh Bagels (Dozen)",
    description: "12 wood-fired Montreal bagels, warm from the oven",
    price: 14.99,
    options: ["Plain", "Sesame", "Everything"],
    defaultOption: "Plain",
    imageUrl: bagelImg
  },
  {
    id: 2,
    name: "Cream Cheese Tub",
    description: "Smooth, creamy spread - perfect with bagels",
    price: 4.99,
    imageUrl: cheeseImg
  },
  {
    id: 3,
    name: "Assorted Bagels (Half Dozen)",
    description: "6 assorted bagels - a taste of everything",
    price: 8.99,
    imageUrl: bagelsImg
  },
  {
    id: 4,
    name: "Chocolate Danish",
    description: "Flaky pastry with rich chocolate filling",
    price: 3.49,
    imageUrl: chocolateDanishImg
  },
  {
    id: 5,
    name: "Cheese Danish",
    description: "Golden pastry with sweet cream cheese",
    price: 3.49,
    imageUrl: cheeseDanishImg
  },
  {
    id: 6,
    name: "Apple Turnover",
    description: "Warm apple & cinnamon in flaky crust",
    price: 3.99,
    imageUrl: appleTurnoverImg
  }
];

/**
 * Format a price as USD currency
 */
export function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

/**
 * Calculate the total price of all items in the order
 */
export function calculateTotal(orderItems) {
  return orderItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
}
