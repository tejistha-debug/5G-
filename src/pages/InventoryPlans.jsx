import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function InventoryPlans() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [newPlan, setNewPlan] = useState({
    name: '',
    price: '',
    data_limit_gb: '',
    type: ''
  })

  // Fetch plans from Supabase
  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('plans').select('*')
    if (error) {
      console.error('Error fetching plans:', JSON.stringify(error, null, 2))
    } else {
      setPlans(data)
    }
    setLoading(false)
  }

  // Add a new plan
  const addPlan = async () => {
    if (!newPlan.name || !newPlan.price) {
      alert('Please enter both name and price')
      return
    }

    const { data, error } = await supabase
      .from('plans')
      .insert([
        {
          name: newPlan.name,
          price: parseFloat(newPlan.price),
          data_limit_gb: newPlan.data_limit_gb ? parseFloat(newPlan.data_limit_gb) : null,
          type: newPlan.type || 'Standard',
          is_active: true
        }
      ])
      .select('*')

    if (error) {
      console.error('Error adding plan:', JSON.stringify(error, null, 2))
      alert('Error adding plan')
    } else {
      setPlans([...plans, ...data])
      setShowModal(false)
      setNewPlan({ name: '', price: '', data_limit_gb: '', type: '' })
    }
  }

  if (loading)
    return (
      <p className="p-6 text-[#415A77] text-lg font-medium animate-pulse">
        Loading plans...
      </p>
    )

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-[#415A77]">Inventory & Plans</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#415A77] text-white px-5 py-3 rounded-lg hover:bg-[#1B263B] transition"
        >
          + Create Plan
        </button>
      </div>

      {/* Plans Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#DEDED0] dark:bg-[#0D1B2A] text-[#0D1B2A] dark:text-[#DEDED0] shadow-2xl rounded-2xl overflow-hidden">
          <thead className="bg-[#BABF8F] text-[#0D1B2A] dark:bg-[#1B263B] dark:text-[#DEDED0]">
            <tr>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Plan Name</th>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Type</th>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Price</th>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Data Limit (GB)</th>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Subscribers</th>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Revenue ($)</th>
              <th className="py-4 px-6 text-left text-lg tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr
                key={plan.id}
                className="border-t border-[#BABF8F]/30 hover:bg-[#BABF8F]/25 dark:hover:bg-[#415A77]/40 transition"
              >
                <td className="py-4 px-6 font-medium text-lg">{plan.name}</td>
                <td className="py-4 px-6 text-lg">{plan.type || 'Standard'}</td>
                <td className="py-4 px-6 text-lg">${plan.price}</td>
                <td className="py-4 px-6 text-lg">{plan.data_limit_gb || '—'}</td>
                <td className="py-4 px-6 text-lg">{plan.subscribers || 0}</td>
                <td className="py-4 px-6 text-lg">${plan.revenue || 0}</td>
                <td className="py-4 px-6">
                  {plan.is_active ? (
                    <span className="px-3 py-1 text-sm rounded-full bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200">
                      Active
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-sm rounded-full bg-red-200 text-red-800 dark:bg-red-800 dark:text-red-200">
                      Inactive
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white dark:bg-[#0D1B2A] p-8 rounded-3xl w-[500px] shadow-2xl transition-all scale-100">
            <h2 className="text-2xl font-semibold mb-6 text-[#1B263B] dark:text-[#DEDED0]">
              Create New Plan
            </h2>
            <input
              type="text"
              placeholder="Plan Name"
              value={newPlan.name}
              onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
              className="w-full mb-4 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#415A77]"
            />
            <input
              type="text"
              placeholder="Type"
              value={newPlan.type}
              onChange={(e) => setNewPlan({ ...newPlan, type: e.target.value })}
              className="w-full mb-4 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#415A77]"
            />
            <input
              type="number"
              placeholder="Price ($)"
              value={newPlan.price}
              onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
              className="w-full mb-4 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#415A77]"
            />
            <input
              type="number"
              placeholder="Data Limit (GB)"
              value={newPlan.data_limit_gb}
              onChange={(e) =>
                setNewPlan({ ...newPlan, data_limit_gb: e.target.value })
              }
              className="w-full mb-6 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#415A77]"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 rounded-xl bg-gray-300 dark:bg-[#415A77] text-[#0D1B2A] dark:text-[#DEDED0] hover:opacity-90 transition"
              >
                Cancel
              </button>
              <button
                onClick={addPlan}
                className="px-5 py-2 rounded-xl bg-[#415A77] text-white hover:bg-[#1B263B] transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}




