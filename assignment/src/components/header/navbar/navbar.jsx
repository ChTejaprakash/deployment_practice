import React from "react";
import "./navbar.css"
function NavBar(value){
    const arr=["HOME","SHOP","PROMOTION","PAGES","BLOG","CONTACT"]
    return(
        <div className="navmaindiv">
            <div className="divleft">
               <span className="span1">COLO</span>
               <span className="span2">SHOP</span>
            </div>
            <div className="divright">
                {arr.map(value=>{
                    return (
                        <p>{value}</p>
                    )
                })}
            </div>
        </div>
    )
}

export default NavBar;