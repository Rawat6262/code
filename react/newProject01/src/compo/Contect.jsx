import React from "react";
import { Link } from "react-router-dom";
export default function Contect(){
  return(
    <section id="contact" className="py-20 bg-gray-200">
    <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
    <p className="text-gray-700 max-w-2xl mx-auto mb-4">If you have any questions, feel free to reach out!</p>
    <Link to="#" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Get in Touch</Link>
</section>
  )
}