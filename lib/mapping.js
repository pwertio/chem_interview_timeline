export const ROLES = [
  '총괄',
  '면접 전·후 대기장 담당',
  '층별이동 담당',
  '고사장 담당',
  '문제열람실 담당'
]

export function mapEventToRoles(eventName) {
  const name = (eventName || '').toLowerCase();
  if (name.includes('개인면접 고사장 이동')) return ['면접 전·후 대기장 담당','층별이동 담당','고사장 담당']
  if (name.includes('개인면접 실시')) return ['고사장 담당']
  if (name.includes('문제열람실 이동')) return ['고사장 담당','층별이동 담당','문제열람실 담당']
  if (name.includes('문제열람 실시')) return ['문제열람실 담당']
  if (name.includes('개인과제 고사장 이동')) return ['문제열람실 담당','층별이동 담당','고사장 담당']
  if (name.includes('개인과제 면접 실시')) return ['고사장 담당']
  if (name.includes('면접 전·후 대기장 이동')) return ['고사장 담당','층별이동 담당','면접 전·후 대기장 담당']
  return []
}
