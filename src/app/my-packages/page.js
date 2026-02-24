
import MyPackages from '../dashboard/components/MyPackages'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const page = () => {
  return (
    <>
    <MyPackages/>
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