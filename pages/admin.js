import { useState } from 'react'
import AdminUpload from '../components/AdminUpload'
import TimelineTable from '../components/TimelineTable'

export default function Admin(){
  const [events,setEvents] = useState(() => JSON.parse(localStorage.getItem('uploadedEvents')||'null') || [])

  function handleEvents(ev){
    setEvents(ev)
    localStorage.setItem('uploadedEvents', JSON.stringify(ev))
  }

  function testNotify(){
    if ('Notification' in window && Notification.permission === 'granted'){
      new Notification('테스트 알림', { body: '관리자 테스트 알림입니다' })
    } else {
      alert('먼저 브라우저 알림 권한을 허용하세요')
    }
  }

  return (
    <div className="p-4 min-h-screen bg-sky-50">
      <h2 className="text-xl font-semibold mb-2">관리자 대시보드</h2>
      <div className="mb-4 bg-white p-4 rounded shadow">
        <AdminUpload onEvents={handleEvents} />
        <div className="mt-4">
          <button onClick={testNotify} className="px-3 py-1 bg-blue-500 text-white rounded">테스트 알림 보내기</button>
        </div>
      </div>

      <div>
        <h3 className="text-lg mb-2">업로드된 일정 미리보기</h3>
        <TimelineTable events={events} />
      </div>
    </div>
  )
}
