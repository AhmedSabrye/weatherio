import React, { type ReactNode } from "react";
import { getLargeWeatherIcon } from "../services/api/weatherApi";
import type { WeatherData } from "../types/allTypes";
import { AnimatePresence, motion } from "motion/react";
import { FaThermometerThreeQuarters, FaWind } from "react-icons/fa";
import { FaDroplet } from "react-icons/fa6";
export interface CurrentWeatherProps {
  weatherData: WeatherData;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weatherData }) => {
  const { location, current } = weatherData;
  const { name: locationName, country } = location;
  const {
    temp_c: temperature,
    feelslike_c: feelsLike,
    condition: { text: description, icon: iconUrl },
    humidity,
    wind_kph: windSpeed,
  } = current;
  return (
    <motion.div className="flex flex-column flex-md-row justify-between align-start mb-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={locationName}
          id="weatherResults"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{
            x: 50,
            opacity: 0,
            transition: {
              duration: 0.4,
            },
          }}
          transition={{ duration: 1.4 }}
          className="mb-4  md:mb-0"
        >
          <h2 className="text-3xl font-semibold mb-3 text-black">
            {locationName}, {country}
          </h2>

          <div className="flex align-start">
            <img src={`https:${iconUrl}`} alt="Weather Icon" className="me-3" />
            <div>
              <div className="font-bold">{Math.round(temperature)}°C</div>
              <div className="text-gray-500 text-capitalize">{description}</div>
            </div>
          </div>

          <div className="flex flex-wrap mt-5  gap-6">
            <CurrentWeatherCondition feelsLike={feelsLike} text="Feels Like" unit="°C">
              <FaThermometerThreeQuarters className="text-emerald-500 text-lg md:text-2xl  mb-1" />
            </CurrentWeatherCondition>

            <CurrentWeatherCondition feelsLike={humidity} text="Humidity" unit="%">
              <FaDroplet className="text-emerald-500 text-lg md:text-2xl  mb-1" />
            </CurrentWeatherCondition>

            <CurrentWeatherCondition feelsLike={windSpeed} text="Wind Speed" unit="km/h">
              <FaWind className="text-emerald-500 text-lg md:text-2xl  mb-1" />
            </CurrentWeatherCondition>
          </div>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.img
          key={locationName}
          id="weatherResults"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: { opacity: 0, x: 100 },
            visible: { opacity: 0.2, x: 0, transition: { duration: 0.4 } },
            exit: { x: -50, opacity: 0, transition: { duration: 0.4 } },
          }}
          transition={{ duration: 1.4 }}
          src={getLargeWeatherIcon(description)}
          alt="Weather Icon"
          className="w-96 hidden md:block absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 "
        />
      </AnimatePresence>
    </motion.div>
  );
};

export default CurrentWeather;

const CurrentWeatherCondition = ({
  feelsLike,
  children,
  unit,
  text,
}: {
  feelsLike: number;
  children: ReactNode;
  text: string;
  unit: string;
}) => {
  return (
    <div className="text-start">
      {children}
      <div className="font-semibold text-lg md:text-2xl ">
        {Math.round(feelsLike)}
        {unit}
      </div>
      <div className="text-gray-600">{text}</div>
    </div>
  );
};
