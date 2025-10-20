import { MdArrowForwardIos } from 'react-icons/md';
import products from '../home/Products.json';
import { AiFillStar } from 'react-icons/ai';

const FeaturedProducts = () => {
    return (
        <div className="bg-gradient-to-br from-green-100 via-green-200 to-emerald-300 min-h-screen">

            <div className="flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-10 lg:px-32">
                <h1 className="mt-6 md:mt-10 text-xl md:text-2xl font-semibold pt-6 md:pt-10">
                    Featured Products
                </h1>

                <button className="px-4 sm:px-6 py-2 md:py-3 mt-4 md:mt-14 rounded-md border border-emerald-600 text-emerald-600 font-semibold bg-white shadow-md hover:text-black hover:shadow-2xl hover:border-green-600 transition duration-200">
                    View All <MdArrowForwardIos className="inline-block ml-2" />
                </button>
            </div>


            <div className="px-4 sm:px-6 md:px-10 lg:px-32 mt-4 text-gray-700 text-center md:text-left">
                <p>Hand-picked fresh produce from trusted farmers</p>
            </div>


            <div className="px-4 sm:px-6 md:px-10 lg:px-32">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-10">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-lg shadow hover:shadow-2xl border-2 hover:text-green-600 border-gray-300 hover:border-green-300 transition-shadow duration-300 cursor-pointer"
                        >

                            <p className="bg-red-600 text-white rounded-lg text-xs sm:text-sm w-14 sm:w-16 h-6 sm:h-7 flex justify-center items-center ml-2 mt-2">
                                {product.discount}
                            </p>


                            <div className="flex justify-center mt-4">
                                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-lg flex justify-center items-center">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>


                            <p
                                className={`text-white rounded-lg w-30 h-6 ml-3 mt-2 text-xs sm:text-sm flex justify-center items-center ${product.status === "In Stock"
                                    ? "bg-green-600"
                                    : product.status === "Limited Stock"
                                        ? "bg-orange-500"
                                        : "bg-gray-400"
                                    }`}
                            >
                                {product.status}
                            </p>



                            <div className="p-4 text-center">
                                <h2 className="text-base sm:text-lg font-semibold truncate">{product.name}</h2>
                                <p className="text-gray-600 text-sm">by {product.brand}</p>


                                <div className="flex justify-center items-center mt-1">
                                    <AiFillStar className="text-yellow-400" />
                                    <span className="ml-1 text-gray-600 text-xs sm:text-sm">
                                        {product.rating} ({product.reviews})
                                    </span>
                                </div>

                                <p className="font-bold mt-2 text-sm sm:text-base">
                                    Rs. {product.price} <span className="text-xs sm:text-sm">per kg</span>
                                </p>


                                <button className="w-full py-2 mt-3 rounded-lg border-2 font-semibold bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md hover:shadow-2xl cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturedProducts;
