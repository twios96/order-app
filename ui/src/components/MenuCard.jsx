import { useState } from "react";
import "./MenuCard.css";

function MenuCard({ menu, stock = 0, onAddToCart }) {
  const [shotExtra, setShotExtra] = useState(false);
  const [syrupExtra, setSyrupExtra] = useState(false);

  const isOutOfStock = stock === 0;

  const calculatePrice = () => {
    let price = menu.price;
    if (shotExtra) price += 500;
    if (syrupExtra) price += 0;
    return price;
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    const options = [];
    if (shotExtra) options.push("샷 추가");
    if (syrupExtra) options.push("시럽 추가");

    onAddToCart({
      id: menu.id,
      name: menu.name,
      basePrice: menu.price,
      options: options,
      price: calculatePrice(),
    });

    // 옵션 초기화
    setShotExtra(false);
    setSyrupExtra(false);
  };

  return (
    <div className={`menu-card ${isOutOfStock ? "out-of-stock" : ""}`}>
      <div className="menu-image">
        <img src={menu.image} alt={menu.name} className="menu-image-photo" />
        {isOutOfStock && <div className="out-of-stock-badge">품절</div>}
      </div>

      <div className="menu-info">
        <h3 className="menu-name">{menu.name}</h3>
        <p className="menu-price">{menu.price.toLocaleString()}원</p>
        <p className="menu-description">{menu.description}</p>
        <p className="menu-stock">재고: {stock}개</p>
      </div>

      <div className="menu-options">
        <label className="option-checkbox">
          <input
            type="checkbox"
            checked={shotExtra}
            onChange={(e) => setShotExtra(e.target.checked)}
            disabled={isOutOfStock}
          />
          <span>샷 추가 (+500원)</span>
        </label>
        <label className="option-checkbox">
          <input
            type="checkbox"
            checked={syrupExtra}
            onChange={(e) => setSyrupExtra(e.target.checked)}
            disabled={isOutOfStock}
          />
          <span>시럽 추가 (+0원)</span>
        </label>
      </div>

      <button
        className="add-button"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
      >
        {isOutOfStock ? "품절" : "담기"}
      </button>
    </div>
  );
}

export default MenuCard;
