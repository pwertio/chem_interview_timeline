import { useEffect, useState } from 'react'
import TimelineCard from '../components/TimelineCard'
import DayTimelineView from '../components/DayTimelineView'
import { generateSampleEvents } from '../lib/sample-data'

export default function Timeline(){
  const [role,setRole] = useState(null)
  const [events,setEvents] = useState([])
  const [popup, setPopup] = useState(null)

  useEffect(()=>{
    const r = localStorage.getItem('selectedRole') || '총괄'
    setRole(r)
    const custom = JSON.parse(localStorage.getItem('uploadedEvents')||'null')
    const evs = custom || generateSampleEvents()
    const filter = r === '총괄' ? evs : evs.filter(e=> (e.roles||[]).includes(r))
    filter.sort((a,b)=> a.start.localeCompare(b.start))
    setEvents(filter)
  },[])

  function onPopup(msg){
    setPopup(msg)
    setTimeout(()=> setPopup(null), 6000)

    if ('Notification' in window && Notification.permission === 'granted'){
      new Notification(msg.type === 'pre' ? `곧 시작: ${msg.event.eventName}` : `시작: ${msg.event.eventName}`)
    }
  }

  async function requestPermission(){
    if (!('Notification' in window)) return alert('브라우저 알림을 지원하지 않습니다')
    const p = await Notification.requestPermission()
    alert('알림 권한: '+p)
  }

  return (
    <div className="min-h-screen p-4 bg-sky-50">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h2 className="text-lg font-semibold">내 타임라인 ({role})</h2>
        </div>
        <div>
          <button onClick={requestPermission} className="px-3 py-1 bg-white rounded shadow">브라우저 알림 허용</button>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-600">다음 이벤트까지: {events.length>0 ? events[0].start : '-'}</div>
      </div>

      {popup && (
        <div className="fixed left-4 right-4 top-4 z-50">
          <div className="bg-yellow-200 p-3 rounded shadow">{popup.type==='pre' ? '90초 전 알림 — ' : '이벤트 시작 — '}{popup.event.eventName}</div>
        </div>
      )}

      <div>
        {events.map((ev,i)=> (
          <TimelineCard key={i} event={ev} onPopup={onPopup} />
        ))}
      </div>

      <div className="mt-6">
        <h3 className="font-medium">Day Timeline (전체 흐름)</h3>
        <DayTimelineView events={events} />
      </div>
    </div>
  )
}
