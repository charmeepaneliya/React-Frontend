import {  createContext, useState } from "react";

export const BookingContext = createContext({
    bookingData:null,
    saveBooking:()=>{},
    clearBooking : ()=>{},
})

const BookingProvider = ({children})=>{
    const [bookingData,setBookingData] = useState(null);

    const saveBooking = (data)=>{
        setBookingData(data);
    }

    const clearBooking =()=>{
        setBookingData(null);
    };

    const value = {
        bookingData,
        saveBooking,
        clearBooking,
    }

    return(
        <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
    )
}

export default BookingProvider;