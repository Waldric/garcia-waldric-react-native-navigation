import { Product } from '../features/products/types/product.types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 1299.00,
    stock: 15,
    imageUrl: require('../../assets/product-images/headset.png'),
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 2499.00,
    stock: 10,
    imageUrl: require('../../assets/product-images/smart_watch.png'),
  },
  {
    id: '3',
    name: 'Laptop Stand',
    price: 599.00,
    stock: 25,
    imageUrl: require('../../assets/product-images/laptop_stand.png'),
  },
  {
    id: '4',
    name: 'USB-C Cable',
    price: 299.00,
    stock: 50,
     imageUrl: require('../../assets/product-images/usb-c-cable.png'),
  },
  {
    id: '5',
    name: 'Mechanical Keyboard',
    price: 1899.00,
    stock: 8,
    imageUrl: require('../../assets/product-images/mech_keyboard.png'),
  },
  {
    id: '6',
    name: 'Wireless Mouse',
    price: 799.00,
    stock: 20,
    imageUrl: require('../../assets/product-images/mouse.png'),
  },
  {
    id: '7',
    name: 'Game Controller',
    price: 967.00,
    stock: 30,
    imageUrl: require('../../assets/product-images/controller.png'),
  },
  {
    id: '8',
    name: 'Wireless Earphones',
    price: 1200.00,
    stock: 12,
    imageUrl: require('../../assets/product-images/wireless_earphones.png'),
  },
];