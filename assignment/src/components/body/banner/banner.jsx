import React from "react";
import "./banner.css"

function Banner(){
    return(
        <div className="banner">
            <div className="bgimg">
               <img src="https://preview.colorlib.com/theme/coloshop/images/slider_1.jpg" alt="" />
            </div>
            <div className="data">
                <h6>Spring / Summer Collection 2017</h6>
                <h1 className="head">Get up to 30% Off</h1>
                <h1 className="head">New Arrivals</h1>
            </div>
        </div>
    )
}

export default Banner;