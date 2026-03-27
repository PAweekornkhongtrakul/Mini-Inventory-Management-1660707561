// src/hooks/useTodos.ts
import { useState } from 'react';
import type { Product } from '../types'; // เปลี่ยนจาก Todo เป็น Product ตามที่แก้ใน types.ts

export const useInventory = () => {
  // 1. สร้าง State สำหรับเก็บรายการสินค้า (Products)
  const [products, setProducts] = useState<Product[]>([]);

  // 2. ฟังก์ชัน addProduct: รับชื่อ, ราคา, และจำนวนเริ่มต้น
  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };
    setProducts(prev => [...prev, newProduct]);
  };

  // 3. ฟังก์ชัน updateQuantity: สำหรับปุ่ม [+] และ [-] 
  // รับ id และ amount (เช่น +1 หรือ -1)
  const updateQuantity = (id: number, amount: number) => {
    setProducts(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + amount) } // ห้ามต่ำกว่า 0
          : item
      )
    );
  };

  // 4. ฟังก์ชัน deleteProduct: ลบสินค้าออกจากระบบ
  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  // ส่งคืนค่าและฟังก์ชันทั้งหมดที่โจทย์ต้องการ
  return { products, addProduct, updateQuantity, deleteProduct };
};