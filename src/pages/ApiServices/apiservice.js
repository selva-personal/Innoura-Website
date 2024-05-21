

import axios from "axios";
import Swal from 'sweetalert2'


axios.defaults.headers.post['Access-Control-Allow-Origin'] = '*';

const API_ENDPOINT ="https://encipherhealth.com/api"



  export const sendMessagePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/sendMessage`,
        data,
      );
      Swal.fire({
        icon: "success",
        title: "Message submitted successfully!",
      });
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Message submitted failed!",
      });
    }
  };




 


  export const subscribePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/getEmail`,
        data,
      );
      Swal.fire({
        icon: "success",
        title: "Subscribed Sucessfully!",
      });
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Subscribed failed!",
      });
    }
  };


 
  
  