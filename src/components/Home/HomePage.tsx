export const HomePage = () => {
    return (
        <div className="min-h-screen bg-white text-black">
            <div className="bg-black text-white text-center text-xs py-2">
                Free shipping on orders over $100
            </div>

            <header className="bg-white border-b">
                <div className="mx-auto flex items-center justify-between p-4"> 
                    <a href="#" className="text-lg font-bold">
                        NUDE.
                    </a>
        
                    <nav className="flex items-center gap-3 text-xs sm:gap-4 md:gap-6 sm:text-sm">
                        <a href="#">BRANDS</a>
                        <a href="#">SCINCARE</a>
                        <a href="#">MAKEUP</a>
                        <a href="#">BODY</a>
                    </nav>
                    <nav className="flex items-center gap-4 text-xs sm:gap-4 md:gap-6 sm:text-sm">
                        <a href="#">SEARCH</a>
                        <a href="#">LOGIN</a>
                        <a href="#">BAG</a>
                    </nav>
                </div>
            </header>

            <main className="mx-auto bg-white">
                <section className="relative min-h-[20rem] overflow-hidden bg-violet-500 p-4 sm:p-6">
                    <div className="relative z-10 w-44 bg-white p-4 sm:w-56">
                        <p className="mb-2 text-sm font-semibold">Pure. Natural. You.</p>
                        <p className="mb-3 text-xs leading-5">
                            NUDE celebrates the beauty of simplicity and purity. Explore our range of products designed to enhance your natural charm.
                        </p>
                        <button className="border px-3 py-1 text-xs">
                            Shop now
                        </button>
                    </div>

                    <div className="absolute bottom-0 left-0 text-6xl font-bold leading-none text-indigo-900/70 sm:text-8xl lg:text-9xl">
                        NUDE.
                    </div>

                </section>

                <section className="p-4 sm:p-6">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <p className="text-xl">Best Sellers</p>

                        <button className="border px-3 py-1 text-xs sm:text-sm">
                            Shop all products
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        <div>
                            <div className="">
                                <img src="./src/assets/photo1.jpg"/>
                            </div>
                            <p className="mt-2 text-xs text-gray-500">Curology</p>
                            <p className="text-sm">Daily Moisturizer</p>
                            <p className="text-xs">$9.99</p>
                            <button className="mt-2 w-full border py-2 text-xs">
                                Add to bag
                            </button>
                        </div>

                        <div>
                            <div className="">
                                <img src="./src/assets/photo2.jpg"/>
                            </div>
                            <p className="mt-2 text-xs text-gray-500">Curology</p>
                            <p className="text-sm">Hydrating Cream</p>
                            <p className="text-xs">$9.99</p>
                            <button className="mt-2 w-full border py-2 text-xs">
                                Add to bag
                            </button>  
                        </div>

                        <div>
                            <div className="">
                                <img src="./src/assets/photo3.jpg"/>
                            </div>
                            <p className="mt-2 text-xs text-gray-500">Curology</p>
                            <p className="text-sm">The Rich Set</p>
                            <p className="text-xs">$9.99</p>
                            <button className="mt-2 w-full border py-2 text-xs">
                                Add to bag
                            </button>  
                        </div>

                        <div>
                            <div className="">
                                <img src="./src/assets/photo4.jpg"/>
                            </div>
                            <p className="mt-2 text-xs text-gray-500">Curology</p>
                            <p className="text-sm">Face Lotion</p>
                            <p className="text-xs">$9.99</p>
                            <button className="mt-2 w-full border py-2 text-xs">
                                Add to bag
                            </button>  
                        </div>
                    </div>
                </section>

                <section className="p-4 sm:p-10">
                    <p className="mb-6 text-xl">Perfect Your Routine</p>

                    <div className="grid gap-4 md:grid-cols-3">
                        
                        <div>
                            <div className="">
                                <img src="./src/assets/photo5.jpg"/>
                            </div>
                        <p className="mt-2 text-xs">A daily skincare routine for all skin types</p>
                        </div>

                        <div>
                            <div className="">
                                <img src="./src/assets/photo6.jpg"/>
                            </div>
                        <p className="mt-2 text-xs">Hydratic serum in action</p>
                        </div>

                        <div>
                            <div className="">
                                <img src="./src/assets/photo7.jpg"/>
                            </div>
                        <p className="mt-2 text-xs">Meet the new face</p>
                        </div>

                    </div>
                </section>
            </main>
        </div>
    )
}