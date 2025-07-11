import { useEffect, useRef, useCallback, useState } from "react";
import type { HourForecast, WeatherLocation } from "../types/allTypes";
import { FaThermometerHalf, FaWind } from "react-icons/fa";
import { CiCloudDrizzle } from "react-icons/ci";
import { motion, AnimatePresence } from "motion/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

export interface HourlyForecastProps {
  hourlyData: HourForecast[];
  selectedDay: number;
  location: WeatherLocation;
}

const HourlyForecast: React.FC<HourlyForecastProps> = ({
  hourlyData,
  selectedDay,
  location,
}) => {
  const now = new Date();
  const currentHour = now.getHours();
  const carouselApi = useRef<any>(null);

  if (hourlyData.length === 0) {
    return <NoHourlyData />;
  }

  return (
    <div className="p-4 mb-4 grow flex flex-col justify-center">
      <h3 className="text-2xl mb-3 text-dark fw-semibold">Hourly Forecast</h3>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedDay}-${location.name}`}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
            exit: { opacity: 0 },
          }}
        >
          <Carousel
            className="w-full"
            opts={{
              align: "center",
              dragFree: true,
              loop: false,
            }}
            setApi={(api) => {
              carouselApi.current = api;
              if (api) {
                if (selectedDay === 0 && hourlyData.length > 0) {
                  setTimeout(() => {
                    if (carouselApi.current) {
                      console.log(
                        "Initial scroll to current hour:",
                        currentHour
                      );
                      carouselApi.current.scrollTo(currentHour);
                    }
                  }, 1000);
                }
              }
            }}
          >
            <CarouselContent className="-ml-2 md:-ml-4 select-none">
              {hourlyData.map((hourData, index) => {
                const hourTime = new Date(hourData.time);
                const displayHour = hourTime.getHours();
                const isCurrentHour = displayHour === currentHour;

                const hour12 = displayHour % 12 || 12;
                const ampm = displayHour >= 12 ? "PM" : "AM";
                let timeDisplay;
                if (selectedDay === 0) {
                  timeDisplay = isCurrentHour ? "Now" : `${hour12}${ampm}`;
                } else {
                  timeDisplay = `${hour12}${ampm}`;
                }

                const {
                  temp_c: temp,
                  condition: { text: condition, icon: iconUrl },
                  chance_of_rain: chanceOfRain,
                  feelslike_c: feelsLike,
                  wind_kph: windSpeed,
                } = hourData;

                return (
                  <CarouselItem
                    key={`${selectedDay}-${index}`}
                    className="pl-2 md:pl-4 basis-1/3 max-w-36 sm:basis-1/4 md:basis-1/6 lg:basis-1/7"
                  >
                    <motion.div
                      variants={{
                        hidden: { y: 50, opacity: 0 },
                        visible: {
                          y: 0,
                          opacity: 1,
                          transition: {
                            duration: 0.5,
                            ease: "easeOut",
                          },
                        },
                        exit: { y: -50, opacity: 0 },
                      }}
                      className={`text-center p-4 border-4 rounded-xl h-full ${
                        selectedDay !== 0
                          ? "text-black border-gray-200"
                          : isCurrentHour
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200"
                      }`}
                      style={{
                        opacity:
                          selectedDay !== 0
                            ? "1"
                            : hourTime.getHours() < currentHour
                            ? "0.7"
                            : "1",
                      }}
                    >
                      <div
                        className={`font-semibold text-sm ${
                          isCurrentHour && selectedDay === 0
                            ? "text-blue-600"
                            : "text-gray-600"
                        }`}
                      >
                        {timeDisplay}
                      </div>
                      <img
                        src={`https:${iconUrl}`}
                        alt={condition}
                        className="my-2 mx-auto size-12 md:size-16"
                      />
                      <div
                        className={`font-bold text-xl md:text-2xl mb-1 ${
                          isCurrentHour && selectedDay === 0
                            ? "text-blue-600"
                            : "text-gray-800"
                        }`}
                      >
                        {Math.round(temp)}°
                      </div>
                      <div
                        className={`text-xs md:text-sm text-gray-600 min-h-8 md:min-h-10 ${
                          isCurrentHour && selectedDay === 0
                            ? "text-blue-600"
                            : "text-gray-600"
                        }`}
                        title={condition}
                      >
                        {condition}
                      </div>
                      <div
                        className={`flex justify-between items-center flex-col sm:flex-row gap-1 md:gap-2 text-xs md:text-sm text-gray-600 mt-1 pt-2 border-t ${
                          selectedDay !== 0
                            ? "text-black border-gray-200"
                            : isCurrentHour
                            ? "text-blue-600 border-blue-200"
                            : "text-gray-600 border-gray-200"
                        }`}
                      >
                        <div
                          title="Feels Like"
                          className="flex items-center justify-start"
                        >
                          <FaThermometerHalf className="w-3 md:w-4" />{" "}
                          <span className="ml-1">{Math.round(feelsLike)}°</span>
                        </div>
                        <div
                          title="Chance of Rain"
                          className="flex items-center justify-end"
                        >
                          <CiCloudDrizzle className="text-lg md:text-xl" />{" "}
                          <span className="ml-1">{chanceOfRain}%</span>
                        </div>
                      </div>
                      <div
                        className={`flex justify-center items-center text-xs md:text-sm text-gray-600 mt-1 ${
                          selectedDay !== 0
                            ? "text-black"
                            : isCurrentHour
                            ? "text-blue-600"
                            : "text-gray-600"
                        }`}
                        title="Wind Speed"
                      >
                        <FaWind className="w-3 md:w-4" />{" "}
                        <span className="ml-1">
                          {Math.round(windSpeed)} km/h
                        </span>
                      </div>
                    </motion.div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default HourlyForecast;

function NoHourlyData() {
  return (
    <div className="py-4 mb-4">
      <h3 className="text-2xl mb-3 text-dark fw-semibold">
        Today's Hourly Forecast (Full Day)
      </h3>
      <div className="text-center w-100 p-3">
        <p className="text-secondary mb-0">
          No hourly data available for today.
        </p>
      </div>
    </div>
  );
}
