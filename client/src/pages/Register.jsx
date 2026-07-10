import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";


function Register() {
    const [emailError,setEmailError] = useState("");
    const [passwordError,setPasswordError] = useState("");
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [formData,setFormData] = useState({
        full_name: '',
        email: '',
        password: ''
    });
    const api_url = import.meta.env.VITE_API_URL;
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if(!e.target.validity.valid) setEmailError("Please enter a valid email address.");
        else{
            setEmailError("");
            setEmail(e.target.value);
            setFormData({
                ...formData,
                email: e.target.value
            });
        }
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        if(!e.target.validity.valid) setPasswordError("Password must be at least 6 characters long and include an uppercase letter, a lowercase letter, and a number.");
        else{
            setPasswordError("");
            setPassword(e.target.value);
            setFormData({
                ...formData,
                password: e.target.value
            });
        }
    }

    const handleFullNameChange = (e) => {
        setFullName(e.target.value);
        setFormData({
            ...formData,
            full_name: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(fullName && email && password) {
                const response = await fetch(`${api_url}/register`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                });
                const data = await response.json();
                toast.success(data.message, {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true
                });
        };
    }

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="flex flex-col gap-4 w-90 bg-cyan-800 rounded-xl p-10">
                <h1 className="text-2xl font-bold text-center text-white">Register</h1>
                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1 ">
                        <label htmlFor="full_name" className="text-white">Full Name</label>
                        <input type="text" id="full_name" placeholder="full name" value={fullName} onChange={handleFullNameChange} className="text-stone-300 px-3 py-2 rounded-xl outline-0 border-2 border-emerald-500 focus:border-2 focus:border-blue-500 autofill:bg-[#3c9683]" required/>
                    </div>
                    <div className="flex flex-col gap-1 ">
                        <label htmlFor="email" className="text-white">Email</label>
                        <input type="text" id="email" placeholder="email" value={email} onChange={handleEmailChange} className="text-stone-300 px-3 py-2 rounded-xl outline-0 border-2 border-emerald-500 focus:border-2 focus:border-blue-500 autofill:bg-[#3c9683]" pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" required/>
                        {emailError && <span className="text-red-500 text-sm">{emailError}</span>}
                    </div>
                    <div className="flex flex-col gap-1 text-stone-800">
                        <label htmlFor="password" className="text-white">Password</label>
                        <input type="password" id="password" placeholder="password" value={password} onChange={handlePasswordChange} className="text-stone-300 px-3 py-2 rounded-xl outline-0 border-2 border-emerald-500 focus:border-2 focus:border-blue-500 autofill:bg-[#3c9683]" pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$" required/>
                        {passwordError && <span className="text-red-500 text-sm">{passwordError}</span>}
                    </div>
                    <button type="submit" className="bg-emerald-500 text-white py-2 rounded-xl hover:bg-emerald-600">
                        Register
                    </button>
                </form>
                <div className="flex justify-center items-center gap-2">
                    <p className="text-white">Already have an account? <Link to="/auth/login" className="text-blue-300 hover:underline">Login</Link></p>
                </div>
            </div>
        </div>
    );
}

export default Register;