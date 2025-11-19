export default function DayTimelineView({events}){
  return (
    <div className="p-2">
      {events.map((ev,i)=> (
        <div key={i} className="border-l-2 border-gray-200 pl-3 mb-2">
          <div className="text-xs text-gray-500">{ev.start} - {ev.end} · 그룹 {ev.group}</div>
          <div className="font-sm">{ev.eventName}</div>
        </div>
      ))}
    </div>
  )
}
