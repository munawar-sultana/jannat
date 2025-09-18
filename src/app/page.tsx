// src/app/page.tsx
import React from "react"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Welcome to Our Bakery</h1>

      {/* فرنٹ پکچر */}
      <div className="w-full max-w-md h-64 relative rounded-lg shadow-lg overflow-hidden mb-6">
        {/* اپنی تصویر public فولڈر میں bakery.jpg کے نام سے رکھیں */}
        <Image src="/Ali- bakery.jpg" alt="Bakery" fill style={{ objectFit: "cover" }} />
      </div>

      <p className="text-center text-gray-700">
        Fresh breads and sweet treats every day.  
        Visit us for the best taste in town!
      </p>
    </main>
  )
}
