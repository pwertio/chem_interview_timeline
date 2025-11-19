import {useState} from 'react'
import * as XLSX from 'xlsx'
import {mapEventToRoles} from '../lib/mapping'

export default function AdminUpload({onEvents}){
  const [preview, setPreview] = useState([])

  async function handleFile(e){
    const f = e.target.files[0]
    if (!f) return
    const data = await f.arrayBuffer()
    const wb = XLSX.read(data)
    const ws = wb.Sheets[wb.SheetNames[0]]
    const rows = XLSX.utils.sheet_to_json(ws, {header:1})
    const header = rows[0].map(h=>String(h).toLowerCase())
    const idx = {
      group: header.findIndex(h=>h.includes('group')),
      start: header.findIndex(h=>h.includes('start')||h.includes('시작')),
      end: header.findIndex(h=>h.includes('end')||h.includes('종료')),
      eventName: header.findIndex(h=>h.includes('event')||h.includes('이벤트')||h.includes('eventname')||h.includes('이름'))
    }
    const out = []
    for (let i=1;i<rows.length;i++){
      const r = rows[i]
      if(!r || r.length===0) continue
      const ev = { group: String(r[idx.group] ?? ''), start: String(r[idx.start] ?? ''), end: String(r[idx.end] ?? ''), eventName: String(r[idx.eventName] ?? ''), roles: mapEventToRoles(String(r[idx.eventName] ?? '')) }
      out.push(ev)
    }
    setPreview(out)
    onEvents && onEvents(out)
  }

  return (
    <div>
      <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} />
      <div className="mt-4">
        <h4 className="font-semibold">미리보기 ({preview.length})</h4>
        <div className="max-h-64 overflow-auto mt-2 bg-white p-2 rounded shadow">
          {preview.map((p,i)=> (
            <div key={i} className="text-xs border-b py-1">그룹:{p.group} · {p.start}-{p.end} · {p.eventName} · roles: {p.roles.join(', ')}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
