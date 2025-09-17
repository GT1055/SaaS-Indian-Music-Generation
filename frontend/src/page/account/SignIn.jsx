/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import PinkShadeBox from "../../components/shared/PinkShadeBox";
import Logo from "../../assets/images/logo1.png";
import ImageCard from "./ImageCard";
import SongFrame1 from "../../assets/images/songframe1.png";
import SongFrame2 from "../../assets/images/gifimage2.png";
import SongFrame3 from "../../assets/images/gifimage3.png";
import Input from "../../components/shared/input";
import eyeOpen from "../../assets/icons/eye-open.svg";

import Button from "../../components/shared/button";
import Google from "../../assets/images/google.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import GoogleSignInButton from "../../components/googlebtn";
// import GoogleSignInButton from "../../components/Googlebutton/googlebtn";


const SignIn = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState();
  const [email, setEmail] = useState();


  const handleSubmit = (e) => {
    e.preventDefault();
    // API call to sign up user
    axios
      .post(`${import.meta.env.VITE_API_URL}/user/login`, {
        "password": password,
        "email": email,
      })
      .then((response) => {
        console.log(response.data);
        localStorage.setItem('token', response.data.access_token.access_token);
        localStorage.setItem("islogin", "true");
        localStorage.setItem("id", response.data.user.id);
        toast.success("Sign up successful!");
        setPassword("")
        setEmail("")
        navigate("/")
      })
      .catch((error) => {
        console.error(error);
        toast.error("There was an error signing in.");
        setPassword("")
        setEmail("")
      });
  };
  return (
    <section className="min-h-screen login">
      <div className=" w-full min-h-screen relative overflow-hidden px-[30px] ">
        <div className="container  ">
          {/* logo  */}
          <div className="">
            <div className="">
              <img src={Logo} alt="" className="w-[88px]" />
            </div>
          </div>

          {/* main-section  */}
          <div className="flex items-center justify-between z-50">
            <div className="w-full max-w-[600px] ">
              <ImageCard SongFrame={SongFrame1} className={"ml-16"} />
              <ImageCard
                SongFrame={SongFrame2}
                className={"ml-auto mr-16 -mt-24"}
              />
              <ImageCard SongFrame={SongFrame3} className={"-mt-16 ml-6"} />
            </div>
            <div className="w-[400px] ">
              <div className="w-full max-w-[400px]  ml-auto">
                {/* top button  */}
                <div className=" flex items-center justify-center gap-[25px]">
                  <Link to="/sign-in">
                    {" "}
                    <button className=" sign-shadow-btn">Sign in</button>
                  </Link>
                  <Link to="/sign-up">
                    {" "}
                    <button className="sign-border-btn">Sign up</button>
                  </Link>
                </div>

                {/* form  */}
                <form className=" mt-[240px] flex flex-col gap-[20px]" onSubmit={handleSubmit}>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={"Enter Email"}
                    onChange={(e)=> setEmail(e.target.value)} 
                  />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder={"Password"}
                    icon={eyeOpen}
                    onChange={(f)=> setPassword(f.target.value)} 
                  />

                  <Link to="/forget-password">
                    <p className="text-right text-[#C1018C] medium">
                      Recover Password?
                    </p>
                  </Link>

                  <Button
                    className="btn-primary w-full h-[60px] mt-8"
                    text="Sign In"
                    // onClick={() => navigate("/")}
                  />
                </form>
                <div className="flex items-center justify-between gap-4 mt-16">
                  <div className="h-[1px] w-[120px] bg-[#DFDFDF]"></div>
                  <p className="small">Or continue with</p>
                  <div className="h-[1px] w-[120px] bg-[#DFDFDF] "></div>
                </div>
                <div className="mt-16">
               
                  <GoogleSignInButton  className="w-full h-[60px] btn-secondary"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PinkShadeBox className={"-z-10 -top-40 -left-40"} />
        <PinkShadeBox className={"-z-10 -top-40 -right-40"} />
        <PinkShadeBox className={"-z-10 -bottom-40 right-60"} />
      </div>
      <ToastContainer />
    </section>
  );
};

export default SignIn;
