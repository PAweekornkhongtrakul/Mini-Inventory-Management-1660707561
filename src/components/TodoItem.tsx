// src/components/TodoItem.tsx
import React from 'react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onUpdate: (id: number, amount: number) => void; // ฟังก์ชันเพิ่ม/ลดจำนวน
  onDelete: (id: number) => void;
}

export const TodoItem: React.FC<Props> = ({ product, onUpdate, onDelete }) => {
  // ตรวจสอบสถานะของหมด
  const isOutOfStock = product.quantity === 0;

  return (
    <div className={`flex items-center justify-between p-5 border rounded-xl shadow-sm transition-all
      ${isOutOfStock ? 'bg-red-50 border-red-200' : 'bg-white border-gray-100 hover:shadow-md'}`}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h3 className={`text-lg font-bold ${isOutOfStock ? 'text-red-700' : 'text-gray-800'}`}>
            {product.name}
          </h3>
          {isOutOfStock && (
            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">
              สินค้าหมด
            </span>
          )}
        </div>
        
        <p className="text-sm text-gray-500 font-medium">
          ราคา: <span className="text-gray-700">{product.price.toLocaleString()} บาท</span>
        </p>
        
        <p className={`text-sm font-bold ${isOutOfStock ? 'text-red-600' : 'text-blue-600'}`}>
          คงเหลือ: {product.quantity} ชิ้น
        </p>
      </div>
      
      <div className="flex flex-col items-end gap-3">
        <button 
          onClick={() => onDelete(product.id)} 
          className="text-gray-400 hover:text-red-500 text-xs transition-colors"
        >
          ลบรายการ
        </button>

        <div className="flex items-center bg-gray-100 rounded-lg p-1 gap-1">
          {/* ปุ่มลดจำนวน [-] ห้ามต่ำกว่า 0 (Logic อยู่ใน Hook แล้ว) */}
          <button 
            onClick={() => onUpdate(product.id, -1)}
            className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm hover:bg-orange-500 hover:text-white transition-colors font-bold"
          >
            -
          </button>
          
          <span className="w-8 text-center font-bold text-gray-700">
            {product.quantity}
          </span>

          {/* ปุ่มเพิ่มจำนวน [+] */}
          <button 
            onClick={() => onUpdate(product.id, 1)}
            className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm hover:bg-green-500 hover:text-white transition-colors font-bold"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;