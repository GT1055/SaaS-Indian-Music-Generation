
import  { useState } from "react";
import PinkShadeBox from "../../components/shared/PinkShadeBox";
import Logo from "../../assets/images/logo1.png";
import ImageCard from "./ImageCard";
import SongFrame1 from "../../assets/images/songframe1.png";
import SongFrame2 from "../../assets/images/gifimage2.png";
import SongFrame3 from "../../assets/images/gifimage3.png";
import Input from "../../components/shared/input";
import eyeOpen from "../../assets/icons/eye-open.svg";

import Button from "../../components/shared/button";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import GoogleSignInButton from "../../components/googlebtn";

const SignUp = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [repassword, setRePassword] = useState('');
  const [email, setEmail] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (repassword !== password) {
      return toast.error("Passwords do not match");
    }


    // API call to sign up user
    axios
      .post( `${import.meta.env.VITE_API_URL}/user/signup`, {
        fullname: name,
        password: password,
        email: email,
        remember_me: rememberMe,
        profile_picture: ""
      })
      .then((response) => {
        console.log(response.data);
        toast.success("Sign up successful!");
        setPassword("");
        setEmail("");
        setRePassword("");
        setRememberMe(false); // reset to default value if needed
        setName("");
      })
      .catch((error) => {
        console.error(error);
        toast.error("There was an error signing up.");
        setPassword("");
        setEmail("");
        setRePassword("");
        setRememberMe(false); // reset to default value if needed
        setName("");
      });
  };

  return (
    <section className="min-h-screen login">
      <div className="w-full min-h-screen relative overflow-hidden px-[30px]">
        <div className="container">
          {/* logo */}
          <div>
            <div>
              <img src={Logo} alt="Logo" className="w-[88px]" />
            </div>
          </div>

          {/* main-section */}
          <div className="flex items-center justify-between z-50">
            <div className="w-full max-w-[600px]">
              <ImageCard SongFrame={SongFrame1} className={"ml-16"} />
              <ImageCard SongFrame={SongFrame2} className={"ml-auto mr-16 -mt-24"} />
              <ImageCard SongFrame={SongFrame3} className={"-mt-16 ml-6"} />
            </div>
            <div className="w-[400px]">
              <div className="w-full max-w-[400px] ml-auto">
                {/* top button */}
                <div className="bg-yellow- flex items-center justify-center gap-[25px]">
                  <Link to="/sign-in">
                    <button className="sign-border-btn">Sign in</button>
                  </Link>
                  <Link to="sign-up">
                    <button className="sign-shadow-btn">Sign up</button>
                  </Link>
                </div>

                {/* form */}
                <form className="mt-[80px] flex flex-col gap-[20px]" onSubmit={handleSubmit}>
                  <Input
                  style={{  color: "#000"}}
                    name="name"
                    type="text"
                    placeholder={"Full Name"}
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                  />
                  <Input
                  style={{  color: "#000"}}
                    name="email"
                    value={email}
                    type="email"
                    placeholder={"Enter Email"}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                  style={{  color: "#000"}}
                    name="password"
                    type="password"
                    placeholder={"Password"}
                    icon={eyeOpen}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Input
                  style={{  color: "#000"}}
                    name="confirmpassword"
                    type="password"
                    placeholder={"Confirm Password"}
                    icon={eyeOpen}
                    value={repassword}
                    onChange={(e) => setRePassword(e.target.value)}
                  />
             
                
                <div className="flex items-center">
                <input
                  type="checkbox"
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mr-2"
                />
                <label>
                  I agree to all the <strong>Terms</strong> and <strong>Privacy Policies</strong>
                </label>
              </div>
              
              
                  <Button
                    className="btn-primary w-full h-[60px] mt-8"
                    text="Sign Up"
                  />
                </form>
                <div className="flex items-center justify-between gap-4 mt-16">
                  <div className="h-[1px] w-[120px] bg-[#DFDFDF]"></div>
                  <p className="small">Or continue with</p>
                  <div className="h-[1px] w-[120px] bg-[#DFDFDF]"></div>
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

export default SignUp;
