import React from 'react'
import Container from '../Components/Container'
import BreadCrumb from '../Components/BreadCrumb'
import Btn from '../Components/Btn'

const Account = () => {
  return (
    <div>
      <Container>
        <div>
            <div className='flex justify-between'> 
                <BreadCrumb/>
                <h2 className='mt-20'>Welcome! <span className='text-red-600'>Md Rimel</span> </h2>
            </div>

            <div className='mt-20 flex justify-between'>
                <div className=''>
                  <h2>Manage My Account</h2>
                  <h3 className='pl-6 pt-4 text-primary'>My Profile</h3>
                  <h3 className='pl-6 pt-2 text-gray-500'>Address Book</h3>
                  <h3 className='pl-6 pt-2 text-gray-500'>My Payment Options</h3>
                  <h2 className='pt-4'>My Orders</h2>
                  <h3 className='pl-6 pt-2 text-gray-500'>My Returns</h3>
                  <h3 className='pl-6 pt-2 text-gray-500'>My Cancellations</h3>
                  <h2 className='pt-4'>My WishList</h2>
                </div>


                <div className=' shadow-lg pt-10 px-20 pb-10'>
                    <h1 className='text-[20px] text-primary '>Edit Your Profile</h1>
                    <div className='flex justify-between mt-4'>
                        <div>
                            <h2 className=''>First Name</h2>
                            <input type="name" placeholder='' className='px-20 py-2 bg-[#F5F5F5] mt-2 ' />
                        </div>
                        <div>
                            <h2>Last Name</h2>
                            <input type="name" placeholder='' className='px-20 py-2 bg-[#F5F5F5] mt-2' />
                        </div>
                    </div>

                     <div className='flex justify-between mt-6'>
                        <div>
                            <h2 className=''>Email</h2>
                            <input type="email" placeholder='' className='px-20 py-2 bg-[#F5F5F5] mt-2 ' />
                        </div>
                        <div>
                            <h2>Address</h2>
                            <input type="name" placeholder='' className='px-20 py-2 bg-[#F5F5F5] mt-2' />
                        </div>
                    </div>

                    
                    <div className='mt-6'>
                      <div>
                            <h2 className=''>Password Changes</h2>
                            <input type="text"  className='bg-[#F5F5F5] py-2 px-66 mt-2 ' />
                        </div>
                          <div className='mt-2'>
                            <input type="text"   className='bg-[#F5F5F5] py-2 px-66 mt-2  ' />
                        </div>
                            <div className='mt-2'>
                            <input type="text"  className='bg-[#F5F5F5] py-2 px-66 mt-2 ' />
                        </div>
                    </div>


                    <div className='flex justify-end gap-3 mt-6 '>
                        <h3 className='mt-3.5'>Cancel</h3>
                        <Btn btn="Save Changes"/>
                    </div>

                </div>
            </div>
        </div>
      </Container>
    </div>
  )
}

export default Account
