
export default function ConditionButton({
  displayedData,
  setDisplayedData,
}: {
  displayedData: number;
  setDisplayedData: (data: number) => void;
}) {
  return (
    <div className="container">
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center bg-white/80 dark:bg-dark-2 shadow-lg rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <Button displayedData={displayedData} setDisplayedData={setDisplayedData} label="Temperature" index={0} />

          <Button displayedData={displayedData} setDisplayedData={setDisplayedData} label="Humidity" index={1} />

          <Button displayedData={displayedData} setDisplayedData={setDisplayedData} label="Wind" index={2} />

        </div>
      </div>
    </div>
  );
}

export function HowManyDaysDisplayed({howManyDays, setHowManyDays}: {howManyDays: number, setHowManyDays: (data: number) => void}){
  return (
    <div>
      <Button displayedData={howManyDays} setDisplayedData={()=>setHowManyDays(1)} label="1 day" index={1} />
      <Button displayedData={howManyDays} setDisplayedData={()=>setHowManyDays(3)} label="3 days" index={3} />
    </div>
  )
} 

const Button = ({displayedData, setDisplayedData, label, index, className}: {displayedData: number, setDisplayedData: (data: number) => void, label: string, index: number, className?: string}) => {
  return (
    <button
      className={`px-6 py-3 w-50 text-base font-semibold transition-colors duration-200 focus:outline-none ${
        displayedData === index
          ? "bg-emerald-500 text-white shadow"
          : "text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30"
      }`}
        onClick={() => setDisplayedData(index)}
    >
      {label}
    </button>
  );
};


