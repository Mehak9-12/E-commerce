import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';
export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: [],
      });
    }
    const itemIndex = cart.items.findIndex((item) => {
      item.product.toString() === productId;
    });
    if (itemIndex > -1) {
      // Scenario A: Item is already in cart
      cart.items[itemIndex].qty = qty;
    } else {
      // Scenario B: Item is new to the cart
      cart.items.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        qty,
      });
    }
    const updatedCart = await cart.save();
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const removeFromCart = async (req, res) => {
  try {
    const productId = req.params.id;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }
    const initialLength = cart.items.length;
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId,
    );
    if (cart.items.length === initialLength) {
      return res.status(404).json({ message: 'Item not in cart' });
    }
    await cart.save();

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      'items.product',
    );

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
