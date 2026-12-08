"use client";
import Image from "next/image";
import { useState } from "react";

export function EditorialPhoto({ file, alt, landscape = false, eager = false }: { file: string; alt: string; landscape?: boolean; eager?: boolean }) {
  const [failed,setFailed] = useState(false);
  return <div className="dy-photo">
    {failed ? <span className="dy-photo-fallback">DOREYA · Fotografía local pendiente</span> :
      <Image src={"/doreya-media/"+file+".webp"} alt={alt} width={landscape?2048:1365} height={landscape?1365:2048} unoptimized loading={eager?"eager":"lazy"} onError={()=>setFailed(true)} />}
  </div>;
}
