import React from 'react'
import Nav from '../components/Nav'
import WeatherCards from '../components/WeatherCards'
import SearchBar from '../components/SearchBar'
import Filter from '../components/Filter'
import Fuse from "fuse.js";


import sunny from '../assets/weather/sunny.png'
import cloudy from '../assets/weather/cloudy.png'
import rainy from '../assets/weather/rainy.png'
import thunder from '../assets/weather/thunder.png'
import snowy from '../assets/weather/snowy.png'
import mist from '../assets/weather/mist.png'

import { useEffect, useState } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from '../components/Footer'

import { getWeather } from '../services/WeatherServices';
import cities from '../data/cities.json';
import { getWeatherByCoords } from '../services/WeatherServices';
import LoadingAnimation from '../components/LoadingAnimation'

function Home() {

  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case "clear":
        return sunny;   
      case "clouds":
        return cloudy;        
      case "rain":
      case "drizzle":
        return rainy; 
      case "thunderstorm":
        return thunder; 
      case "snow":
        return snowy; 
      case "mist":
      case "fog":
      case "haze":
      case "smoke":
      case "dust":
      case "sand":
      case "ash":
      case "squall":
      case "tornado":
        return mist;        
      default:
        return sunny;    
    }
  };

 


   const getRandomCities = (num) => {
    const shuffled = [...cities].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, num);
  };

  const [weatherDataList, setWeatherDataList] = useState([]);
  const [loading, setLoading] = useState(true); 

    useEffect(() => {
      AOS.init({ duration: 1000, once: true });

      const fetchWeather = async () => {
        try {
          setLoading(true);
          const data = await Promise.all(
            cities.slice(0, 100).map(async (city) => {
              const weather = await getWeatherByCoords(city.lat, city.lon);
              return { ...weather, name: city.name };
            })
          );
          setWeatherDataList(data.filter(Boolean));
        } catch (err) {
          console.error("Error fetching weather:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchWeather();
    }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const fuse = new Fuse(cities, { keys: ["name"], threshold: 0.3 });

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (!term) {
      setSearchResults([]);
      return;
    }

    const matchedCities = fuse.search(term).slice(0, 20).map(result => result.item);

    const data = await Promise.all(
      matchedCities.map(async city => {
        const weather = await getWeatherByCoords(city.lat, city.lon);
        return { ...weather, name: city.name };
      })
    );

    setSearchResults(data.filter(Boolean));
    setLoading(false);
  };


    const [filters, setFilters] = useState({
      category: "",
      tempRange: "",
      condition: "",
    });
    const handleFilterChange = (type, value) => {
      setFilters(prev => ({ ...prev, [type]: value }));
    };
    const getFilteredWeather = () => {

      let list = searchTerm ? searchResults : weatherDataList;

      //temperature range filter
      if (filters.tempRange) {
        list = list.filter(city => {
          const temp = city.main?.temp;
          switch (filters.tempRange) {
            case "10-20": return temp >= 10 && temp <= 20;
            case "-10-20": return temp >= -20 && temp <= -10;
            case ">20": return temp > 20;
            case "<-20": return temp < -20;
            default: return true;
          }
        });
      }

      // condition filter
      if (filters.condition) {
        list = list.filter(city => {
          const condition = city.weather?.[0]?.main.toLowerCase();
          switch (filters.condition) {
            case "rainy": return condition === "rain" || condition === "drizzle";
            case "windy": return city.wind?.speed > 5; // you can adjust this threshold
            case "sunny": return condition === "clear";
            case "cloudy": return condition === "clouds";
            default: return true;
          }
        });
      }

      // sorting
      if (filters.category) {
        list = [...list].sort((a, b) => {
          switch (filters.category) {
            case "coldest": return a.main.temp - b.main.temp;
            case "hottest": return b.main.temp - a.main.temp;
            case "driest": return a.main.humidity - b.main.humidity;
            case "moderate":
              return Math.abs(a.main.temp - 20) - Math.abs(b.main.temp - 20);
            default: return 0;
          }
        });
      }

      return list;
    };

    const displayedWeather = getFilteredWeather();
  return (
    <>
      <Nav />
      <div className='bg-[var(--primary-bg)] h-fit pt-20 md:pt-40 lg:pt-40 pb-30 lg:p-10'>
        <div>
          <div className='flex justify-center items-center'>
            <h1 className='py-5 lg:py-10 pb-10 lg:pb-30 text-center w-1/2 text-2xl md:text-3xl lg:text-4xl font-bold leading-tight'>See the weather of the whole world With <span className='text-[var(--accent-cyan)]'>Dark Weather!</span></h1>
          </div>
          <div id='search' className='flex flex-col  lg:flex-row justify-center items-center lg:justify-between gap-2'>
            <SearchBar
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <Filter filters={filters} setFilters={setFilters} />

          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-13 gap-y-26 pt-20  min-h-screen">
            {loading ? (
              <LoadingAnimation className="text-white text-lg animate-pulse"></LoadingAnimation>
            ) : displayedWeather.length === 0 ? (
              <p className="text-white text-lg">No cities found.</p>
            ) : (
              displayedWeather.map((weatherData, index) => (
                <WeatherCards
                  key={index}
                  city={weatherData.name}
                  windSpeed={weatherData.wind?.speed || 0}
                  day={new Date().toLocaleDateString('en-US', { weekday: 'long' })}
                  condition={weatherData.weather?.[0]?.main || "Clear"}
                  icon={getWeatherIcon(weatherData.weather?.[0]?.main || "Clear")}
                  dgree={Math.round(weatherData.main?.temp || 0)}
                  delay={index * 100}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
    
  )
}

export default Home