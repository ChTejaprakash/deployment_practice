import React from "react";
import "./blogs.css"

function Blogs(){
  
    const arr=["https://preview.colorlib.com/theme/coloshop/images/blog_1.jpg",
              "https://preview.colorlib.com/theme/coloshop/images/blog_2.jpg",
              "https://preview.colorlib.com/theme/coloshop/images/blog_3.jpg"
    ]
    return(
            <>
            <p className="heading">Latest Blogs</p>
        <div className="blogdiv">
            {arr.map(val=>(
            <div>
                {}
                <img src={val} alt="" />
            </div>
            ))}
        </div>
        </>
    )
}

export default Blogs;