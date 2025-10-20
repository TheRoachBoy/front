const Advertisement = () => {
    return (
        <div>
            <div className="w-full h-20  justify-center items-center mt-10 mb-10  text-2xl font-semibold inline-block text-center">
                Why Choose GoviMart ?
                <p className="text-sm text-gray-500 font-normal mt-3">Your trusted partner for fresh, quality produce</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 mb-10  justify-center items-center text-center">
                <div className="flex flex-col justify-center items-center">
                    <img src="https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RnJlc2glMjBQcm9kdWNlfGVufDB8fDB8fHww" alt="fresh produce" className="w-50 h-40 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Fresh Produce</h3>
                    <p className="text-sm text-gray-500 ">Farm-fresh fruits and vegetables delivered <br /> directly to your doorstep</p>
                </div>

                <div className="flex flex-col justify-center items-center">
                    <img src="https://media.istockphoto.com/id/2176104217/photo/farmer-standing-in-tomato-greenhouse-looking-at-camera.webp?a=1&b=1&s=612x612&w=0&k=20&c=cSevwgcEKPp98ChKeKcsrxMDWeVi021noInEyXDk75Q=" alt="Farmer" className="w-50 h-40 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Direct From Farmers</h3>
                    <p className="text-sm text-gray-500">Connect directly with local farmers and support sustainable agriculture</p>
                </div>

                <div className="flex flex-col justify-center items-center mb-5">
                    <img src="https://media.istockphoto.com/id/1777088857/photo/digital-security-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZZS0p9fbcn-KXSX19EYbntNRFcwvXtU2fTWZUEwQIyc=" alt="security" className="w-50 h-40 mb-2 rounded-2xl" />
                    <h3 className="text-lg font-medium">Secure Payments</h3>
                    <p className="text-sm text-gray-500">Safe and secure payment options with buyer protection guarantee</p>
                </div>
            </div>

        </div>
    )
}

export default Advertisement;