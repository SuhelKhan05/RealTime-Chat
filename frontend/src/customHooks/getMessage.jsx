import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../main";
import { useDispatch, useSelector } from "react-redux";
import { setUserData, setSelectedUser } from "../../redux/userSlice";
import { setMessageData } from "../../redux/messageSlice";

const getMessage = () => {
  const dispatch = useDispatch();
    // let {selectedUser} = useSelector((state) => state.user);
     const { selectedUser } = useSelector((state) => state.user);
    useEffect(() => {
    
    const fetchResult = async () => {
      if (!selectedUser?._id) return;

      try {
        const response = await axios.get(
          `${serverUrl}/api/user/getmessage/${selectedUser._id}`,
          { withCredentials: true },
        );
        console.log(getMessage.data);
        dispatch(setMessageData(response.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchResult();
  }, [selectedUser ,dispatch]);
};

export default getMessage;
