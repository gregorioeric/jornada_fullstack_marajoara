import React from "react";

const Button = ({ children, ...rest }) => {
  return (
    <div className="btn">
      <button {...rest} className="primary">
        {children}
      </button>
    </div>
  );
};

export default Button;
