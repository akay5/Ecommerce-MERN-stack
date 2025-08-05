import React from 'react'
import Layout from '../components/layout/layout'

const About = () => {
  return (
    <Layout title={"About Us"}>
        <div className='row contactus'>
                  <div className='col-md-6'>
                    <img
                      src='/images/about.jpg'
                      alt="about us !"
                      style={{width:"90%"}}
                    />
                  </div>
                  <div className='col-md-4'>
                    <h1 className='bg-dark p-2 text-white text-center'>About Us</h1>
                    <p className='text-justify mt-2'>
                    Welcome to MERN Ecommerce, your go-to online store founded in 2025. We offer a wide range of products, including electronics, fashion, home essentials, and more, all carefully curated for quality and convenience.

                    Built on the MERN stack, our platform ensures a fast, secure, and user-friendly shopping experience. With reliable delivery, secure payments, and exceptional customer support, we’re here to make online shopping easy and enjoyable.

                    Thank you for choosing MERN Ecommerce—your trusted partner for all your shopping needs!                   </p>
                  </div>
          </div>
    </Layout>
  )
}

export default About