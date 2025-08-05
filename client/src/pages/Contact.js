import React from 'react'
import Layout from '../components/layout/layout'
import {BiMailSend,BiPhoneCall,BiSupport} from "react-icons/bi"
const Contact = () => {
  return (
    <Layout title={"Contact Us"}>
        <div className='row contactus'>
          <div className='col-md-6'>
            <img
              src='/images/istockphoto-1450058572-612x612.jpg'
              alt="contactus"
              style={{width:"100%"}}
            />
          </div>
          <div className='col-md-4'>
            <h1 className='bg-dark p-2 text-white text-center'>Contact Us</h1>
            <p className='text-justify mt-2'>
              any query and info about products feel free to call anytime we 24X7 available
            </p>
            <p className='mt-3'>
              <BiMailSend/> : www.help@ecommerceapp.com
            </p>
            <p className='mt-3'>
              <BiPhoneCall/> : +216- 27-265-117
            </p>
            <p className='mt-3'>
              <BiSupport/> : 72 876 153
            </p>
          </div>
        </div>
    </Layout>
  )
}

export default Contact