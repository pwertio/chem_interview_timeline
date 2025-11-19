export default function RoleButton({role,onSelect}){
  return (
    <button onClick={()=>onSelect(role)} className="w-28 h-28 rounded-xl shadow-lg flex items-center justify-center text-center p-2 bg-white">
      <div>
        <div className="text-sm text-gray-600">{role}</div>
      </div>
    </button>
  )
}
