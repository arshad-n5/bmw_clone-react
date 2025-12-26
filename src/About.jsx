import React from "react";

const About = () => {
  return (
    <div className="pt-3 pb-3">
      <div >
        <div className="d-flex justify-content-evenly">
          <div style={{width:'500px',height:'auto'}}>
            <img
              className="img-fluid"
              src="https://upload.wikimedia.org/wikipedia/commons/7/71/4_cilindros_y_museo_BMW%2C_M%C3%BAnich%2C_Alemania_2012-04-28%2C_DD_02.JPG"
              alt=""
            />
          </div>
          <div style={{width:'500px'}}>
            <h1>About Us</h1>
            <h5 style={{textAlign:'justify'}}>
              BMW (Bayerische Motoren Werke AG) is a globally renowned German
              automobile manufacturer known for producing premium cars,
              motorcycles, and innovative mobility solutions. Founded in 1916,
              BMW has built a strong reputation for performance, luxury, and
              engineering excellence. The brand’s philosophy, “The Ultimate
              Driving Machine,” reflects its focus on delivering a dynamic and
              engaging driving experience. BMW’s product lineup includes luxury
              sedans, SUVs, sports cars, and electric vehicles, catering to a
              wide range of customers worldwide. With iconic series such as the
              BMW 3 Series, 5 Series, 7 Series, X Series, and M performance
              models, the company combines cutting-edge technology with elegant
              design and powerful engines. In recent years, BMW has also been a
              leader in sustainable mobility, investing heavily in electric and
              hybrid vehicles under its BMW i brand. With a strong commitment to
              innovation, safety, and sustainability, BMW continues to shape the
              future of the global automotive industry.
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
