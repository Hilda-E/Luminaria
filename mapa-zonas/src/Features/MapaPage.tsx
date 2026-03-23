import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import VistaMapa from "../Components/VistaMapa";

export default function MapPage() {

  const [modo, setModo] =
    useState<"ver" | "crearzona" | "crearUbicacion">("ver");

  const [sidebarOpen, setSidebarOpen] = useState(false); 

  return (
    <div className="flex h-screen">

      <Sidebar
        setModo={setModo}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <div className="flex-1">
        <VistaMapa modo={modo} setModo={setModo} />
      </div>

    </div>
  );
}