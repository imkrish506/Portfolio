import Image from "next/image";
import type { Photo } from "@/data/portfolio";
export default function PhotoFrame({photo, className=""}: {photo:Photo;className?:string}) {
  return <figure className={`photo-frame ${className}`}>
    <div className="photo-mat" data-photo-wipe><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 700px) 90vw, 44vw" /><span className="frame-corner top-left"/><span className="frame-corner top-right"/><span className="frame-corner bottom-left"/><span className="frame-corner bottom-right"/></div>
    <figcaption className="mono"><span>{photo.caption}</span><span>✳</span></figcaption>
  </figure>;
}
