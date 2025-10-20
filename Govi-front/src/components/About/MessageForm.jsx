import React, { useRef } from 'react'
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function MessageForm() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_u165pun",
      "template_teodyjf",
      form.current,
      "OknXD-COlhhcS47W3"
    )

      .then(() => {
        toast.success("Message sent successfully!",{
          style:{
            background:"black",
            color:"lightgreen",
            
          }
        });
      })
      .catch((error) => {
        toast.error("Failed to send message. Please try again.",{
          style:{
            background:"black",
            color:"red",
            
          }
        });
      });
  }

  return (
    <div className="border-none shadow-2xl rounded-lg p-6 bg-white mb-24">
      <h3 className="font-semibold text-gray-900 mb-4">Send us a Message</h3>
      <form className="space-y-4" onSubmit={sendEmail} ref={form}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="border rounded px-3 py-2 w-full" placeholder="Your Name" name='name' required/>
          <input className="border rounded px-3 py-2 w-full" placeholder="Your Email" name='email' required/>
        </div>
        <input className="border rounded px-3 py-2 w-full" placeholder="Subject" name='title' required />
        <textarea className="border rounded px-3 py-2 w-full" placeholder="Your Message" rows={4} name='message' required/>
        <button type="submit" className="w-full  bg-green-600 hover:bg-green-700 text-white py-2 rounded-2xl cursor-pointer transition duration-200">
          Send Message
        </button>
        <ToastContainer position="top-right" autoClose={3000} />
      </form>
    </div>
  )
}

export default MessageForm
