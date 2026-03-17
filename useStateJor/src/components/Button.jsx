import React from "react";

export const Button = ({label, onClick, color}) => {
return (
    <button type="button" className={`btn btn-${color} m-2`} onClick={onClick}>{label}</button>
)
}

export default Button;
