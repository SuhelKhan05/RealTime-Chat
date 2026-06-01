import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../main";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userSlice";

const getCurrentUser = () => {
  const dispatch = useDispatch();
    let { userData } = useSelector((state) => state.user);
    useEffect(() => {
    
    const fetchUser = async () => {
      try {
        const fetchResult = await axios.get(
          `${serverUrl}/api/user/currentuser`,
          { withCredentials: true },
        );

        dispatch(setUserData(fetchResult.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, [dispatch]);
};

export default getCurrentUser;
