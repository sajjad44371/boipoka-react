import React from "react";
import bookImg from "../../assets/hero-book.png";

const Banner = () => {
  return (
    <div className="flex justify-around items-center">
      <div>
        <h2>Books to freshen up your bookshelf</h2>
        <button className="btn btn-success">View the list</button>
      </div>
      <div>
        <img src={bookImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
