import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'

const LoginPopup = ({ setShowLogin }) => {
    const [currState, setCurrState] = useState("Login")
    const [data,setData] = useState({
        name:"",
        email:"",
        password:""

    })
    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data=>({...data,[name]:value}))
    }
 const onLogin = async (event) => {
    event.preventDefault();

    // simple frontend validation
    if (!data.email || !data.password) {
        alert("Please enter both email and password");
        return;
    }

    if (currState === "Sign up" && !data.name) {
        alert("Please enter your name to sign up");
        return;
    }

    // simulate success message
    if (currState === "Login") {
        alert(`Welcome back, ${data.email}!`);
    } else {
        alert(`Account created for ${data.name}!`);
    }

    // store fake login info
    localStorage.setItem("token", "fake-demo-token");
    localStorage.setItem("userEmail", data.email);

    // close popup
    setShowLogin(false);
};

  
    return (
        <div className='login-popup'>
            <form onSubmit={onLogin} className="login-Popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                
                <div className="login-popup-inputs">
                    {currState==="Login"?<></>:<input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='your name' required/>}
                    <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='your email' required/>
                    <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Password' required/>
                    </div>
                    <button type='submit'>{currState==="Sign up"?"Create account":"Login"}</button>
                    <div className="login-popup-condition">
                        <input type="checkbox" required/>
                        <p>By continuing, i agree to the terms of use & privacy policy.</p>
                    </div>
                    {currState==="Login"?<p>Create a new account? <span onClick={()=>setCurrState("Sign up")}>Click here</span></p>:
                    <p>Already have an account?<span onClick={()=>setCurrState("Login")}>Login here</span></p>}
                    
                    
            </form>
        </div>
    )
}

export default LoginPopup