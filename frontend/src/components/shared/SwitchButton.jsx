const SwitchButton = () => {
  return (
    <div className="admin-switch">
      <label className="switch !w-[2.5rem] !h-[1.3rem] ">
        <input type="checkbox" />

        <div className="slider"></div>
        <div className="slider-card slider-card2 !w-[1rem] !h-[1rem] !bottom-[2px]">
          <div className="slider-card-face slider-card-front"></div>
          <div className="slider-card-face slider-card-back"></div>
        </div>
      </label>
    </div>
  );
};

export default SwitchButton;
