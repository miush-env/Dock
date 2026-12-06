import React from "react";
import { MoreHorizontalIcon, SquarePen, Send, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AttachmentMedia } from "@/components/ui/attachment";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

type recently_downloaded_files = {
  fileName: string;
  fileUrl: string;
  formattedSize: string;
  size: number;
  roomId: string;
  downloadedAt: string;
};

const copyToClipboard = async (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
    }
  }

  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand("copy");
    textArea.remove();
    return successful;
  } catch {
    return false;
  }
};

function RecentlyDownFile({
  recently_downloaded,
}: {
  recently_downloaded: recently_downloaded_files[];
}) {
  const handleShare = async (
    e: React.MouseEvent,
    fileUrl: string,
    fileName: string
  ) => {
    e.stopPropagation();

    const shareData = {
      title: fileName || "Dock",
      text: `Mira este archivo que te comparto en Dock: ${fileName}`,
      url: fileUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err: any) {
        if (err.name === "AbortError") return;
      }
    }

    const copied = await copyToClipboard(fileUrl);
    if (copied) {
      alert("¡Enlace copiado al portapapeles!");
    } else {
      window.open(fileUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section>
      <ScrollArea className="h-[60vh] w-full">
        <Table className="bg-white w-full">
          <TableBody>
            {recently_downloaded.map((f, index) => {
              const dateUTC = new Date(f.downloadedAt);

              const options: Intl.DateTimeFormatOptions = {
                timeZone: "America/Santiago",
                year: "numeric",
                month: "2-digit",
                day: "numeric",
              };

              const dateFormatted = new Intl.DateTimeFormat(
                "es-ES",
                options
              ).format(dateUTC);

              return (
                <TableRow
                  key={`${f.fileName}-${index}`}
                  onClick={() =>
                    window.open(f.fileUrl, "_blank", "noopener,noreferrer")
                  }
                  className="cursor-pointer hover:bg-muted/50 transition-colors w-full"
                >
                  <TableCell>
                    <AttachmentMedia
                      variant="image"
                      className="opacity-100 rounded-md"
                    >
                      <img src={f.fileUrl} alt={f.fileName} />
                    </AttachmentMedia>
                  </TableCell>
                  <TableCell className="flex flex-col">
                    <span className="font-poppins font-medium text-sm text-black">
                      {f.fileName}
                    </span>
                    <span className="font-roboto text-xs text-gray-600">
                      {dateFormatted} | {f.formattedSize}
                    </span>
                  </TableCell>
                  <TableCell
                    className="text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        onClick={(e) => e.stopPropagation()}
                        render={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 cursor-pointer"
                          >
                            <MoreHorizontalIcon />
                            <span className="sr-only">Abrir Menu</span>
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <SquarePen />
                          <span>Editar</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) =>
                            handleShare(e, f.fileUrl, f.fileName)
                          }
                          className="cursor-pointer"
                        >
                          <Send />
                          <span>Compartir</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          className="cursor-pointer"
                        >
                          <Trash />
                          <span>Eliminar</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </ScrollArea>
    </section>
  );
}

export default RecentlyDownFile;
