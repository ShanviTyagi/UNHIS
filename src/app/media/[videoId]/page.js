import Link from 'next/link'

const videos = [
  {
    title: 'Media news coverage of the implementation at SJMC',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q',
  },
  {
    title: 'The Platform is having a huge impact with the NWRHA Be Well TT App',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC',
  },
  {
    title: 'Modernisation of Health Information System at NWRHA',
    src: 'https://www.youtube.com/embed/mGkbgo8-JoA?si=jbS7YAp5bHmwlnOE',
  },
  {
    title: 'NWRHA launches an EHR platform for the National Cancer Center',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q',
  },
  {
    title: 'Launch of the NWRHA Be Well TT App at the Health Fair',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC',
  },
  {
    title: 'Implementation of Digitized Pharmacy pilot project',
    src: 'https://www.youtube.com/embed/mGkbgo8-JoA?si=jbS7YAp5bHmwlnOE',
  },
  {
    title: 'Interview with Dr. Rajiv Kissoon regarding the platform',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q',
  },
  {
    title: 'SJMC Pharmacy has moved from a completely paper based system',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC',
  },
]

export function generateStaticParams() {
  return videos.map((_, index) => ({
    videoId: index.toString(),
  }))
}

export async function generateMetadata({ params }) {
  const { videoId } = await params
  const video = videos[parseInt(videoId)]
  if (!video) return { title: 'Video Not Found' }
  return {
    title: `${video.title} - UNHIS`,
    description: video.title,
  }
}

export default async function VideoPage({ params }) {
  const { videoId } = await params
  const videoIndex = parseInt(videoId)
  const video = videos[videoIndex]

  if (!video) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">Video Not Found</h1>
          <Link href="/#media" className="text-blue-400 hover:underline">
            Back to Media
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link
          href="/#media"
          className="inline-flex items-center text-white/70 hover:text-white mb-6 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Media
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
          {video.title}
        </h1>

        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
          <iframe
            className="w-full h-full"
            src={video.src}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <div className="flex justify-between mt-6">
          {videoIndex > 0 ? (
            <Link
              href={`/media/${videoIndex - 1}`}
              className="inline-flex items-center text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </Link>
          ) : <div />}
          {videoIndex < videos.length - 1 && (
            <Link
              href={`/media/${videoIndex + 1}`}
              className="inline-flex items-center text-white/70 hover:text-white transition-colors"
            >
              Next
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
