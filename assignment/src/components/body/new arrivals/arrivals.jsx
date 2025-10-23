import React from "react";
import "./arrivals.css";
function Arrivals() {
    const objects=[
                     {image:"https://preview.colorlib.com/theme/coloshop/images/product_1.png",
                     text:"Fujifilm X100T 16 MP Digital Camera (Silver)",
                     price:"520.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_2.png",
                     text:"Samsung CF591 Series Curved 27-Inch FHD Monitor",
                     price:"610.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_3.png",
                     text:"Blue Yeti USB Microphone Blackout Edition",
                     price:"120.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_4.png",
                     text:"DYMO LabelWriter 450 Turbo Thermal Label Printer",
                     price:"410.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_5.png",
                     text:"Pryma Headphones, Rose Gold & Grey",
                       price:"180.00"},
                   ]
      const objects2=[
                     {image:"https://preview.colorlib.com/theme/coloshop/images/product_6.png",
                     text:"Fujifilm X100T 16 MP Digital Camera (Silver)",
                     price:"520.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_7.png",
                     text:"Samsung CF591 Series Curved 27-Inch FHD Monitor",
                     price:"610.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_8.png",
                     text:"Blue Yeti USB Microphone Blackout Edition",
                     price:"120.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_9.png",
                     text:"DYMO LabelWriter 450 Turbo Thermal Label Printer",
                     price:"410.00"},
                   {image:"https://preview.colorlib.com/theme/coloshop/images/product_10.png",
                     text:"Pryma Headphones, Rose Gold & Grey",
                       price:"180.00"},
                   ]
  return (
    <>
      <p className="heading">New Arrivals</p>
    <div className="arrivaldiv">
      {objects.map((values,index)=>
        (
            <div key={index} className="productdiv">
                <img src={values.image} alt="" />
                <h6 className="desc">{values.text}</h6>
                <h3 className="desc">${values.price}</h3>
            </div>
        )
      )}
    </div>
    <div className="arrivaldiv">
      {objects2.map((values,index)=>
        (
            <div key={index} className="productdiv">
                <img src={values.image} alt="" />
                <h6 className="desc">{values.text}</h6>
                <h3 className="desc">${values.price}</h3>
            </div>
        )
      )}
    </div>
    </>
  )
}

export default Arrivals;


// import React from "react";
// import "./arrivals.css";

// function Arrivals() {
//   const objects = [
//     {
//       image: "https://preview.colorlib.com/theme/coloshop/images/product_1.png",
//       text: "Fujifilm X100T 16 MP Digital Camera (Silver)",
//       price: 520.0,
//     },
//     {
//       image: "https://preview.colorlib.com/theme/coloshop/images/product_2.png",
//       text: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
//       price: 610.0,
//     },
//     {
//       image: "https://preview.colorlib.com/theme/coloshop/images/product_3.png",
//       text: "Blue Yeti USB Microphone Blackout Edition",
//       price: 120.0,
//     },
//     {
//       image: "https://preview.colorlib.com/theme/coloshop/images/product_4.png",
//       text: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
//       price: 410.0,
//     },
//     {
//       image: "https://preview.colorlib.com/theme/coloshop/images/product_5.png",
//       text: "Pryma Headphones, Rose Gold & Grey",
//       price: 180.0,
//     },
//   ];

//   return (
//     <>
//       <h1>New Arrivals</h1>
//       <div className="arrivals-container">
//         {objects.map((values, index) => (
//           <div key={index} className="arrival-item">
//             <img src={values.image} alt={values.text} />
//             <h4>{values.text}</h4>
//             <h3>${values.price.toFixed(2)}</h3>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// export default Arrivals;
