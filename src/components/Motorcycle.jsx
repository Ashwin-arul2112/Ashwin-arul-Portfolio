import Image from "next/image";

function Wheel({ side }) {
  return (
    <span className={"wheel wheel-" + side}>
      <Image
        src={`/ride/bike-${side}.webp`}
        width={256}
        height={256}
        alt=""
        unoptimized
        draggable={false}
      />
      <Image
        className="spin"
        src={`/ride/bike-${side}-blur.webp`}
        width={256}
        height={256}
        alt=""
        unoptimized
        draggable={false}
      />
    </span>
  );
}

export default function Motorcycle() {
  return (
    <>
      <span className="bike-shadow" aria-hidden="true" />
      <span className="bike-pool" aria-hidden="true" />
      <span className="bike-frame" aria-hidden="true">
        <span className="bike-beam" />
        <Wheel side="rear" />
        <Wheel side="front" />
        <span className="bike-body">
          <Image
            src="/ride/classic-350.webp"
            width={768}
            height={547}
            alt=""
            unoptimized
            draggable={false}
          />
        </span>
      </span>
    </>
  );
}
