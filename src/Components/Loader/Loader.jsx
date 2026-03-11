import React from 'react'
import { TailSpin } from 'react-loader-spinner'

export default function Loader() {
  return (
    <div className='min-h-screen flex justify-center items-center'>



      <TailSpin
        visible={true}
        height="80"
        width="80"
        color="blue"
        ariaLabel="tail-spin-loading"
        radius="1"
        wrapperStyle={{}}
        wrapperClass=""

      />
    </div>
  )
}
