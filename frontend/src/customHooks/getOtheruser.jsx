import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../main";
import { useDispatch, useSelector } from "react-redux";
import { setOtherUsers, setSelectedUser, setUserData } from "../../redux/userSlice";

const getOtheruser = () => {
  const dispatch = useDispatch();
  let { userData ,selectedUser } = useSelector((state) => state.user);
  useEffect(() => {
     if(!userData) return;
    
    const fetchUser = async () => {
      try {
        const fetchResult = await axios.get(`${serverUrl}/api/user/otheruser`, {
          withCredentials: true,
        });
        
        dispatch(setOtherUsers(fetchResult.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, [selectedUser,userData]);
};

export default getOtheruser;
