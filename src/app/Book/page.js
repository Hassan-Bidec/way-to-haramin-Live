export const dynamic = "force-dynamic"; // 🔥 THIS LINE FIXES BUILD

import React, { Suspense } from "react";
import BookRide from "../components/BookRideComponents/bookRide";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  return (
    <Suspense fallback={<div></div>}>
      <BookRide />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
    </Suspense>
  );
};

export default Page;
