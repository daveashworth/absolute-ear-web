type Props = { screens: { image: string; alt: string }[] }

export default function PhoneMockup({ screens }: Props) {
  return (
    <div className="phone">
      {screens.map(({ image, alt }, index) => (
        <img key={image} src={`/images/${image}.webp`} alt={alt} width={400} height={870}
          loading="lazy" aria-hidden={index !== 0} />
      ))}
    </div>
  )
}
