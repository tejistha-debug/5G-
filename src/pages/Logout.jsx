import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function Logout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <button
      onClick={handleLogout}
      className="text-sm bg-[#BABF8F] px-4 py-2 rounded hover:bg-[#A7AD7D]"
    >
      Log out
    </button>
  )
}
