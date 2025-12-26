import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div style={{backgroundColor:'grey'}}>
      <div style={{height:'80px',borderBottom:'2px white solid'}} className="container ps-5 pt-3 d-flex align-middle position-sticky  ">
        <div>
          <Link to={"/"}>
            <img style={{height:'50px'}} className="img-fluid"
              src="https://www.bmw.in/content/dam/bmw/common/images/logo-icons/BMW/BMW_White_Logo.svg.asset.1670245093434.svg"
              alt="logo"
            />
          </Link>
        </div>
        <div className="pt-2">
            <ul style={{listStyle:'none'}} className="d-flex gap-5">
                <li ><Link style={{textDecoration:'none',color:"black"}} to={'/About'}>About</Link></li>
                <li><Link style={{textDecoration:'none',color:'black'}} to={'/Models'}>All Models</Link></li>
                
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
