import "./AdminPage.css";

function AdminPage({
  menus,
  orders,
  onIncreaseStock,
  onDecreaseStock,
  onChangeOrderStatus,
}) {
  // 대시보드 통계 계산
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "주문 접수").length,
    inProgress: orders.filter((o) => o.status === "제조 중").length,
    completed: orders.filter((o) => o.status === "제조 완료").length,
  };

  // 재고 상태 계산 함수
  const getStockStatus = (stock) => {
    if (stock === 0) return { label: "품절", className: "stock-out" };
    if (stock <= 5) return { label: "주의", className: "stock-warning" };
    return { label: "정상", className: "stock-normal" };
  };

  return (
    <div className="admin-page">
      {/* 관리자 대시보드 */}
      <section className="dashboard-section">
        <h2>관리자 대시보드</h2>
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-label">총 주문</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">주문 접수</div>
            <div className="stat-value">{stats.pending}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">제조 중</div>
            <div className="stat-value">{stats.inProgress}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">제조 완료</div>
            <div className="stat-value">{stats.completed}</div>
          </div>
        </div>
      </section>

      {/* 재고 현황 */}
      <section className="inventory-section">
        <h2>재고 현황</h2>
        <div className="inventory-grid">
          {menus.map((menu) => {
            const stockStatus = getStockStatus(menu.stock);
            return (
              <div key={menu.id} className="inventory-card">
                <div className="menu-name">{menu.name}</div>
                <div className="stock-info">
                  <span className="stock-count">{menu.stock}개</span>
                  <span className={`stock-status ${stockStatus.className}`}>
                    {stockStatus.label}
                  </span>
                </div>
                <div className="stock-controls">
                  <button
                    className="stock-btn decrease"
                    onClick={() => onDecreaseStock(menu.id)}
                    disabled={menu.stock === 0}
                  >
                    -
                  </button>
                  <button
                    className="stock-btn increase"
                    onClick={() => onIncreaseStock(menu.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 주문 현황 */}
      <section className="orders-section">
        <h2>주문 현황</h2>
        <div className="orders-container">
          {orders.length === 0 ? (
            <p className="no-orders">주문이 없습니다.</p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <span className="order-time">{order.time}</span>
                  <span className="order-total">
                    {order.total.toLocaleString()}원
                  </span>
                </div>
                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item">
                      {item.menu} x {item.quantity}
                      {item.options.length > 0 && (
                        <span className="order-options">
                          ({item.options.join(", ")})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  <button
                    className={`status-btn status-${order.status.replace(
                      /\s/g,
                      "-"
                    )}`}
                    onClick={() => onChangeOrderStatus(order.id)}
                    disabled={order.status === "제조 완료"}
                  >
                    {order.status === "주문 접수" && "제조 시작"}
                    {order.status === "제조 중" && "제조 완료"}
                    {order.status === "제조 완료" && "완료"}
                  </button>
                  <span
                    className={`status-badge status-${order.status.replace(
                      /\s/g,
                      "-"
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default AdminPage;
