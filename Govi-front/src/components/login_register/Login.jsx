import mainlogo from '../../assets/mainlogo.png';
import { Link, useNavigate } from 'react-router-dom';



function Login() {



    return (
        <div className="flex items-center justify-center min-h-screen bg-white">

            <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8">
                <img src={mainlogo} className="w-20 h-20 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-green-700 text-center mb-6">Login</h2>

                <form className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Username / Email
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your username or email"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                            required
                        />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                            required
                        />
                    </div>


                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700  text-white font-semibold rounded-lg shadow-md transition duration-200"
                    >
                        Login
                    </button>
                </form>


                <p className="text-center text-sm text-gray-600 mt-6">
                    Don’t have an account?{" "}
                    <Link to="/register"><button

                        className="text-green-600 hover:text-green-800 font-semibold underline"
                    >
                        Register
                    </button></Link>
                </p>
            </div>
        </div>
    )
}

export default Login;