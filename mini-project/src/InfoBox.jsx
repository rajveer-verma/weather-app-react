import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({ info }) {

    const HOT_URL = "https://media.istockphoto.com/id/1323823418/photo/low-angle-view-thermometer-on-blue-sky-with-sun-shining.webp?a=1&b=1&s=612x612&w=0&k=20&c=JfCdjP7brx9oUlLT6TIx9OTtEgvEGNpxDcDFqEz0Fo0=";
    const COLD_URL = "https://media.istockphoto.com/id/533292615/photo/alley-in-snowy-morning.webp?a=1&b=1&s=612x612&w=0&k=20&c=lWg4-TOkhEYtApLovZTgr8Gl4hCl1ttNVXNQjRJ161c=";
    const RAIN_URL = "https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.webp?a=1&b=1&s=612x612&w=0&k=20&c=AqmeafeXtSEbnuq1mxdDr9nSrXunta3huhlXpLRMnes=";

    return (
        <div>

            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={
                        info.humidity > 80
                            ? RAIN_URL
                            : info.temp > 15
                                ? HOT_URL
                                : COLD_URL
                    }
                    title="weather"
                />

                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}
                        {
                            info.humidity > 80
                                ? <ThunderstormIcon />
                                : info.temp > 15
                                    ? <SunnyIcon />
                                    : <AcUnitIcon />
                        }
                    </Typography>

                    <Typography variant="body2" color='text.secondary' component={"div"}>
                        <div>Temperature = {info.temp}°C</div>
                        <div>Humidity = {info.humidity}</div>
                        <div>Min Temp = {info.tempMin}</div>
                        <div>Max Temp = {info.tempMax}</div>
                        <div>Feels Like = {info.feelsLike}</div>
                        <h4>Weather Info - {info.weather}</h4>
                    </Typography>
                </CardContent>
            </Card>

        </div>
    );
}
