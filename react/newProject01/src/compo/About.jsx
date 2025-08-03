import React from "react";
export default function About(){
return(
  <section id="about" className="py-20 text-center">
  <h2 className="text-3xl font-bold mb-6">About Us</h2>
  <p className="text-gray-700 max-w-3xl mx-auto mb-4">
      At FitZone, we believe in a holistic approach to fitness. Our state-of-the-art facility and dedicated trainers are here to support you in achieving your fitness goals.
  </p>
  <a href="#classes" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Learn More</a>
</section>
)
}