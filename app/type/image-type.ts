
import { StaticImageData } from "next/image";
import image1 from "../image/images/image-1.jpg"
import image2 from "../image/images/image-2.jpg"
import image3 from "../image/images/image-3.jpg"
import image4 from "../image/images/image-4.jpg"
import image5 from "../image/images/image-5.jpg"
import image6 from "../image/images/image-6.jpg"

export type ImageData = {
  id: string;
  src: StaticImageData;        
  title: string;
}

const imagesData: ImageData[] = [
  {
    id: "1",
    src: image1,
    title: "Hello",
  },
  {
    id: "2",
    src: image2,
    title: "Cooking the code",
  },
  {
    id: "3",
    src: image3,
    title: "Night coding",
  },
  {
    id: "4",
    src: image4,
    title: "Mental Cry",
  },
  {
    id: "5",
    src: image5,
    title: "Healing Music",
  },
  {
    id: "6",
    src: image6,
    title: "Still need music",
  },
];

export default imagesData;