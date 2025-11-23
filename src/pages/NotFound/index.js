// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>404 - 页面未找到</h1>
      <p>你访问的路径不存在～</p>
      <Link to="/" style={{ color: "#61dafb" }}>
        回到首页
      </Link>
    </div>
  );
}

export default NotFound; 