import React from "react";
import "./footer.css";

function Footer(){
const arr=["Blog","FAQs","Contact us"]
return (
    <>
    <div class="footmaindiv">
    <div className="footdiv">
        {arr.map(val=>{
            return(
                <div className="footdata"><p>{val}</p></div>
            )
        })}
    </div>
    <div className="text"><p>©2018 All Rights Reserverd. This template is made with  by Colorlib</p></div>
    </div>
</>
)
}

export default Footer;