/* eslint-disable react/prop-types */
const ProfileDetailCard = ({ title, desc, border }) => {
  return (
    <div className="flex gap-8 items-center">
      <div>
        <h4 className="small-title text-[16px]">{title}</h4>
        <p className="text-[14px] mt-3">{desc}</p>
      </div>
      {border && <div className="bg-[#808080] w-[0.5px] h-[36px]"></div>}
    </div>
  );
};

export default ProfileDetailCard;
