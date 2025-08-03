import React from "react";

export default function Home(){
return(
<header className="relative bg-cover bg-center h-screen" style={{backgroundImage: 'url("https://as2.ftcdn.net/v2/jpg/02/86/09/83/1000_F_286098390_D2J4jLbOkCzikuSXxQBh26IxhR7t4i28.jpg")'}}>
    <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
    <div className="flex items-center justify-center h-full relative z-10 text-center">
        <div className="text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to FitZone</h1>
            <p className="text-lg md:text-xl mb-6">Your journey to a healthier lifestyle starts here.</p>
            <a href="#classes" className="bg-yellow-500 text-white py-3 px-6 rounded-lg text-lg hover:bg-yellow-600 transition duration-300">Get Started</a>
        </div>
    </div>
</header>

)
}