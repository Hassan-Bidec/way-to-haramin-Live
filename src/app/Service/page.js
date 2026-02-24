import React from 'react'
import { Packages } from '../dashboard/ServicesComponent/Service'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export const dynamic = "force-dynamic";
export const revalidate = 0;
const page = () => {
  return (
    <>
    <Packages/>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        />
        </>
  )
}

export default page