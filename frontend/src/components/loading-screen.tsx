import Image from "next/image";

export default function LoadingScreen() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Image src="/buy-me-a-ticket-logo.png" width={100} height={100} className="animate-bounce" alt="" />
    </div>
  )
}
