import React, { use } from 'react';
import Navbar from '../Component/Navbar';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const {logIn}=use(AuthContext)
  const navigate=useNavigate();


const handleLogIn=(e)=>{
  e.preventDefault();
  const email=e.target.email.value;
  const password=e.target.password.value;



  logIn(email,password)
  .then(result=>{
    console.log(result.user);
    navigate("/")
    
    e.target.reset()
    
    toast.success("login successfully")
  })
  .catch(error=>{
    toast.error(error.message)
  })
}


    return (
      <div>
        <header>
          <Navbar></Navbar>
        </header>
        <div className=" bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex justify-center items-center min-h-screen">
          <form
            onSubmit={handleLogIn}
            className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
          >
            <p className=" text-3xl text-center  bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Login
            </p>

            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
            />

            <button type='submit' className="px-6 py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-cyan-400 hover:to-blue-600 transition-all duration-300">
                   Please Login 
            </button>

            <p>
              New here ? pleaser{" "}
              <Link className="text-blue-500" to="/auth/register">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    );
};

export default Login;