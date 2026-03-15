import React from 'react'
import bannerImage from '../assets/banner.png'

const Banner = () => {
    return (
      <div className="w-full bg-white">
        <img
          src={bannerImage}
          alt="University of Lucknow Banner"
          className="w-full h-auto object-contain max-h-23 mx-auto"
        />
      </div>
    );
  };
  
  export default Banner;