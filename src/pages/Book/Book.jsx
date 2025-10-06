import React from "react";
import { FaRegStar } from "react-icons/fa";
import { NavLink } from "react-router";

const Book = ({ book }) => {
  return (
    <NavLink to={`/details/${book.bookId}`}>
      <div className="border border-gray-200 rounded-2xl hover:shadow-lg duration-300">
        <div className="p-6">
          <div className="bg-[#F3F3F3] w-full py-5 rounded-2xl">
            <img
              src={book.image}
              alt={book.bookName}
              className="w-[100px] h-[165px] mx-auto rounded-md"
            />
          </div>
          <div className="my-5 flex justify-start gap-5">
            {book.tags.map((tag, index) => (
              <button
                key={index}
                className="bg-cyan-100 px-3 py-1 rounded-2xl text-cyan-400"
              >
                {tag}
              </button>
            ))}
          </div>
          <div>
            <h2>{book.bookName}</h2>
            <h3 className="mb-4">by: {book.author}</h3>
          </div>
          <div className="flex justify-between items-center py-4 border border-dashed border-transparent border-t-gray-200 w-full">
            <div>
              <h4>{book.category}</h4>
            </div>
            <div>
              <p className="flex justify-between items-center gap-2">
                {book.rating} <FaRegStar />
              </p>
            </div>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default Book;
