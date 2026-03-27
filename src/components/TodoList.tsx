// src/components/TodoList.tsx
import React from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  onDelete: (id: number) => void;
  onUpdate: (id: number, amount: number) => void;
}

export const TodoList: React.FC<Props> = ({ products, onDelete, onUpdate }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-xl border border-gray-100 shadow-sm">
        <p className="text-gray-400 font-medium">📦 ยังไม่มีสินค้าในสต๊อก</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="p-5 text-sm font-semibold text-slate-600">ชื่อสินค้า</th>
            <th className="p-5 text-sm font-semibold text-slate-600 text-right">ราคา (บาท)</th>
            <th className="p-5 text-sm font-semibold text-slate-600 text-center">คงเหลือ (ชิ้น)</th>
            <th className="p-5 text-sm font-semibold text-slate-600 text-center">จัดการ</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map(product => {
            const isOutOfStock = product.quantity === 0;
            return (
              <tr key={product.id} className={`${isOutOfStock ? 'bg-red-50' : 'hover:bg-slate-50'} transition-colors`}>
                <td className="p-5 font-medium text-slate-900 flex items-center gap-3">
                    {product.name}
                    {isOutOfStock && (
                        <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">สินค้าหมด</span>
                    )}
                </td>
                <td className="p-5 text-slate-700 text-right font-mono">{product.price.toLocaleString()}</td>
                <td className={`p-5 font-bold text-center ${isOutOfStock ? 'text-red-600' : 'text-slate-900'}`}>{product.quantity}</td>
                <td className="p-5 flex justify-center gap-2 items-center">
                    {/* ปุ่มจัดการรูปแบบใหม่ - ขนาดเท่ากัน */}
                    <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-1">
                        <button onClick={() => onUpdate(product.id, -1)} className="w-7 h-7 flex items-center justify-center bg-white rounded shadow-sm hover:bg-orange-500 hover:text-white transition font-bold">-</button>
                        <span className="w-7 text-center font-bold text-slate-700 text-xs">{product.quantity}</span>
                        <button onClick={() => onUpdate(product.id, 1)} className="w-7 h-7 flex items-center justify-center bg-white rounded shadow-sm hover:bg-green-500 hover:text-white transition font-bold">+</button>
                    </div>
                    <button onClick={() => onDelete(product.id)} className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-100 transition">ลบ</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};