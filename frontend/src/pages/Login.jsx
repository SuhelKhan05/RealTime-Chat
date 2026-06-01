import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import axios from "axios";
import { FadeLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser, setUserData } from "../../redux/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSignin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
       dispatch(setSelectedUser(null));

      setEmail("");
      setPassword("");
      setLoading(false);
    } catch (error) {
      console.log(error.response.data);
      setLoading(false);
      setEmail("");
      setPassword("");
      setError(error.response.data.message);
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  return (
    <div className="w-full h-screen bg-[#ECE5DD] flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[500px] h-[600px] bg-white rounded-2xl
       shadow-gray-200 shadow-lg flex flex-col gap-[40px]">
        <div className=" w-full h-[200px] bg-[#61e993] rounded-b-[30%] rounded-t-2xl 
         shadow-gray-200 shadow-lg flex items-center justify-center">
          <h1 className="text-[30px] font-extrabold text-gray-700">
            {" "}
            Login to <span className="text-white">Chatly!!</span>
          </h1>
        </div>

        <form
          onSubmit={handleSignin}
          action=""
          className="w-full flex flex-col gap-[20px]  items-center "
        >
          <input
            type="email"
            placeholder="Email"
            className="w-[90%] h-[50px] outline-none border-[#61e993] 
        border-2 px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-200 shadow-lg  text-gray-700 text-[19px]"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />

          <div
            className="w-[90%] h-[50px] border-[#61e993] 
            border-2 overflow-hidden rounded-lg  shadow-gray-200 shadow-lg relative"
          >
            <input
              type={`${show ? "text" : "password"}`}
              placeholder="Password"
              className="w-[90%] h-[50px] outline-none 
        px-[20px] py-[10px] bg-white rounded-lg "
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
            <span
              className="absolute top-[10px] right-[20px] text-[19px] 
            text-[#61e993] cursor-pointer"
              onClick={() => setShow(!show)}
            >{`${show ? "hidden" : "show"}`}</span>
          </div>

          <p>
            <span className="text-red-500 font-bold cursor-pointer">
              {!error == "" ? `*${error}` : ""}
            </span>
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-[200px] mt-[20px] py-[10px] bg-[#61e993] rounded-2xl 
  shadow-gray-400 shadow-lg text-[20px] hover:shadow-inner text-white font-bold 
  flex items-center justify-center"
          >
            {loading ? (
              <FadeLoader
                color="#ffffff"
                height={8}
                width={3}
                radius={1}
                margin={-2}
                speedMultiplier={1}
              />
            ) : (
              "Login"
            )}
          </button>

          <p>
            Want to Create a new Account ?&nbsp;
            <span
              onClick={() => navigate("/signup")}
              className="text-[#61e993] font-extrabold cursor-pointer"
            >
              Sign-up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
