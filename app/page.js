// import Image from "next/image";
// import Link from "next/link";

// export default function Home() {
//   return (
//     <main>
//       <section className="grid grid-rows-2 md:grid-cols-2 md:h-[50vh] max-h-full bg-violet-200 w-full">
//         <div className="flex flex-col justify-center items-center ">
//           <p className="text-3xl font-bold text-center my-4 sm:m-0">
//             The best URL shortener in the Market
//           </p>
//           <p
//            className="
//     text-center
//     mt-4
//     leading-relaxed
//     max-h-[4.5em] overflow-hidden
//     sm:max-h-[6em]
//     md:max-h-[9em]
//     lg:max-h-none
//   "
//           >
//             We are the most straightfoward URL Shortener in the world. Most of
//             the url shorteners will track you or ask you to give your details
//             for login. We understand your needs and hence we have created this
//             URL shortener
//           </p>
//           <div className="flex gap-2 mt-4">
//             <Link href="/shorten">
//               <button className="bg-white text-violet-500 cursor-pointer px-3 py-1 rounded-md">
//                 Try Now
//               </button>
//             </Link>
//             <Link href="/github">
//               <button className="bg-white text-violet-500 cursor-pointer px-3 py-1 rounded-md">
//                 Github
//               </button>
//             </Link>
//           </div>
//         </div>
//         <div className=" relative">
//           <Image
//             className="mix-blend-darken"
//             src="/vector.jpg"
//             alt="url shortener"
//             fill={true}
//           />
//         </div>
//       </section>
//     </main>
//   );
// }

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="bg-violet-200 w-full">
        <div className="grid grid-rows-2 md:grid-cols-2 min-h-[50vh] max-w-7xl mx-auto px-4 md:px-8">
          
          {/* TEXT SECTION */}
          <div className="flex flex-col justify-center items-center md:items-start py-6 md:py-0">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center md:text-left my-4">
              The best URL shortener in the Market
            </p>

            <p
              className="
                text-center md:text-left
                leading-relaxed
                mt-4
                max-h-[4.5em] overflow-hidden
                sm:max-h-[6em]
                md:max-h-[9em]
                lg:max-h-none
              "
            >
              We are the most straightforward URL Shortener in the world. Most of
              the URL shorteners will track you or ask you to give your details
              for login. We understand your needs and hence we have created this
              URL shortener
            </p>

            <div className="flex gap-3 mt-6">
              <Link href="/shorten">
                <button className="bg-white text-violet-500 px-4 py-1.5 rounded-md">
                  Try Now
                </button>
              </Link>
              <Link href="/github">
                <button className="bg-white text-violet-500 px-4 py-1.5 rounded-md">
                  Github
                </button>
              </Link>
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="relative w-full h-56 sm:h-64 md:h-auto">
            <Image
              src="/vector.jpg"
              alt="url shortener"
              fill
              className="object-contain mix-blend-darken"
            />
          </div>

        </div>
      </section>
    </main>
  );
}

