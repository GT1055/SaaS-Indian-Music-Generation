import React from "react";

const Checkbox = ({ id, name, label, labelClass,label2,labelbold,labelbold2 ,disabled = false, checked, onChange }) => {
  return (
    <div className="checkbox-wrapper flex ">
      <input
        id={id}
        name={name}
        type="checkbox"
        disabled={disabled}
        checked={checked}
        onChange={onChange}
      />
      <label className="cbx  font-medium" htmlFor={id}></label>
      <label className={`lbl font-medium ${labelClass}`} htmlFor={id}>
        {label} <span className="text-[#C1018C] font-semibold">{labelbold}</span> {label2} <span className="text-[#C1018C] font-semibold">{labelbold2}</span> 
      </label>
    </div>
  );
};

export default Checkbox;
