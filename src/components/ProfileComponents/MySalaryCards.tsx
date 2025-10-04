import React from 'react'
const MySalaryCards = () => {
  return (
    <div className='flex flex-col gap-2'>
      <header className="text-base font-medium">MY SALARY</header>
      <div className="w-full grid md:grid-cols-5 grid-cols-2 gap-4">
        <div className="bg-white border border-[#E6E6E6] pl-4 pr-6 py-4 rounded-[10px] flex flex-col gap-2 ">
          <h4 className="text-sm font-medium text-[#848484]">Salary Type</h4>
          <h4 className="md:text-[26px] text-[18px] font-bold text-[#848484]">Fixed</h4>
        </div>
        <div className="bg-white border border-[#E6E6E6] pl-4 pr-6 py-4 rounded-[10px] flex flex-col gap-2 ">
          <h4 className="text-sm font-medium text-[#848484]">Net Salary</h4>
          <h4 className="md:text-[26px] text-[18px] font-bold text-[#FF9C00]">$ 2,880</h4>
        </div>
        <div className="bg-white border border-[#E6E6E6] pl-4 pr-6 py-4 rounded-[10px] flex flex-col gap-2 ">
          <h4 className="text-sm font-medium text-[#848484]">Bonuses</h4>
          <h4 className="md:text-[26px] text-[18px] font-bold text-[#79C447]">$ 150</h4>
        </div>
        <div className="bg-white border border-[#E6E6E6] pl-4 pr-6 py-4 rounded-[10px] flex flex-col gap-2 ">
          <h4 className="text-sm font-medium text-[#848484]">Deductions</h4>
          <h4 className="md:text-[26px] text-[18px] font-bold text-[#C44747]">$ 50</h4>
        </div>
        <div className="bg-white border border-[#E6E6E6] pl-4 pr-6 py-4 rounded-[10px] flex flex-col gap-2 ">
          <h4 className="text-sm font-medium text-[#848484]">Overtime</h4>
          <h4 className="md:text-[26px] text-[18px] font-bold text[#000000]">$ 10</h4>
        </div>
      </div>
    </div>
  )
}

export default MySalaryCards