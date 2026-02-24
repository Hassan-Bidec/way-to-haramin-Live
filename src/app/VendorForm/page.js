import React from 'react'
import Vendor from '../dashboard/components/Vendor'
export const dynamic = "force-dynamic";
export const revalidate = 0;
const page = () => {
  return (
    <div><Vendor/></div>
  )
}

export default page