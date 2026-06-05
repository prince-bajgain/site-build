import React from 'react'
import Link from 'next/link'

const TemplateTwoRoomDetail = ({ slug }: { slug: string }) => {
  return (
    <div className="bg-background min-h-screen py-24 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light text-foreground mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Room Details
        </h1>
        <p className="text-lg text-foreground mb-8">
          You are viewing details for the room with slug: <strong>{slug}</strong>
        </p>
        <Link href="/hotelrooms" className="text-sm tracking-[0.15em] uppercase text-foreground border-b border-foreground/80 pb-1 hover:text-foreground">
          &larr; Back to Rooms
        </Link>
      </div>
    </div>
  )
}

export default TemplateTwoRoomDetail