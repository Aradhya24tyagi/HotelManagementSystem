import axios from "axios";
import {createContext, useState, useEffect, useContext} from "react";
import {useNavigate} from "react-router-dom";
import {useUser,useAuth} from "@clerk/clerk-react";
import {toast} from 'react-hot-toast'

axios.defaults.baseURL=import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
const AppContext = createContext();

export const AppProvider = ({children})=>{

    const currency = "$";
    const navigate = useNavigate();
    const {user} = useUser();
    const {getToken}= useAuth()

    const[isOwner,setIsOwner]=useState(false)
    const[showHotelReg,setShowHotelReg]=useState(false)
    const[searchedCities,setSearchedCities]=useState([])
    const[rooms,setRooms]=useState([])

    const fetchUser = async()=>{
        try {
            const {data}=await axios.get('/api/user',{headers:{Authorization:`Bearer ${await getToken()}`}})
            if(data.success){
                setIsOwner(data.role==="hotelOwner");
                setSearchedCities(data.recentSearchedCities)
            }else{
                setTimeout(()=>{
                    fetchUser()
                },5000)
            }
        } catch (error) {
         toast.error(error.message)   
        }
    }

    const fetchRooms = async()=>{
        try {
            const baseURL = axios.defaults.baseURL || 'http://localhost:3000';
            const apiUrl = `${baseURL}/api/rooms`;
            console.log('Fetching rooms from:', apiUrl);
            
            const {data}=await axios.get('/api/rooms')
            console.log('Rooms API response:', data);
            console.log('Rooms array:', data.rooms);
            
            if(data.success){
                const roomsArray = data.rooms || [];
                console.log('Rooms fetched:', roomsArray.length);
                if(roomsArray.length > 0) {
                    console.log('First room:', roomsArray[0]);
                    console.log('First room hotel:', roomsArray[0].hotel);
                }
                setRooms(roomsArray)
            }else{
                console.error('Rooms API error:', data.message);
                toast.error(data.message)
            }
        } catch (error) {
            console.error('Error fetching rooms:', error);
            console.error('Error response:', error.response);
            console.error('Error message:', error.message);
            toast.error(error.response?.data?.message || error.message || 'Failed to fetch rooms')
        }
    }

    useEffect(()=>{
        if(user){
            fetchUser();
        }
    },[user])
    
    useEffect(()=>{
        fetchRooms()
    },[])

    const value={
        currency,navigate,user,getToken,isOwner,setIsOwner,axios,
        showHotelReg,setShowHotelReg,searchedCities,setSearchedCities,rooms,setRooms,fetchUser
    }
    return(
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export const  useAppContext=()=> useContext(AppContext);