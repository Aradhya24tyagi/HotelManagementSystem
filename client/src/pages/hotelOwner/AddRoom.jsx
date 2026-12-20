import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext.jsx'
import { assets } from '../../assets/assets'
import { toast } from 'react-hot-toast'

const ROOM_TYPES = ['Single Bed', 'Double Bed', 'Deluxe Suite']

const AMENITIES = [
  'Free WiFi',
  'Free Breakfast',
  'Room Service',
  'Mountain View',
  'Pool Access',
]

const AddRoom = () => {
  const { axios, getToken } = useAppContext()

  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  })

  const [roomType, setRoomType] = useState('')
  const [pricePerNight, setPricePerNight] = useState('')
  const [amenities, setAmenities] = useState(
    AMENITIES.reduce((acc, item) => ({ ...acc, [item]: false }), {})
  )
  const [loading, setLoading] = useState(false)

  const handleImageChange = (index, file) => {
    if (!file) return
    setImages(prev => ({ ...prev, [index]: file }))
  }

  const handleAmenityToggle = (label) => {
    setAmenities(prev => ({ ...prev, [label]: !prev[label] }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (!roomType || !pricePerNight || !Object.values(images).some(Boolean)) {
      toast.error('Please select room type, price and at least one image')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('roomType', roomType)
      formData.append('pricePerNight', pricePerNight)

      const selectedAmenities = AMENITIES.filter(a => amenities[a])
      formData.append('amenities', JSON.stringify(selectedAmenities))

      Object.values(images).forEach(file => {
        if (file) formData.append('images', file)
      })

      const token = await getToken()
      const { data } = await axios.post('/api/rooms', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      })

      if (data.success) {
        toast.success(data.message || 'Room created successfully')
        setRoomType('')
        setPricePerNight('')
        setAmenities(AMENITIES.reduce((acc, item) => ({ ...acc, [item]: false }), {}))
        setImages({ 1: null, 2: null, 3: null, 4: null })
      } else {
        toast.error(data.message || 'Failed to create room')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Add Room</h1>
      <p className="text-gray-600 mb-6 max-w-xl">
        Fill in the details carefully and add room images, pricing, and amenities to enhance the user booking experience.
      </p>

      <form
        onSubmit={onSubmitHandler}
        className="bg-white rounded-xl shadow-sm p-6 max-w-2xl space-y-6"
      >
        {/* Images */}
        <div>
          <p className="font-medium text-gray-800 mb-3">Images</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(index => (
              <label
                key={index}
                className="relative flex items-center justify-center border border-dashed border-gray-300 rounded-lg h-24 cursor-pointer bg-gray-50 hover:border-indigo-500"
              >
                {images[index] ? (
                  <img
                    src={URL.createObjectURL(images[index])}
                    alt={`upload-${index}`}
                    className="h-full w-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="flex flex-col items-center text-xs text-gray-500">
                    <img src={assets.uploadArea} alt="upload" className="h-8 mb-1" />
                    <span>Upload</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageChange(index, e.target.files?.[0])}
                />
              </label>
            ))}
          </div>
        </div>

        {/* Room type & price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Room Type
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 outline-indigo-500 text-sm"
            >
              <option value="">Select Room Type</option>
              {ROOM_TYPES.map(type => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price <span className="text-xs text-gray-500">/night</span>
            </label>
            <input
              type="number"
              min="0"
              value={pricePerNight}
              onChange={(e) => setPricePerNight(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 outline-indigo-500 text-sm"
              placeholder="0"
            />
          </div>
        </div>

        {/* Amenities */}
        <div>
          <p className="block text-sm font-medium text-gray-700 mb-2">Amenities</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
            {AMENITIES.map(label => (
              <label key={label} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={amenities[label]}
                  onChange={() => handleAmenityToggle(label)}
                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? 'Adding Room...' : 'Add Room'}
        </button>
      </form>
    </div>
  )
}

export default AddRoom