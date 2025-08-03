import React from "react";
export default function Classies(){
  return(
    <section id="classes" className="py-20 bg-gray-200">
    <h2 className="text-3xl font-bold text-center mb-6">Our Classes</h2>
    <div className="flex flex-wrap justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg m-4 w-72">
            <h3 className="text-xl font-bold mb-2">Yoga</h3>
            <p className="text-gray-600 mb-4">Find balance and peace through our yoga classes.</p>
            <a href="#" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Join Now</a>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg m-4 w-72">
            <h3 className="text-xl font-bold mb-2">HIIT</h3>
            <p className="text-gray-600 mb-4">High-Intensity Interval Training for maximum results.</p>
            <a href="#" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Join Now</a>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg m-4 w-72">
            <h3 className="text-xl font-bold mb-2">Zumba</h3>
            <p className="text-gray-600 mb-4">Dance your way to fitness with our Zumba classes.</p>
            <a href="#" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Join Now</a>
        </div>
    </div>
</section>
  )
}