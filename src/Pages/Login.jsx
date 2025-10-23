import React, { use, useState } from 'react';
import Navbar from '../Component/Navbar';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';
import { useRef } from 'react';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';

const Login = () => {
  const { logIn, signWithGoogle, setUser, resetPassword } = use(AuthContext);
  const location=useLocation()
  //  console.log(location)
  const navigate=useNavigate();
  const emailRef=useRef(null)
  const [pass, setPass]=useState(true)


const handleLogIn=(e)=>{
  e.preventDefault();
  const email=e.target.email.value;
  const password=e.target.password.value;



  logIn(email,password)
  .then(result=>{
    // console.log(result.user);
    setUser(result.user)
    navigate(`${location.state? location.state:"/"}`)
    
    e.target.reset()
    
    toast.success("login successfully")
  })
  .catch(error=>{
    toast.error(error.message)
  })
}
const signInWithGoogle = () => {
  signWithGoogle().then((res)=>{
    setUser(res.user)
    toast.success("google login successful")
    // console.log(res.user.photoURL);
     navigate(`${location.state ? location.state : "/"}`);
  }).catch(()=>{})
};
// handle reset password function here 
const handleResetPassword=()=>{
  const email=emailRef.current.value
 
  

  resetPassword(email).then(()=>{
    toast.success("please check your email")
  }).catch((e)=>{
    toast.error(e.message)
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
              Please Login
            </p>

            <label className="label">Email</label>
            <input
              ref={emailRef}
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <div className="relative">
              <input
                name="password"
                type={pass ? "password" : "text"}
                className="input"
                placeholder="Password"
              />
              <span
                onClick={() => setPass(!pass)}
                className="absolute right-5 top-3"
              >
                {pass ? <FaRegEyeSlash /> : <FaRegEye />}
              </span>
            </div>
            <p
              type="button"
              onClick={handleResetPassword}
              className="my-2 cursor-pointer hover:underline hover:text-blue-400"
            >
              Forget Password?
            </p>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-cyan-400 hover:to-blue-600 transition-all duration-300"
            >
              Login
            </button>
            <div className="divider divider-primary">Or</div>

            <button
              onClick={signInWithGoogle}
              className="btn bg-white text-black border-[#e5e5e5]"
            >
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Login with Google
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