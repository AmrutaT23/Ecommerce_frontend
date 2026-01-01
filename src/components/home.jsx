import React, { useState, useEffect } from 'react'
import { ShoppingBag, Smartphone, Laptop, Headphones, Watch, Gamepad2, Camera } from 'lucide-react';
import Smartphones from '../components/smatphones';

const Home = () => {
    const [active, setActive] = useState(0) 
    const [selectedCategory, setSelectedCategory] = useState("all");
    
    const categories = [
        { name: 'All Products', icon: ShoppingBag, value: 'all' },
        { name: 'Smartphones', icon: Smartphone, value: 'smartphones' },
        { name: 'Laptops', icon: Laptop, value: 'laptops' },
        { name: 'Audio', icon: Headphones, value: 'audio' },
        { name: 'Wearables', icon: Watch, value: 'wearables' },
        { name: 'Gaming', icon: Gamepad2, value: 'gaming' },
        { name: 'Cameras', icon: Camera, value: 'cameras' },
    ];

    
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryFromUrl = urlParams.get('category');
        if (categoryFromUrl) {
            const foundIndex = categories.findIndex(cat => 
                cat.value === categoryFromUrl.toLowerCase()
            );
            if (foundIndex !== -1) {
                setActive(foundIndex);
                setSelectedCategory(categories[foundIndex].value);
            }
        }
    }, []);

    return (
        <>
            <div className="w-full mt-2 flex overflow-x-auto space-x-8 py-4 px-4">
                {categories.map((x, index) => (
                    <div
                        key={index}
                        onClick={() => {
                            setActive(index);
                            setSelectedCategory(x.value);
                        }}
                        className={`
                            min-w-fit h-10 flex gap-3 p-6 items-center rounded-2xl font-bold text-md cursor-pointer transition-all
                            ${active === index
                                ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-xl"
                                : "bg-white shadow-lg hover:bg-gray-100"
                            }
                        `}
                    >
                        <x.icon className="w-6 h-6" />
                        <h2 className="whitespace-nowrap">{x.name}</h2>
                    </div>
                ))}
            </div>

            <div className='w-full bg-gradient-to-r from-cyan-500 to-emerald-500 mt-6 text-white text-center py-12 px-4'>
                <h1 className='font-extrabold text-4xl md:text-6xl mb-4'>Latest Tech Deals</h1>
                <h2 className='text-xl md:text-2xl mb-6'>Up to 50% off on selected electronics</h2>
                <button className='font-bold text-md bg-white text-emerald-500 px-6 py-3 rounded-2xl hover:shadow-2xl transition-shadow'>
                    Shop Now
                </button>
            </div>

            <Smartphones selectedCategory={selectedCategory} />
        </>
    )
}

export default Home;