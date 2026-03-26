import React from 'react'
import { AuthHeaders } from "./auth-headers";

const AuthTitle = () => {
    return (
        <>
            <div className="mb-5  md:mb-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-primary mb-1">{AuthHeaders.title}</h1>
                {/* <p className="text-xs sm:text-sm text-gray-500">{AuthHeaders.subtitle}</p> */}
            </div>
        </>
    )
}

export default AuthTitle
