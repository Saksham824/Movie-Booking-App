import React from "react";

const BlurCircle = ({
  top = "auto",
  left = "auto",
  right = "auto",
  bottom = "auto",
}) => {
  return (
    <div className="absolute z-50 h-58 aspect-square rounded-full bg-[rgba(246,59,84,0.3)] blur-3xl" style={{top:top,left:left,right:right,bottom:bottom}}></div>
  );
};

export default BlurCircle;
