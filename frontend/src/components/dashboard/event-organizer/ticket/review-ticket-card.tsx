import { UploadTicketBannerResponse } from "@/dto/ticket-dto";
import { API } from "@/lib/api";
import { CreateTicketRequestInfer } from "@/zod/schema/ticket-schema";
import { Calendar, ImagePlus, MapPin, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export interface ReviewTicketCardProps {
  ticket: CreateTicketRequestInfer
  categoryName: string
  onChangeImage: (url: string) => void
}

export default function ReviewTicketCard({ ticket, categoryName, onChangeImage }: ReviewTicketCardProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {

      try {
        const formData = new FormData()
        formData.append("ticket_banner", file)

        const res = await API.post("/upload/ticket", formData)
        const data = res.data as UploadTicketBannerResponse
        onChangeImage(data.data.filepath)


        const previewUrl = URL.createObjectURL(file);
        setImagePreview(previewUrl);
      } catch (error) {
        console.log(error)
      }
    }
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
    >
      <div
        className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-neutral-200 p-5 text-white"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        {imagePreview ? (
          /* Saat gambar sudah ada: tetap bisa diklik untuk ganti gambar */
          <button
            type="button"
            onClick={handleClickUpload}
            className="group/poster absolute inset-0 z-0 cursor-pointer"
            aria-label="Ganti gambar poster"
          >
            <Image
              src={imagePreview}
              alt="Poster"
              fill
              unoptimized
              className="object-cover transition-transform duration-300"
            />

            {/* Overlay gelap supaya teks tetap terbaca */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40"
              aria-hidden="true"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 opacity-0 transition-opacity duration-200 group-hover/poster:opacity-100">
              <RefreshCw className="size-8" aria-hidden="true" />
              <span className="text-sm font-medium">Ganti gambar</span>
            </div>
          </button>
        ) : (
          /* Saat gambar masih kosong */
          <button
            type="button"
            onClick={handleClickUpload}
            className="absolute inset-0 z-0 flex cursor-pointer flex-col items-center justify-center gap-2 bg-neutral-800/80 text-white/80 transition-colors hover:bg-neutral-800 hover:text-white"
          >
            <ImagePlus className="size-10" aria-hidden="true" />
            <span className="text-sm font-medium">Tambah gambar</span>
          </button>
        )}

        {/* Konten atas */}
        <div className="pointer-events-none relative z-10 flex items-start justify-between gap-2">
          <span className="rounded-md bg-black/40 px-2 py-1 text-[11px] font-semibold backdrop-blur-sm">
            {categoryName}
          </span>
        </div>

        {/* Konten bawah */}
        <div className="pointer-events-none relative z-10">
          <h3 className="font-display line-clamp-3 break-words text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {ticket.ticket_detail.title}
          </h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="mt-auto flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {ticket.ticket_detail.location}
          </span>
        </p>

        <p className="mt-auto flex items-center gap-1 text-sm text-muted-foreground">
          <Calendar className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {ticket.ticket_detail.event_date} {ticket.ticket_detail.event_start_time}-{ticket.ticket_detail.event_end_time}
          </span>
        </p>
        <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3">
          <p className="text-sm text-muted-foreground">
            Mulai{" "}
            <span className="font-semibold text-foreground">
              Rp.Tiket murah
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
