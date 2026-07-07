import { useState } from "react";
import { Link } from "react-router";


function Login() {
    const [emailError,setEmailError] = useState("");
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if(!e.target.validity.valid) setEmailError("Please enter a valid email address.");
        else setEmailError("");
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if(email && password) {
            console.log('Email:', email);
            console.log('Password:', password);
        }
    }
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="flex flex-col gap-4 w-90 bg-[#3c9683] rounded-xl p-10 shadow-10xl">
                <h1 className="text-2xl font-bold text-center text-white">Login</h1>
                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1 ">
                        <label htmlFor="email" className="text-white">Email</label>
                        <input type="text" id="email" placeholder="email" value={email} onChange={handleEmailChange} className="text-stone-300 px-3 py-2 rounded-xl outline-0 border-2 border-emerald-500 focus:border-2 focus:border-blue-500 autofill:bg-[#3c9683]" pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" required/>
                        {emailError && <span className="text-red-500 text-sm">{emailError}</span>}
                    </div>
                    <div className="flex flex-col gap-1 text-stone-800">
                        <label htmlFor="password" className="text-white">Password</label>
                        <input type={showPassword ? "text" : "password"} id="password" placeholder="password" value={password} onChange={handlePasswordChange} className="text-stone-300 px-3 py-2 rounded-xl outline-0 border-2 border-emerald-500 focus:border-2 focus:border-blue-500 autofill:bg-[#3c9683]" pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$" required/>
                        <div>
                            <input type="checkbox" id="show_password" className="mt-2" onChange={() => setShowPassword(!showPassword)}/>
                            <label htmlFor="show_password" className="text-white ml-2">Show Password</label>
                        </div>
                    </div>
                    <button type="submit" className="bg-emerald-500 text-white py-2 rounded-xl hover:bg-emerald-600">
                        Login
                    </button>
                </form>
                <div className="flex justify-center items-center gap-2">
                    <p className="text-white">Don't have an account? <Link to="/auth/register" className="text-blue-300 hover:underline">Register</Link></p>
                </div>
            </div>
        </div>
    );
}

export default Login;