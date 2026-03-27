// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Todos from './pages/Todos';
import { useInventory } from './hooks/useTodos'; // เปลี่ยนชื่อให้ตรงตามที่แก้ใน hook

function App() {
  // เรียกใช้งาน Custom Hook (ใช้ชื่อฟังก์ชันที่เราแก้ใน useTodos.ts)
  const { products, addProduct, deleteProduct, updateQuantity } = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
        
        {/* Navigation เมนู */}
        <nav className="mb-8 ... bg-white shadow-lg border border-slate-100 p-5 rounded-2xl">
  <div className="container mx-auto flex gap-6 justify-center">
    <Link to="/" className="text-slate-700 hover:text-indigo-600 font-bold transition">📊 Dashboard</Link>
    <Link to="/todos" className="text-slate-700 hover:text-indigo-600 font-bold transition">📦 Manage Stock</Link>
  </div>
</nav>

        {/* พื้นที่แสดงผลของ Route - ปรับ max-w ให้กว้างขึ้นเพื่อให้เหมาะกับตารางสต๊อก */}
        <div className="w-full max-w-4xl bg-white p-6 rounded-xl shadow-md">
          <Routes>
            {/* ส่ง products แทน todos */}
            <Route path="/" element={<Home products={products} />} /> 
            
            {/* ส่ง Props ให้ตรงกับที่ Todos.tsx รอรับ (addProduct, updateQuantity, deleteProduct) */}
            <Route path="/todos" element={
              <Todos 
                products={products} 
                addProduct={addProduct} 
                deleteProduct={deleteProduct} 
                updateQuantity={updateQuantity} 
              />
            } />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;