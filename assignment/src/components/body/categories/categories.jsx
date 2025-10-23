import React from "react";
import "./categories.css";

function Categories() {
  const arr = [
    "https://preview.colorlib.com/theme/coloshop/images/banner_1.jpg",
    "https://preview.colorlib.com/theme/coloshop/images/banner_2.jpg",
    "https://preview.colorlib.com/theme/coloshop/images/banner_3.jpg",
  ];
  return (
    <div className="categories">
      {arr.map((val) => {
        return (
          <div>
            <img src={val} alt="" />
          </div>
        );
      })}
    </div>
  );
}

export default Categories;
