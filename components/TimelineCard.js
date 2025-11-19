import {useEffect, useState} from 'react'

function parseTimeToToday(t){
  const now = new Date()
  const [hh,mm] = t.split(':').map(Number)
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0)
  return d
}

export default function TimelineCard({event, onPopup}){
  const [secsLeft,setSecsLeft] = useState(()=> Math.max(0, Math.round((parseTimeToToday(event.start)-new Date())/1000)))

  useEffect(()=>{
    const id = setInterval(()=>{
      const s = Math.max(0, Math.round((parseTimeToToday(event.start)-new Date())/1000))
      setSecsLeft(s)
      if (s===90){
        onPopup && onPopup({type:'pre', event})
      }
      if (s===0){
        onPopup && onPopup({type:'start', event})
      }
    },1000)
    return ()=>clearInterval(id)
  },[event, onPopup])

  return (
    <div className="bg-white rounded-lg p-4 shadow mb-3">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-gray-500">{event.group}번 그룹</div>
          <div className="font-medium">{event.eventName}</div>
        </div>
        <div className="text-right">
          <div className="text-sm">{event.start} - {event.end}</div>
          <div className="text-xs text-gray-600">남은시간: {Math.floor(secsLeft/60)}:{String(secsLeft%60).padStart(2,'0')}</div>
        </div>
      </div>
    </div>
  )
}
