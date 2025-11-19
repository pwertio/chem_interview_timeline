import { mapEventToRoles } from './mapping'

// Helper: build full set for groups 1..8 using the repeated patterns you provided
const PATTERNS = [
  ['08:30','08:50','면접 전·후 대기장 입실 확인 및 전자기기 수거'],
  ['08:55','08:58','개인면접 고사장 이동'],
  ['09:00','09:15','개인면접 실시'],
  ['09:15','09:18','문제열람실 이동'],
  ['09:20','10:35','문제열람 실시'],
  ['10:35','10:38','개인과제 고사장 이동'],
  ['10:40','10:57','개인과제 면접 실시'],
  ['10:57','11:00','면접 전·후 대기장 이동'],
]

export function generateSampleEvents() {
  const events = []
  for (let g=1; g<=8; g++){
    PATTERNS.forEach(p=>{
      const [start,end,ename]=p
      const ev = { group: String(g), eventName: ename, start: start, end: end, roles: mapEventToRoles(ename) }
      events.push(ev)
    })
  }
  return events
}
