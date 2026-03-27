
// src/pages/Todos.tsx
import React, { useState } from 'react';
import type { Product } from '../types';
import { AddTodoForm } from '../components/AddTodoForm'; // แก้ชื่อตามที่เราตกลงกัน
import { TodoList } from '../components/TodoList';    // เดี๋ยวเราจะไปแก้ไฟล์นี้ต่อ

interface Props {
  products: Product[];  
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, amount: number) => void;
  deleteProduct: (id: number) => void;
}

const Todos: React.FC<Props> = ({ products, addProduct, updateQuantity, deleteProduct }) => {
  // ข้อ 5: ระบบค้นหาสินค้า (Search Bar State)
  const [searchTerm, setSearchTerm] = useState('');

  // ข้อ 5: กรองรายการ (Filter) ตามชื่อสินค้าแบบ Real-time
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">📦 จัดการสต๊อกสินค้า</h1>
      
      {/* ข้อ 2: ฟอร์มเพิ่มสินค้า (AddTodoForm) */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">เพิ่มสินค้าใหม่</h2>
        <AddTodoForm onSubmit={addProduct} />
      </section>

      <hr className="my-8 border-gray-200" />

      {/* ข้อ 5: ช่องค้นหา (Search Bar) */}
      <section className="mb-6">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="ค้นหาชื่อสินค้า..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* ข้อ 2: รายการสินค้า (TodoList) */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">รายการสินค้าในระบบ</h2>
          <span className="text-sm text-gray-500">พบ {filteredProducts.length} รายการ</span>
        </div>
        
        <TodoList 
          products={filteredProducts} 
          onUpdate={updateQuantity} 
          onDelete={deleteProduct} 
        />

        {filteredProducts.length === 0 && (
          <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">ไม่พบสินค้าที่ตรงตามเงื่อนไข</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Todos;