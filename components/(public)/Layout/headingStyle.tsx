type HeadingStyleProps = {
  title: string
  style?: string
}

const HeadingStyle = ({ title, style = "" }: HeadingStyleProps) => {
  return (
    <>
      <h2
        className={`${style} text-sm md:text-lg font-bold text-center`}
      >
        {title}
      </h2>
    </>
  )
}

export default HeadingStyle