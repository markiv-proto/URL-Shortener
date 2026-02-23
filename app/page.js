import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",  // Relative path to the font file
  variable: "--font-poppins-extra-bold",  // CSS variable for global use
  subsets: ["latin"],
});

export default function Home() {
  return (
    <main>
      <section className="grid grid-cols-2 h-[50vh] pt-5 bg-purple-200">
        <div className="flex flex-col gap-4 items-center justify-center text-black px-5 ">
          <div className="flex flex-col w-[70%] ">
            <p className={`font-bold text-3xl ${poppins.className}`}>
              The Best URL Shortener In The Market
            </p>
            <p className="">
              We are the most straight-forward URL shortener. Most of the URl Shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener.
            </p>
          </div>

          <div className="flex gap-5 text-white">
            <Link href="/shorten"><button className='bg-purple-500 p-3 rounded-xl shadow-lg py-1 font-bold'>Try Now</button></Link>
            <Link href="/github"><button className='bg-purple-500 p-3 rounded-xl shadow-lg py-1 font-bold'>GitHub</button></Link>
          </div>

        </div>
        <div className="flex justify-center">
          <Image loading="eager" src={"/first.png"} width={300} height={300} alt="man " />
        </div>
      </section>
    </main>
  );
}
