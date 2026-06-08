import "./App.css"; // Import file CSS thuần
import { 
  LuLeaf, LuSun, LuArrowLeft, LuDroplets, LuThermometer, LuWind
} from "react-icons/lu";

export default function App() {
  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <LuLeaf className="icon-leaf" />
          <h2>Plantify</h2>
        </div>
        
        <nav className="nav-menu">
          <a href="#">Trang chủ</a>
          <a href="#">Khám phá</a>
          <a href="#">Gian hàng</a>
          <a href="#">Bác sĩ AI</a>
          <a href="#">Đồ thị tri thức</a>
          <a href="#">Blog</a>
        </nav>

        <div className="header-actions">
          <LuSun className="icon-sun" />
          <button className="btn-text">Hỏi AI</button>
          <button className="btn-text">Đăng nhập</button>
          <button className="btn-primary">Đăng ký</button>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="main-content">
        <button className="btn-back">
          <LuArrowLeft /> Quay lại
        </button>

        <div className="plant-layout">
          {/* Cột trái: Ảnh */}
          <div className="plant-image">
            <img 
              src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Monstera Deliciosa" 
            />
          </div>

          {/* Cột phải: Thông tin */}
          <div className="plant-info">
            <span className="badge">Dễ</span>
            <h1>Monstera Deliciosa</h1>
            <h2 className="subtitle">Monstera deliciosa</h2>
            
            <div className="tags">
              <span className="tag">Cây Monstera</span>
              <span className="tag">Trầu Bà Lá Xẻ</span>
            </div>

            <p className="description">
              Monstera Deliciosa là loại cây cảnh nội thất phổ biến với lá xẻ độc đáo. 
              Cây dễ trồng, thích hợp cho người mới bắt đầu và có khả năng thanh lọc không khí tốt.
            </p>

            <div className="care-grid">
              <div className="care-card">
                <LuDroplets className="care-icon water" />
                <div>
                  <p className="care-label">Tưới nước</p>
                  <p className="care-value">7-10 ngày/lần</p>
                </div>
              </div>
              <div className="care-card">
                <LuSun className="care-icon light" />
                <div>
                  <p className="care-label">Ánh sáng</p>
                  <p className="care-value">Ánh sáng gián tiếp</p>
                </div>
              </div>
              <div className="care-card">
                <LuThermometer className="care-icon temp" />
                <div>
                  <p className="care-label">Nhiệt độ</p>
                  <p className="care-value">21-25°C</p>
                </div>
              </div>
              <div className="care-card">
                <LuWind className="care-icon humidity" />
                <div>
                  <p className="care-label">Độ ẩm</p>
                  <p className="care-value">60-80%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}