import React from "react";

const Home = () => {
  return (
    <div>
      <div >
       <div  className="position-relative ">
         <img  className="img-fluid "
          src="https://bmw.scene7.com/is/image/BMW/Website_Banner_2_v3_desktop:16to9?fmt=webp&wid=2560&hei=1440"
          alt=""
        />
        <div style={{paddingLeft:'200px'}} className="position-absolute bottom-50  z-1"><button className="btn btn-primary p-2 fs-5">Discover now</button></div>
       </div>
        
      </div>
      
    </div>
  );
};

export default Home;
