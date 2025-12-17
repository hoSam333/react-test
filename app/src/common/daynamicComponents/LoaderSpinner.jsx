import React from 'react'
import { FaSpinner } from 'react-icons/fa6'

export default function LoaderSpinner(status) {
  return (
        <div className="flex gap-2 items-center justify-center">
            <FaSpinner className="animate-spin" />
            { !status ? 'Loading...' : ''  }
        </div>
  )
}
