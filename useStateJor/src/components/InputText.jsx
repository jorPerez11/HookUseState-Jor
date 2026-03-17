import React from "react";

export const InputText = ({type, label, placeholder, value, onChange}) => {
return (
    <div>
        <h3>{label}</h3>
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
    </div>
)
}


export default InputText;


