"use client"
import React, { useState } from "react";
import Link from "next/link";

const Shortener = () => {
    const [url, setUrl] = useState("")
    const [shorturl, setShorturl] = useState("")
    const [generate, setGenerate] = useState("")
    const handleChange = (e) => {
        setUrl(e.target.value)
    }
    const Changehandle = (e) => {
        setShorturl(e.target.value)
    }
    const generated = async () => {
//     const myHeaders = new Headers();
// myHeaders.append("Content-Type", "application/json");

// const raw = JSON.stringify({
//   "url": url,
//   "shorturl": shorturl
// });

// const requestOptions = {
//   method: "POST",
//   headers: myHeaders,
//   body: raw,
//   redirect: "follow"
// };

// fetch("/api/generate", requestOptions)
//   .then((response) => response.text())
//   .then((result) => {
//     setGenerate(`${process.env.NODE_PUBLIC_HOST}/${shorturl}`)
//     setUrl("")
//     setShorturl("")
//     alert("Short URL generated successfully!");
    
//   })
//   .catch((error) => console.error(error));


const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "url": url,
  "shorturl": shorturl
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("/api/generate", requestOptions)
  .then((response) => response.text())
  .then((result) => {
     setGenerate(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                setUrl("")   
                setShorturl("")
                console.log(result)
                alert("Short URL generated successfully!")
  })
  .catch((error) => console.error(error));


  // try {
  //   const response = await fetch("/api/generate", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       url,
  //       shorturl: shortUrl,
  //     }),
  //   });

  //   const result = await response.json();

  //   if (!result.success) {
  //     alert(result.message || "Something went wrong!");
  //     return;
  //   }

  //   setGenerate(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`);
  //   setUrl("");
  //   setShortUrl("");
  //   alert("Short URL generated successfully!");
  // } catch (error) {
  //   console.error(error);
  //   alert("Failed to generate short URL!");
  // }
    }

  return (
    <div className="mx-auto max-w-lg bg-purple-300 flex flex-col  p-6 mt-10 rounded-md gap-3">
      <h1 className="text-2xl font-bold">Generate your short URLs</h1>
      <div className=" flex flex-col justify-center items-center gap-2 w-full">
        <input onChange={handleChange} value={url} type="text" placeholder="Enter your URL" className="px-3 py-1 bg-white rounded-lg focus:outline-purple-600 w-full" />
        <input onChange={Changehandle} value={shorturl} type="text" placeholder="Enter your preferred short URL text" className="px-3 py-1 bg-white rounded-lg focus:outline-purple-600 w-full" />
          <button onClick={generated} className="bg-purple-500 w-full font-bold text-white cursor-pointer px-3 py-1 rounded-md">
            Generate
          </button>
      </div>
      {generate && <>
      <span className="font-bold text-lg">Your Link</span>
      <code><Link href={generate} target="_blank" className="text-gray-700 underline break-all">{generate}</Link></code>
      </>}
    </div>
  );
};

export default Shortener;
