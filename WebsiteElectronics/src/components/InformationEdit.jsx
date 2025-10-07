import React, { useEffect, useState } from "react";
import "./checkout.css";
import { useNavigate } from "react-router-dom";
import { GetAllUsers, GetUserById } from "../services/ConnectToApi";

const InformationEdit = ({ onNext }) => {
  const [deliveryMethod, setDeliveryMethod] = useState("store");
  const [city, setCity] = useState("Bình Dương");
  const [district, setDistrict] = useState("");
  const [store, setStore] = useState("");
  const [note, setNote] = useState("");
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  const totalPayment = localStorage.getItem("totalPayment") || "0";
  const userId = localStorage.getItem("userId");

  const goBack = () => {
    alert("Quay lại giỏ hàng");
    localStorage.removeItem("totalPayment");
    navigate("/card");
  };

  useEffect(() => {
    
    GetUserById(userId)
      .then((response) => {
        // Đảm bảo users luôn là mảng
        let data = response.data;
        if (!Array.isArray(data)) {
          data = data ? [data] : [];
        }
        setUsers(data);
        console.log("Fetched users:", data);
      })
      .catch((error) => {
        setUsers([]);
        console.error("Error fetching users:", error);
      });

  }, []);

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <span className="back-btn">←</span>
        <h2>Thông tin</h2>
      </div>

      {/* Tabs */}
      <div className="checkout-tabs">
        <div className="tab active">1. THÔNG TIN</div>
        <div className="tab">2. THANH TOÁN</div>
      </div>

      {/* Product */}
      {/* <div className="product-card">
        <img
          src="https://via.placeholder.com/80"
          alt="product"
          className="product-img"
        />
        <div className="product-info">
          <p>Chuột không dây Ugreen Silent MU006 - Đen</p>
          <p className="price">190.000đ <span className="old-price">299.000đ</span></p>
          <p>Số lượng: 1</p>
        </div>
      </div> */}

      <div className="section">
        <h3>Sản phẩm</h3>
        <div className="product-summary">
          <p>Số lượng sản phẩm: <span>01</span></p>
          <p>Tổng tiền hàng: <span>{totalPayment}đ</span></p>
          <p>Phí vận chuyển: <span>Miễn phí</span></p>
          
          <p className="total">Tổng tiền: <b>{totalPayment}đ</b></p>
        </div>  
      </div>

      {/* Customer Info */}
      <div className="section">
        <h3>THÔNG TIN KHÁCH HÀNG</h3>
        <div className="info-box">
          {users.map((user) => (
            <div key={user.id} className="info-item">
              <p><b>Họ và tên:</b> {user.firstName} {user.lastName}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Số điện thoại:</b> {user.phoneNumber}</p>
              <p><b>Địa chỉ:</b> {user.address}</p>
              <p><b>Thành phố:</b> {user.city}</p>
              <p><b>Quốc Gia:</b> {user.country}</p>
              <p><b>Zip core:</b> {user.zipCore}</p>
            </div>
          ))}
          <button className="btn-secondary" onClick={() => alert("Chỉnh sửa thông tin")}>Chỉnh sửa</button>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="section">
        <h3>THÔNG TIN NHẬN HÀNG</h3>
        <div className="delivery-method">
          <label>
            <input
              type="radio"
              checked={deliveryMethod === "store"}
              onChange={() => setDeliveryMethod("store")}
            />{" "}
            Nhận tại cửa hàng
          </label>
          <label>
            <input
              type="radio"
              checked={deliveryMethod === "home"}
              onChange={() => setDeliveryMethod("home")}
            />{" "}
            Giao hàng tận nơi
          </label>
        </div>

        <div className="form-group">
          <label>Tỉnh/Thành phố</label>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option>Bình Dương</option>
            <option>Hà Nội</option>
            <option>TP Hồ Chí Minh</option>
          </select>
        </div>

        <div className="form-group">
          <label>Chọn quận/huyện</label>
          <select value={district} onChange={(e) => setDistrict(e.target.value)}>
            <option>--Chọn--</option>
            <option>Quận 1</option>
            <option>Quận 2</option>
          </select>
        </div>

        <div className="form-group">
          <label>Chọn địa chỉ cửa hàng</label>
          <select value={store} onChange={(e) => setStore(e.target.value)}>
            <option>--Chọn--</option>
            <option>CellphoneS Bình Dương</option>
            <option>CellphoneS Hà Nội</option>
          </select>
        </div>

        <div className="form-group">
          <label>Ghi chú khác (nếu có)</label>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
      </div>

      {/* Total */}
      <div className="checkout-footer">
        <p>Tổng tiền tạm tính: <b>{totalPayment}</b></p>
        <button className="btn-primary" onClick={() => navigate("/payment")}>Tiếp tục</button>
        <button className="btn-warning" onClick={goBack}>Quay lại</button>
      </div>
    </div>
  );
};

export default InformationEdit;