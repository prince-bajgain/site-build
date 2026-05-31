import React from 'react'
import Link from 'next/link'

const TemplateTwoRoomDetail = ({ slug }: { slug: string }) => {
  return (
    <div className="bg-[#F5F0EA] min-h-screen py-24 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light text-[#463F37] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Room Details
        </h1>
        <p className="text-lg text-[#6F6357] mb-8">
          You are viewing details for the room with slug: <strong>{slug}</strong>
        </p>
        <Link href="/hotelrooms" className="text-sm tracking-[0.15em] uppercase text-[#463F37] border-b border-[#463F37] pb-1 hover:text-[#2a201a]">
          &larr; Back to Rooms
        </Link>
      </div>
    </div>
  )
}

export default TemplateTwoRoomDetail