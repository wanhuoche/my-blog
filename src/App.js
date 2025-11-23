import './App.css';

import { Outlet } from "react-router-dom";

import NavBar from './component/NavBar/NavBar';

function App() {
  return (
    <div className="App">
      <NavBar />

      <main>
        <Outlet />   {/* ✅ 子路由会在这里渲染 */}
      </main>
      <footer style={{padding:"2rem", textAlign:"center", background:"#f5f5f5"}}>
        © 2025 Kingtrain - 版权所有
      </footer>
    </div>
  );
} 

export default App;
