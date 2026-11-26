import { Button } from "@components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowRight, DoorOpen, Send, CloudDownload } from "lucide-react";
import { useNavigate } from "react-router";
import { useUser } from "@clerk/react";

function Index() {
  const { isSignedIn } = useUser();
  const navigate = useNavigate();

  const checkCount = () => {
    if (!isSignedIn) {
      navigate("/login");
      return;
    }

    navigate("/index");
  }

  return (
    <main className="flex flex-col justify-between h-screen  bg-[url('/bg-index.png')] bg-cover bg-center">
      <section className="flex-1 flex justify-center items-end relative">
        <DoorOpen className="absolute top-10 w-12 h-12 left-45 bg-amber-400 outline-2 outline-amber-500 p-2 rounded-full" />
        <Send className="absolute top-45 w-12 h-12 left-10 bg-amber-400 p-2 rounded-full" />
        <CloudDownload className="absolute top-40 w-12 h-12 right-15 bg-amber-400 outline-2 outline-amber-500 p-2 rounded-full" />
        <Avatar className="w-20 h-20 absolute top-14 left-8">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="w-15 h-15 absolute top-30 left-40">
          <AvatarImage src="https://github.com/miush-env.png" />
          <AvatarFallback>MS</AvatarFallback>
        </Avatar>
        <Avatar className="w-13 h-13 absolute top-20 right-13">
          <AvatarImage src="https://i.pinimg.com/736x/2f/ab/67/2fab6751b7ff2d24a423b32cf0eee4e2.jpg" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="w-14 h-14 absolute -bottom-10 left-8">
          <AvatarImage src="https://i.pinimg.com/736x/51/1b/e1/511be187131f26520b0637de29d53471.jpg" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="w-12 h-12 absolute -bottom-14 left-36">
          <AvatarImage src="https://i.pinimg.com/1200x/c9/70/79/c9707949e969fd0c80bb6d3c6eae2ae7.jpg" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="w-15 h-15 absolute -bottom-15 right-8">
          <AvatarImage src="https://i.pinimg.com/1200x/f8/59/db/f859dbe63ef023c378f6654d65b9243a.jpg" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="relative flex items-center justify-center">
          {/* Aro 3 (exterior) */}
          <div className="absolute -inset-16 rounded-full border border-white/40 pointer-events-none" />

          {/* Aro 2 (medio) */}
          <div className="absolute -inset-10 rounded-full border border-white/70 pointer-events-none" />

          {/* Aro 1 (interior, pegado al botón) */}
          <div className="absolute -inset-4 rounded-full border-2 border-white pointer-events-none" />

          {/* Tu botón en su posición original exacta */}
          <Button className="p-5 z-10 bg-white text-black rounded-full">
            Tu puente entre pantallas
          </Button>
        </div>
      </section>
      <section className="flex-2 flex flex-col justify-evenly items-center">
        <section>
          <h1 className="font-catamaran font-bold text-2xl text-center px-4">
            Tus archivos conectados con todos tus dispositivos
          </h1>
          <p className="font-poppins text-sm text-center text-balance px-4 w-full">
            Olvídate de enviarte cosas por mail o WhatsApp. Crea salas seguras
            con un código de 4 dígitos
          </p>
        </section>
        <div className="flex flex-col px-4 w-full">
          <Button
            className="group p-6 uppercase font-extrabold font-catamaran rounded-full flex items-center gap-2 bg-blue-600"
            onClick={checkCount}
          >
            <span className="pt-1">Empezar Ahora</span>
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 stroke-3" />
          </Button>
          <span className="text-xs w-full text-center text-white font-semibold">
            Iniciá sesión en segundos con Google o Apple
          </span>
        </div>
      </section>
    </main>
  );
}

export default Index;
