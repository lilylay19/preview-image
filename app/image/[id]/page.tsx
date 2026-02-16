
import imagesData from "@/app/type/image-type"
import Image from "next/image"

export default async function ImageDetail({
  params,
}: {
  params: Promise<{id: string}>
}) {
  const {id} = await params
  const image = imagesData.find((img) => img.id === id)

  if (!image)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg font-semibold text-red-500">
          Image not found
        </p>
      </div>
    )

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-7xl font-bold mb-6">
        {image.title}
      </h1>

      <div className="overflow-hidden rounded-xl shadow-lg">
        <Image
          src={image.src}
          alt={image.title}
          width={1000}
          height={600}
          className="w-full h-auto object-cover"
          priority
        />
      </div>
    </div>
  )
}