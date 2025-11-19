export default function TimelineTable({events}){
  return (
    <div className="overflow-auto bg-white rounded shadow">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-2">그룹</th>
            <th className="p-2">시작</th>
            <th className="p-2">종료</th>
            <th className="p-2">이벤트명</th>
            <th className="p-2">역할</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e,i)=> (
            <tr key={i} className="border-t">
              <td className="p-2">{e.group}</td>
              <td className="p-2">{e.start}</td>
              <td className="p-2">{e.end}</td>
              <td className="p-2">{e.eventName}</td>
              <td className="p-2">{(e.roles||[]).join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
