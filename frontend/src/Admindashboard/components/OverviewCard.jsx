/* eslint-disable react/prop-types */
const OverviewCard = ({ title, value, desc, img }) => {
  return (
    <div className="w-[220px]">
      <div className="w-full  h-32 p-4 bg-white rounded-2xl shadow flex flex-col justify-between">
        {/* Header */}
        <div className="text-sm text-[#7b7b7b] font-medium font-['Metropolis']">
          {title}
        </div>

        {/* Main content */}
        <div className="flex items-center justify-between">
          <div className="text-2xl text-black font-semibold font-['Metropolis']">
            {value}
          </div>
          <div className="w-11 h-11 ">
            <img src={img} alt="" />
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-[#7b7b7b] font-normal font-['Metropolis']">
          {desc}
        </div>
      </div>
    </div>
  );
};

export default OverviewCard;
