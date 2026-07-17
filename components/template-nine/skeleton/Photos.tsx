import React from 'react'

const PhotoSkeleton = () => {
    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="relative overflow-hidden bg-gray-200 animate-pulse"
                        style={{ height: "430px" }}
                    />
                ))}
            </div>
        </div>
    )
}

export default PhotoSkeleton
