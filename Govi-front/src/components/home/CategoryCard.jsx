import BlurText from "./BlurText";
const CategoryCard = () => {
    return (
        <div>
            <div className="flex justify-center items-center">
                <p className="text-2xl font-semibold mt-10">Shop by Category</p>
            </div>
            <div className="flex justify-center items-center mt-5 text-gray-500">
                <p>Discover fresh produce from our wide range of categories</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 p-5 mt-5">
                <div className="flex flex-col items-center  p-4 bg-white rounded-lg shadow hover:shadow-lg border-2 border-gray-300 hover:border-green-300 transition-shadow duration-300 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VmVnZXRhYmxlc3xlbnwwfHwwfHx8MA%3D%3D" alt="Vegetables" className="w-40 h-25 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Vegetables</h3>
                    <p className="text-sm text-gray-500">240+ Items</p>
                </div>

                <div className="flex flex-col items-center  p-4 bg-white rounded-lg shadow hover:shadow-lg border-2 border-gray-300 hover:border-green-300 transition-shadow duration-300 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RnJ1aXRzfGVufDB8fDB8fHww" alt="Fruits" className="w-40 h-25 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Fruits</h3>
                    <p className="text-sm text-gray-500">180+ Items</p>
                </div>

                <div className="flex flex-col items-center  p-4 bg-white rounded-lg shadow hover:shadow-lg border-2 border-gray-300 hover:border-green-300 transition-shadow duration-300 cursor-pointer">
                    <img src="https://media.istockphoto.com/id/1329795280/photo/variety-kind-of-dry-organic-cereal-and-grain-seeds-in-wooden-bowl-for-healthy-or-clean-food.webp?a=1&s=612x612&w=0&k=20&c=BDEBktis_L4xYZCdQqX2FioMBbRvDxQhas92NE7TEcY=" alt="Grains" className="w-40 h-25 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Grains</h3>
                    <p className="text-sm text-gray-500">95+ Items</p>
                </div>

                <div className="flex flex-col items-center  p-4 bg-white rounded-lg shadow hover:shadow-lg border-2 border-gray-300 hover:border-green-300 transition-shadow duration-300 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Organic" className="w-40 h-25 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Organic</h3>
                    <p className="text-sm text-gray-500">120+ Items</p>
                </div>
            </div>

        </div>
    )
}

export default CategoryCard;