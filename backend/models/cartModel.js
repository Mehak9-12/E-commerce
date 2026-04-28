import mongoose from 'mongoose';
const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'Product ID is required'],
  },
  name: {
    type: String,
    required: [true, 'Product name is required'],
  },
  image: {
    type: String,
    required: [true, 'Product image is required'],
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative'],
  },
  qty: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1'], // Optimization: must buy at least 1
    default: 1,
  },
});

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Cart must belong to a user'],
      unique: true, // Optimization: A user should only have ONE cart document
    },
    items: [cartItemSchema], // Array of the schema above
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  },
);

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;
