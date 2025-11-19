import TimelineTable from '../components/TimelineTable'
import { useEffect, useState } from 'react'
import { generateSampleEvents } from '../lib/sample-data'

export default function FullTimeline(){
  const [events,setEvents] = useState([])
  useEffect(()=>{
    const custom = JSON.parse(localStorage.getItem('uploadedEvents')||'null')
    setEvents(custom || generateSampleEvents())
  },[])
  return (
    <div className="p-4 min-h-screen bg-sky-50">
      <h2 className="text-xl font-semibold mb-4">전체 일정 보기 (총괄)</h2>
      <TimelineTable events={events} />
    </div>
  )
}
