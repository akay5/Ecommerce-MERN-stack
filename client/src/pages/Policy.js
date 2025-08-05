import React from 'react'
import Layout from '../components/layout/layout'

const Policy = () => {
  return (
    <Layout title={"Our Pilicies"}>
        <div className='row contactus'>
                  <div className='col-md-6'>
                    <img
                      src='/images/privacy.jpg'
                      alt="policy !"
                      style={{width:"100%"}}
                    />
                  </div>
                  <div className='col-md-4'>
                    <h1 className='bg-dark p-2 text-white text-center'>Our Privacy Policy</h1>
                    <p className='text-justify mt-2'>
                      privacy policy
                    </p>
                    <p className='text-justify mt-2'>
                    privacy policy                    </p>
                    <p className='text-justify mt-2'>
                    privacy policy                    </p>
                    <p className='text-justify mt-2'>
                    privacy policy                    </p>
                    <p className='text-justify mt-2'>
                    privacy policy                    </p>
                  </div>
          </div>
    </Layout>
  )
}

export default Policy