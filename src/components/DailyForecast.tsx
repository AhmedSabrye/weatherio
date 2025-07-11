import React from "react";
import type { ForecastDay, WeatherLocation } from "../types/allTypes";
import { CiCloudDrizzle } from "react-icons/ci";
import { FaDroplet } from "react-icons/fa6";
import { AnimatePresence, motion } from "motion/react";

export interface DailyForecastProps {
  forecastData: ForecastDay[];
  location: WeatherLocation;
  selectedDay: number;
  onDaySelect: (day: number) => void;
}

const DailyForecast: React.FC<DailyForecastProps> = ({ forecastData, location, selectedDay, onDaySelect }) => {
  const staggerAnimation = (index: number, selectedDay: number) => ({
    hidden: {
      opacity: 0,
      y: 20,
      width: "20%",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    exit: { opacity: 0, y: -20, width: "20%" },
    selected: {
      opacity: 1,
      y: 0,
      width: "100%",
      boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    collapsed: {
      width: "20%",
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    hover: {
      width: index === selectedDay ? "100%" : "25%",
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  });

  const cardAnimation = {
    collapsed: {
      scaleX: 0.5,
      opacity: 0,
      // marginLeft: 0,
      height: "0px",

      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
      // display: "none",
    },
    expanded: {
      scaleX: 1,
      opacity: 1,
      // marginLeft: 12,
      height: "115px",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },

      // display: "flex",
    },
  };
  const placeholderAnimation = {
    expanded: {
      scaleX: 1,
      opacity: 1,
      marginLeft: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    collapsed: {
      scaleX: 0,
      opacity: 0,
      marginLeft: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div>
      <h3 className="text-lg text-black font-semibold">3-Days Forecast</h3>
      <div className="flex  overflow-auto p-3 gap-3">
        {forecastData.map((day, index) => {
          const date = new Date(day.date);
          const dayName = date.toLocaleDateString("en-US", {
            weekday: "short",
          });
          const dayMonth = date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
          });

          const {
            day: {
              maxtemp_c: maxTemp,
              mintemp_c: minTemp,
              condition: { text: condition, icon: iconUrl },
              daily_chance_of_rain: chanceOfRain,
              avghumidity: humidity,
            },
          } = day;

          const isSelected = selectedDay === index;

          return (
            <AnimatePresence key={`${location.name}-${index}`} mode="wait">
              <motion.div
                key={`${location.name}-${index}`}
                initial="hidden"
                animate={isSelected ? "selected" : "collapsed"}
                exit="exit"
                transition={{ delay: index * 0.1 }}
                variants={staggerAnimation(index, selectedDay)}
                whileHover="hover"
                className={` text-center justify-center  items-center bg-white cursor-pointer p-3 border-1 overflow-hidden relative rounded-2xl h-38 `}
                onClick={() => onDaySelect(index)}
              >
                <motion.img
                  initial="collapsed"
                  animate={isSelected ? "expanded" : "collapsed"}
                  variants={{
                    collapsed: {
                      opacity: 0,
                      scale: 0.8,
                      transition: {
                        duration: 0.3,
                        ease: "easeInOut",
                      },
                    },
                    expanded: {
                      opacity: 0.4,
                      scale: 1,
                      transition: {
                        duration: 0.3,
                        ease: "easeInOut",
                      },
                    },
                  }}
                  src={`https:${iconUrl}`}
                  alt={condition}
                  className="mb-2 size-46 absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 opacity-45"
                />

                <motion.div
                  initial="collapsed"
                  animate={isSelected ? "expanded" : "collapsed"}
                  variants={cardAnimation}
                  className="flex flex-col justify-between items-between w-full relative"
                >
                  <div className="w-full flex justify-between items-center ">
                    <span className="font-semibold text-primary">{dayName}</span>
                    <span className="text-gray-800 ">{dayMonth}</span>
                  </div>

                  <div className="">
                    <div className="fw-medium ">
                      <span className="text-black">{Math.round(maxTemp)}°</span> /
                      <span className="text-gray-600 ">{Math.round(minTemp)}°</span>
                    </div>

                    <div className="text-black mb-2">{condition}</div>
                  </div>
                  <div className="flex justify-between w-full text-gray-600 mt-2 pt-2 border-top">
                    <div title="Humidity" className="flex place-items-center gap-0.5">
                      <FaDroplet className="w-5" /> <span>{humidity}%</span>
                    </div>
                    <div title="Chance of Rain" className="flex place-items-center gap-0.5">
                      <CiCloudDrizzle className="text-2xl" /> <span>{chanceOfRain}%</span>
                    </div>
                  </div>
                </motion.div>

                {/* Placeholder  */}
                <motion.div
                  initial="collapsed"
                  animate={isSelected ? "collapsed" : "expanded"}
                  variants={placeholderAnimation}
                  className="overflow-hidden origin-left absolute inset-0 z-10 flex justify-center flex-col  items-center"
                >
                  <h2 className="small text-black mb-2  font-bold uppercase max-w-full overflow-hidden">
                    {dayName} <br /> {dayMonth}
                  </h2>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
