import "./Cart.css";

function Cart({ cartItems, onOrder, onUpdateQuantity, onRemoveItem }) {
  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const isCartEmpty = cartItems.length === 0;

  const handleIncreaseQuantity = (index) => {
    if (onUpdateQuantity) {
      onUpdateQuantity(index, cartItems[index].quantity + 1);
    }
  };

  const handleDecreaseQuantity = (index) => {
    if (onUpdateQuantity) {
      const newQuantity = cartItems[index].quantity - 1;
      if (newQuantity > 0) {
        onUpdateQuantity(index, newQuantity);
      } else if (onRemoveItem) {
        onRemoveItem(index);
      }
    }
  };

  const handleRemoveItem = (index) => {
    if (onRemoveItem) {
      onRemoveItem(index);
    }
  };

  return (
    <div className="cart">
      <h2 className="cart-title">장바구니</h2>

      <div className="cart-content">
        <div className="cart-left">
          {isCartEmpty ? (
            <p className="cart-empty">장바구니가 비어있습니다.</p>
          ) : (
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="cart-item-main">
                    <div className="cart-item-info">
                      <p className="cart-item-name">
                        {item.name}
                        {item.options.length > 0 && (
                          <span className="cart-item-options">
                            {" "}
                            ({item.options.join(", ")})
                          </span>
                        )}
                      </p>
                      <p className="cart-item-price">
                        {(item.price * item.quantity).toLocaleString()}원
                      </p>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        className="cart-qty-btn"
                        onClick={() => handleDecreaseQuantity(index)}
                        aria-label="수량 감소"
                      >
                        -
                      </button>
                      <span className="cart-item-quantity">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => handleIncreaseQuantity(index)}
                        aria-label="수량 증가"
                      >
                        +
                      </button>
                      <button
                        className="cart-remove-btn"
                        onClick={() => handleRemoveItem(index)}
                        aria-label="항목 삭제"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart-right">
          <div className="cart-total">
            <span className="cart-total-label">총 금액</span>
            <span className="cart-total-price">
              {getTotalPrice().toLocaleString()}원
            </span>
          </div>

          <button
            className="order-button"
            onClick={onOrder}
            disabled={isCartEmpty}
            aria-label="주문하기"
          >
            주문하기
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
