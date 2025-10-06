import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../utility/addToDB";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  const {
    bookName,
    author,
    image,
    review,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = singleBook;

  const MySwal = withReactContent(Swal);

  const handleRead = (id) => {
    MySwal.fire({
      position: "top-end",
      icon: "success",
      title: "Marked as Read",
      showConfirmButton: false,
      timer: 1500,
    });

    addToStoredDB(id);
  };

  return (
    <div className="flex justify-between items-center gap-5">
      <div className="flex-1 bg-[#F3F3F3] w-full py-[70px] rounded-2xl">
        <img
          src={image}
          alt={bookName}
          className="w-[425px] h-[565px] mx-auto rounded-md"
        />
      </div>
      <div className="flex-1">
        <div>
          <h2>{bookName}</h2>
          <h5>By: {author}</h5>
          <div>
            <h4>{category}</h4>
          </div>
          <p>
            <span>Review: </span>
            {review}
          </p>
          <div className="my-5 flex justify-start gap-5">
            {tags.map((tag, index) => (
              <button
                key={index}
                className="bg-cyan-100 px-3 py-1 rounded-2xl text-cyan-400"
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="flex justify-start gap-5">
            <button
              onClick={() => handleRead(bookId)}
              className="btn btn-neutral btn-outline"
            >
              Read
            </button>
            <button className="btn btn-active btn-info">Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
