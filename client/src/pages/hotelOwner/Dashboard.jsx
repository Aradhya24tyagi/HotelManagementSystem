import React, { useEffect, useMemo, useState } from 'react'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { useRef } from 'react'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

const Dashboard = () => {
  const { axios, getToken, isOwner, setShowHotelReg } = useAppContext()
  const [totalBookings, setTotalBookings] = useState(0)
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [recentBookings, setRecentBookings] = useState([])
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    // Only fetch dashboard data if user is an owner
    if (!isOwner) return;

    // Prevent duplicate fetches in React 18 StrictMode (dev) and ensure single API call
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchDashboard = async () => {
      try {
        const token = await getToken()
        if (!token) {
          toast.error('Authentication missing. Please login again.')
          return
        }
        const { data } = await axios.get('/api/bookings/hotel', {
          headers: { Authorization: `Bearer ${token}` }
        })
        if (data.success) {
          setTotalBookings(data.dashboardData?.totalBookings || 0)
          setTotalRevenue(data.dashboardData?.totalRevenue || 0)
          setRecentBookings(data.dashboardData?.bookings || [])
        } else {
          toast.error(data.message || 'Failed to load dashboard')
        }
      } catch (error) {
        toast.error(error.response?.data?.message || error.message)
      }
    }
    fetchDashboard()
  }, [axios, getToken, isOwner])

  const formattedRevenue = useMemo(
    () => currencyFormatter.format(totalRevenue || 0),
    [totalRevenue]
  )

  if (!isOwner) {
    return (
      <div className='flex flex-col items-center justify-center h-[70vh] text-center p-4'>
        <div className='bg-blue-50 p-8 rounded-2xl border border-blue-100 max-w-2xl shadow-sm'>
          <h1 className='text-3xl font-bold text-gray-800 mb-4'>Welcome to your Dashboard</h1>
          <p className='text-gray-600 mb-8 text-lg'>
            It looks like you haven't registered a hotel yet. Start your journey with QuickStay by listing your property today!
          </p>
          <button 
            onClick={() => setShowHotelReg(true)}
            className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-md'
          >
            Register Your Hotel
          </button>
          <div className='mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left'>
            <div className='p-3'>
              <p className='font-semibold text-blue-600 mb-1'>Reach Millions</p>
              <p className='text-xs text-gray-500'>Connect with travelers from all over the world.</p>
            </div>
            <div className='p-3'>
              <p className='font-semibold text-blue-600 mb-1'>Easy Management</p>
              <p className='text-xs text-gray-500'>Manage bookings and availability with ease.</p>
            </div>
            <div className='p-3'>
              <p className='font-semibold text-blue-600 mb-1'>Track Growth</p>
              <p className='text-xs text-gray-500'>Get real-time insights into your revenue.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='p-4'>
      <div className='mb-8'>
        <h1 className='text-2xl font-semibold text-gray-800'>Dashboard</h1>
        <p className='text-gray-600 mt-2'>
          Monitor your room listings, track bookings and analyze revenue-all in one place. 
          Stay updated with real-time insights to ensure smooth operations.
        </p>
      </div>

      <div className='flex gap-4 my-8'>
        <div className='bg-blue-50 border border-blue-100 rounded-lg flex p-4 pr-8'>
          <img src={assets.totalBookingIcon} alt="" className='max-sm:hidden h-10'/>
          <div>
            <p className='text-gray-600'>Total Bookings</p>
            <p className='text-gray-800 text-xl font-semibold'>{totalBookings}</p>
          </div>
        </div>

        <div className='bg-blue-50 border border-blue-100 rounded-lg flex p-4 pr-8'>
          <img src={assets.totalRevenueIcon} alt="" className='max-sm:hidden h-10'/>
          <div className='flex flex-col sm:ml-4'>
            <p className='text-blue-600 text-lg font-medium'>Total Revenue</p>
            <p className='text-gray-800 text-xl font-semibold'>{formattedRevenue}</p>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <h2 className='text-xl text-gray-800 font-medium mb-5'>Recent Bookings</h2>
      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-auto'>
        <table className='w-full'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
              <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room Name</th>
              <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.length === 0 && (
              <tr className='border-t border-gray-200'>
                <td className='py-3 px-4 text-gray-500' colSpan={3}>No bookings yet</td>
              </tr>
            )}
            {recentBookings.map((booking) => (
              <tr key={booking._id || booking.id} className='border-t border-gray-200'>
                <td className='py-3 px-4'>{booking.user?.username || booking.userName || 'N/A'}</td>
                <td className='py-3 px-4 max-sm:hidden'>{booking.room?.roomType || booking.roomName || 'N/A'}</td>
                <td className='py-3 px-4 max-sm:hidden'>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    booking.paymentStatus === 'Paid' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.paymentStatus || 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
