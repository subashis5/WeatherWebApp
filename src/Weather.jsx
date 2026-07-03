import React, { useEffect, useState } from 'react'
import { ProgressBar } from 'react-loader-spinner'

const Weather = () => {
    const [value, setValue] = useState({})
    const [loading,setLoading] = useState(false)
    const[city,setCity] = useState({
        city:""
    })
    const[searhedCity,setSearchedCity] = useState("")

    const fetchData = async () => {

        const response = await fetch(`https://wttr.in/${city.city}?format=j1`    )
        const data = await response.json()
        setValue(data)
        setLoading(false)
    }


    console.log(value)

    const handleSubmit = (e)=>{
e.preventDefault();
setSearchedCity(city.city)
setValue({})
setLoading(true)
setTimeout(()=>{
fetchData()
},2000)

    }
    const handleInput = (e)=>{
const{name,value}=e.target;
setCity({...city,[name]:value})
    }
    return (
  <div className='w-full min-h-screen flex flex-col justify-center items-center gap-6'>
    
    <form
      className="w-[350px] p-6 flex flex-col justify-center items-center gap-4 bg-white rounded-xl shadow-lg"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        className="w-full p-3 border-2 border-sky-500 rounded-lg outline-none"
        placeholder='Search your city weather'
        onChange={handleInput}
        name='city'
      />

      <input
        type="submit"
        value="Get Weather"
        className='w-full p-3 border-2 border-sky-500 rounded-lg cursor-pointer hover:bg-sky-500 hover:text-white transition-all'
      />
    </form>

{
    loading?(<ProgressBar/>): 
   value.current_condition && (
        <div className="w-[350px] bg-white rounded-xl shadow-lg p-6 flex flex-col gap-3 text-center">
          <h2 className="text-2xl font-bold">
            City: {searhedCity.toLowerCase()}
          </h2>

          <p>🌡 Temperature: {value.current_condition[0].temp_C}°C</p>
          <p>💧 Humidity: {value.current_condition[0].humidity}%</p>
          <p>🤒 Feels Like: {value.current_condition[0].FeelsLikeC}°C</p>
          <p>☁ Weather: {value.current_condition[0].weatherDesc[0].value}</p>
        </div>
      )
    

}
   
  </div>
    )
}

export default Weather