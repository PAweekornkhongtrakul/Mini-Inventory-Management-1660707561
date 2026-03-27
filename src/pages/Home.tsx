// src/pages/Home.tsx
import React from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
}

const Home: React.FC<Props> = ({ products }) => {
  const totalItems = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const outOfStockCount = products.filter(p => p.quantity === 0).length;

  return (
    <div className="p-8">
      <h1 className="text-4xl font-extrabold mb-10 text-slate-900 tracking-tight">📊 สรุปภาพรวมสต๊อก</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* จำนวนรายการสินค้า - ปรับให้ดูพอยและมีไอคอน */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 transition hover:border-indigo-100 hover:shadow-indigo-50">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-indigo-100 text-indigo-600 text-2xl p-4 rounded-full">📁</span>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">สินค้าทั้งหมด</p>
          </div>
          <p className="text-5xl font-extrabold text-indigo-600">{totalItems} <span className="text-xl font-medium text-slate-400">ชนิด</span></p>
        </div>

        {/* มูลค่ารวมสต๊อก */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 transition hover:border-green-100 hover:shadow-green-50">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-green-100 text-green-600 text-2xl p-4 rounded-full">💰</span>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">มูลค่ารวมสต๊อก</p>
          </div>
          <p className="text-5xl font-extrabold text-green-600">
            {totalValue.toLocaleString()} <span className="text-xl font-medium text-slate-400">บาท</span>
          </p>
        </div>

        {/* สินค้าที่หมด */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 transition hover:border-red-100 hover:shadow-red-50">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-red-100 text-red-600 text-2xl p-4 rounded-full">🚫</span>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">สินค้าที่ของหมด</p>
          </div>
          <p className="text-5xl font-extrabold text-red-600">{outOfStockCount} <span className="text-xl font-medium text-slate-400">รายการ</span></p>
        </div>
      </div>
      
      {totalItems === 0 && (
        <div className="mt-16 text-center text-slate-400 bg-white p-10 rounded-3xl border-2 border-dashed border-slate-200">
          <p className="text-lg">📦 ยังไม่มีข้อมูลในระบบ</p>
          <p className="mt-2 text-sm">กรุณาเพิ่มสินค้าที่หน้า "จัดการสินค้า"</p>
        </div>
      )}
    </div>
  );
};

export default Home;