import React from 'react'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import MessageForm from './MessageForm'

function ContactForm() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id='contact'>
      <section>
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Contact Us</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <FiPhone className="text-green-600 text-xl" />
                <span>+94 77 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="text-green-600 text-xl" />
                <span>support@govimart.lk</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMapPin className="text-green-600 text-xl" />
                <span>Faculty of Technology , University of Colombo , Sri Lanka</span>
              </div>




            </div>

            <div style={{ width: "100%" }} className="rounded-lg relative overflow-hidden" >
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src="https://maps.google.com/maps?width=720&height=300&hl=en&q=Faculty%20of%20Technology,university%20of%20colombo%20,%20Srilanka+(GoviMart)&t=k&z=14&ie=UTF8&iwloc=B&output=embed"
                  title="Google Map"
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>



          </div>
          <MessageForm />

        </div>
      </section>
    </div>
  )
}

export default ContactForm