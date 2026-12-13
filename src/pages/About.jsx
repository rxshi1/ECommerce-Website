import React from "react";
import Title from "../components/Title";
import NewsletterBox from "../components/NewsletterBox";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt="About us"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Welcome to our store. We curate everyday essentials and seasonal styles with a focus on clean design, reliable fit, and a smooth shopping experience from discovery to checkout.
          </p>
          <p>
            Every piece in our collection is organized by category and style so you can filter quickly, compare options, and find what fits your wardrobe effortlessly.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Our mission is to make online shopping straightforward, transparent, and enjoyable—pairing quality items with clear sizing, fast browsing, and hassle-free returns.
          </p>
        </div>
      </div>

      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">
            We carefully check fabric feel, stitching details, and sizing consistency across every item we showcase.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Instant search, multi-filter collections, size-aware cart updates, and a clear checkout flow in one place.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            Friendly support and clear order tracking so you always know the status of your items.
          </p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;