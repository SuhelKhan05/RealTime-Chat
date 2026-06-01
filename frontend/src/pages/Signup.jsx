import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import axios from "axios";
import { FadeLoader } from "react-spinners";

import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/userSlice";

const Signup = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          userName,
          email,
          password,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(result.data.user));
      navigate("/profile");

      setUserName("");
      setEmail("");
      setPassword("");
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.response.data);

      setError(error.response.data.message);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-[#ECE5DD] flex items-center justify-center">
      <div className="w-full max-w-[500px] h-[600px] bg-white rounded-2xl shadow-gray-200 shadow-lg flex flex-col gap-[30px]">
        <div className=" w-full h-[200px] bg-[#61e993] rounded-b-[30%] rounded-t-2xl  shadow-gray-200 shadow-lg flex items-center justify-center">
          <h1 className="text-[30px] font-extrabold text-gray-700">
            {" "}
            Welcome to <span className="text-white">Chatly!!</span>
          </h1>
        </div>

        <form
          action=""
          className="w-full flex flex-col gap-[20px]  items-center "
          onSubmit={handleSignUp}
        >
          <input
            type="text"
            placeholder="Username"
            className="w-[90%] h-[50px] outline-none  border-2 border-[#61e993] 
        px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-200 shadow-lg  text-gray-700 text-[19px]"
            onChange={(e) => setUserName(e.target.value)}
            value={userName}
            required
          />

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
              className="w-full h-full outline-none text-gray-700 text-[19px] px-[20px] py-[10px] bg-white "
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
                size={20}
              />
            ) : (
              "Sign-Up"
            )}
          </button>

          <p>
            Already Have An Account ?&nbsp;
            <span
              onClick={() => navigate("/login")}
              className="text-[#61e993] font-extrabold cursor-pointer"
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
