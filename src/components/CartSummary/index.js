// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalPrice = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )
      const totalQuantity = cartList.reduce(
        (acc, item) => acc + item.quantity,
        0,
      )

      return (
        <div className="cart-summary-container">
          <div className="head-total-container">
            <h1 className="order-total-heading">Order Total:</h1>
            <h2 className="total-amount">RS {totalPrice}/-</h2>
          </div>
          <div className="button-quantity-container">
            <p>{totalQuantity} items in cart</p>
            <button className="checkout-button">Checkout</button>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)
export default CartSummary
