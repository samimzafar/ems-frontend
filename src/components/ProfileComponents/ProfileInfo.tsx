import React from 'react'
import {
  PersonalProfileDetails,
  EmploymentProfileDetails,
  ContactInfoData
} from '@/data/ProfileInfoData'

const ProfileInfo = () => {
  return (
    <div className='flex flex-col gap-2'>
      <header className="md:text-base text-[14px] font-medium">PERSONAL INFO</header>
      <div className='bg-white rounded-[10px] border-[1.2px] border-[#E6E6E6] px-5 py-6 flex flex-col md:flex-row  gap-5 md:gap-30'>

        <div className='flex flex-col gap-10 flex-1/2'>

          {/* Personal Details */}
          <div className='flex flex-col space-y-2'>
            <header className="md:text-base text-[12px] font-medium mb-3">Personal Details</header>
            {PersonalProfileDetails.map((detail, index) => {
              const Icon = detail.icon
              return (
                <div key={index} className='flex justify-between items-start'>
                  <div className='flex items-center gap-2.5'>
                    {Icon && <Icon color="#7F7F7F" size={15} />}
                    <h6 className='md:text-[14px] text-[12px] font-normal text-[#7F7F7F]'>{detail.label}</h6>
                  </div>
                  <p className='md:text-[14px] text-[12px] font-medium max-w-65 text-right '>{detail.value}</p>
                </div>
              )
            })}
          </div>

          {/* Employment Details */}
          <div className='flex flex-col space-y-2'>
            <header className="md:text-base text-[12px] font-medium mb-3">Employment Details</header>
            {EmploymentProfileDetails.map((detail, index) => {
              const Icon = detail.icon
              return (
                <div key={index} className='flex justify-between items-start'>
                  <div className='flex items-center gap-2.5'>
                    {Icon && <Icon color="#7F7F7F" size={15} />}
                    <h6 className='md:text-[14px] text-[12px] font-normal text-[#7F7F7F]'>{detail.label}</h6>
                  </div>
                  <p className='md:text-[14px] text-[12px] font-medium max-w-65 text-right '>{detail.value}</p>
                </div>
              )
            })}
          </div>

        </div>

        {/* Contact Details */}
        <div className='flex flex-col space-y-2 flex-1/2'>
          <header className="md:text-base text-[12px] font-medium mb-3">Contact Details</header>
          {ContactInfoData.map((detail, index) => {
            const Icon = detail.icon
            return (
              <div key={index} className='flex justify-between items-start'>
                <div className='flex items-center gap-2.5'>
                  {Icon && <Icon color="#7F7F7F" size={15} />}
                  <h6 className='md:text-[14px] text-[12px] font-normal text-[#7F7F7F]'>{detail.label}</h6>
                </div>
                <p className='md:text-[14px] text-[12px] font-medium max-w-65 text-right '>{detail.value}</p>
              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}

export default ProfileInfo
