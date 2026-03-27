// src/components/AddTodoForm.tsx
import React, { useState } from 'react';

interface Props {
  // ปรับ onSubmit ให้รับค่า 3 อย่างตามโครงสร้าง Product
  onSubmit: (name: string, price: number, quantity: number) => void;
}

export const AddTodoForm: React.FC<Props> = ({ onSubmit }) => {
  // 1. สร้าง State สำหรับเก็บค่า Input ทั้ง 3 ช่อง
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ตรวจสอบความถูกต้องเบื้องต้น (Validation)
    if (!name.trim() || !price || !quantity) return;

    // ส่งค่ากลับไปที่ฟังก์ชันหลัก โดยแปลงราคาและจำนวนเป็นตัวเลข (Number)
    onSubmit(name.trim(), Number(price), Number(quantity));

    // ล้างค่าใน Form หลังจากเพิ่มเสร็จ
    setName('');
    setPrice('');
    setQuantity('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-inner">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* ช่องกรอกชื่อสินค้า */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600 ml-1">ชื่อสินค้า</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="เช่น เสื้อยืด, กาแฟ..."
            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        {/* ช่องกรอกราคา */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600 ml-1">ราคา (บาท)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
            min="0"
          />
        </div>

        {/* ช่องกรอกจำนวนเริ่มต้น */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600 ml-1">จำนวนเริ่มต้น</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="0"
            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
            min="0"
          />
        </div>
      </div>

      <button 
        type="submit" 
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md active:transform active:scale-[0.98]"
      >
        ➕ เพิ่มสินค้าเข้าสต๊อก
      </button>
    </form>
  );
};

export default AddTodoForm;