// src/types.ts

// TODO: Lab Step 2 - สร้าง Interface สำหรับ Todo
// กำหนดให้มี id (number), title (string), และ completed (boolean)
export interface Product {
  id: number;
  name: string;    // เปลี่ยนจาก title เป็น name
  price: number;   // เพิ่มราคาสินค้า
  quantity: number; // เพิ่มจำนวนสต๊อก
}