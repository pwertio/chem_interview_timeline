import { useRouter } from 'next/router'
import RoleButton from '../components/RoleButton'
import { ROLES } from '../lib/mapping'

export default function Home(){
  const r = useRouter()
  function select(role){
    localStorage.setItem('selectedRole', role)
    r.push('/timeline')
  }
  return (
    <div className="min-h-screen bg-sky-50 p-4 flex flex-col items-center justify-between">
      <div className="mt-8 text-center">
        <h1 className="text-2xl font-bold mb-2">면접 진행요원 알림</h1>
        <p className="text-sm text-gray-600">역할을 선택하세요</p>
      </div>
      <div className="grid grid-cols-3 gap-4 place-items-center mt-8">
        {ROLES.map(rn=> (
          <RoleButton key={rn} role={rn} onSelect={select} />
        ))}
      </div>
      <div className="mb-6 w-full text-center text-xs text-gray-500">총괄은 전체 타임라인 열람 가능</div>
    </div>
  )
}
