import { useState } from "react";
import "./MenuCard.css";

function MenuCard({ menu, onAddToCart }) {
  const [shotExtra, setShotExtra] = useState(false);
  const [syrupExtra, setSyrupExtra] = useState(false);

  const calculatePrice = () => {
    let price = menu.price;
    if (shotExtra) price += 500;
    if (syrupExtra) price += 0;
    return price;
  };

  const handleAddToCart = () => {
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
    <div className="menu-card">
      <div className="menu-image">
        <img src={menu.image} alt={menu.name} className="menu-image-photo" />
      </div>

      <div className="menu-info">
        <h3 className="menu-name">{menu.name}</h3>
        <p className="menu-price">{menu.price.toLocaleString()}원</p>
        <p className="menu-description">{menu.description}</p>
      </div>

      <div className="menu-options">
        <label className="option-checkbox">
          <input
            type="checkbox"
            checked={shotExtra}
            onChange={(e) => setShotExtra(e.target.checked)}
          />
          <span>샷 추가 (+500원)</span>
        </label>
        <label className="option-checkbox">
          <input
            type="checkbox"
            checked={syrupExtra}
            onChange={(e) => setSyrupExtra(e.target.checked)}
          />
          <span>시럽 추가 (+0원)</span>
        </label>
      </div>

      <button className="add-button" onClick={handleAddToCart}>
        담기
      </button>
    </div>
  );
}

export default MenuCard;
