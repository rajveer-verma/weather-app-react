import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { use, useState } from 'react'

export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo] = useState({
        city:"Delhi",      
        feelsLike:24.84,
        humidity:47,
        temp:25.05,
        tempMax:26,
        tempMin:24,
        weather:"haze"
    });

    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo)
    }

    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App By Rv!</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}

