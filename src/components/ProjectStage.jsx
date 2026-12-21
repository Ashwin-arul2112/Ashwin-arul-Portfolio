import Image from "next/image";
import TraceDemo from "@/components/demos/TraceDemo";
import CipherDemo from "@/components/demos/CipherDemo";
import ScanDemo from "@/components/demos/ScanDemo";
import Window from "@/components/Window";

const DEMOS = { trace: TraceDemo, cipher: CipherDemo, scan: ScanDemo };

/** A project's picture area: a small working demo, or its screenshot. */
export default function ProjectStage({ project, screenshot }) {
  const Demo = DEMOS[project.tryIt];
  const showDemo = Demo && !screenshot;

  return (
    <Window
      title={showDemo ? "try it here" : "the real app"}
      className={`stage p-2 pt-4 ${showDemo && project.tryIt === "scan" ? "stage-tall" : ""}`}
    >
      {showDemo ? (
        <Demo image={project.image} />
      ) : (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1800}
          height={900}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="h-full w-full object-contain"
        />
      )}
    </Window>
  );
}
