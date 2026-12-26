import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [pageNum, setPageNum] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${pageNum}&limit=30`,
    );
    setUserData(response.data);
    console.log(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [pageNum],
  );

  let userContent = "Image not Available";

  if (userData.length > 0) {
    userContent = userData.map(function (elem, idx) {
      return (
        <div>
          <a href={elem.url}>
            {" "}
            <div className="h-40 w-44 overflow-hidden rounded-xl">
              <img
                src={elem.download_url}
                className="h-full w-full object-contain"
              ></img>
            </div>
            <h2 className="font-mono font-bold text-lg m-2">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="h-screen w-full bg-black text-white flex flex-col content-center p-3">
      <div className="overflow-scroll scrollbar-none flex flex-wrap gap-2 justify-evenly">
        {userContent}
      </div>
      <div className="flex h-fit w-full justify-center items-center content-center">
        <button
          onClick={() => {
            setPageNum(pageNum + 1);
            console.log(pageNum);
          }}
          className="bg-green-600 h-fit w-fit py-2 px-4 text-2xl font-bold rounded-xl m-2 mr-4 active:scale-95 "
        >
          Next{" "}
        </button>
        <h1 className="font-bold text-2xl">Page No.</h1>
        <h1 className="text-yellow-500 text-3xl font-bold ">{pageNum}</h1>
        <button
          onClick={() => {
            if (pageNum > 1) {
              setPageNum(pageNum - 1);
              console.log(pageNum);
            }
          }}
          className="bg-green-600 h-fit w-fit py-2 px-4 text-2xl font-bold rounded-xl m-2 ml-4 active:scale-95"
        >
          Prev{" "}
        </button>
      </div>
    </div>
  );
};

export default App;
