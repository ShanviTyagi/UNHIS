import Image from "next/image";

export default function PlatformComp({ id }){
    return(
          <div id={id} className="w-full scroll-mt-20">
                <Image
                  src="/assets/platform.jpeg"
                  alt="UNHIS Platform"
                  width={1920}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
    )

}