import React from "react";
import "./topnav.css";
class TopNav extends React.Component{
    value=50
    render(){
        return(
            <div className="topmaindiv">
                <div className="topleft">
                    <p>FREE SHIPPING ON ALL U.S ORDERS OVER ${this.value}</p>
                </div>
                <div className="topright">
                    <p>USD</p>
                    <p className="mid-p">English</p>
                    <p>My Account</p>
                </div>
            </div>
        )
    }

}

export default TopNav;