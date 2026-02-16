import imagesData from "@/app/type/image-type"
import DialogModal from "./dialog"

export default async function DialogPage({
   params, 
  }: { params: Promise<{id: string}> 
}) {
  const {id} = await params
  const photo = imagesData.find((img) => img.id === id)

  if (!photo) return null

  return (
    <DialogModal
      image={photo.src}
      title={photo.title}
    />
  )
}