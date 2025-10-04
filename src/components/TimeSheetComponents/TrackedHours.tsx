import { trackedHoursData } from '@/data/TrackedHours'
import { Dot } from 'lucide-react'
import React from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'

const TrackedHours = () => {
  const totalWorked = trackedHoursData.reduce((sum, item) => sum + item.worked, 0)
  const totalBreak = trackedHoursData.reduce((sum, item) => sum + item.break, 0)

  const formatHours = (hours: number) => {
    const h = Math.floor(hours)
    const m = Math.floor((hours - h) * 60)
    return `${h}h ${m}min`
  }
  const averagedData = trackedHoursData.map(item => ({
    month: item.month,
    worked: +(item.worked / 30).toFixed(2),
    break: +(item.break / 30).toFixed(2),
  }))

  return (
    <div className="flex flex-col gap-4">
      <header className='md:text-[20px] text-[12px] text-center'>TRACKED HOURS</header>
      <div className="bg-white border border-[#E6E6E6] rounded-lg w-full px-2 py-4 space-y-2 ">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex flex-col">
            <div className="flex items-center">
              <Dot size={40} color="#56C447" strokeWidth={5} />
              <span className=" md:text-sm text-[10px] text-[#6F6F6F] font-normal -ml-1">Worked hour</span>
            </div>
            <span className="md:text-sm text-[10px] font-semibold ml-9.5">{formatHours(totalWorked)}</span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center">
              <Dot size={40} color="#EFCB56" strokeWidth={5} />
              <span className="md:text-sm text-[10px] text-[#6F6F6F] font-normal -ml-1">Breaks</span>
            </div>
            <span className="md:text-sm text-[10px] font-semibold ml-9.5">{formatHours(totalBreak)}</span>
          </div>
        </div>


<div className='w-ful'>
        <ResponsiveContainer height={298} className="mt-4 md:text-base text-[10px]">
          <BarChart
  data={averagedData}
  barCategoryGap={4}
  >
    <CartesianGrid strokeDasharray="2 2"/>
            <XAxis dataKey="month" />
            <YAxis
              tickLine={false}
              domain={[0, 20]} 
              tickCount={6}
              tickFormatter={(value) => {
                const h = Math.floor(value)
                const m = Math.round((value - h) * 60)
                if (h === 0 && m > 0) return `${m}min`
                if (m === 0) return `${h}h`
                return `${h}h`
              }}
            />
            <Tooltip
              formatter={(value: number) => {
                const h = Math.floor(value)
                const m = Math.round((value - h) * 60)
                if (h === 0 && m > 0) return `${m}min`
                if (m === 0) return `${h}h`
                return `${h}h ${m}min`
              }}
              labelFormatter={(label) => `Avg per day in ${label}`}
            />
            <Bar dataKey="worked" stackId="anything" fill="#56C447" barSize={20}/>
            <Bar dataKey="break"  stackId="anything" fill="#EFCB56" barSize={20} />
          </BarChart>
        </ResponsiveContainer>

        </div>

      </div>
    </div>
  )
}

export default TrackedHours
