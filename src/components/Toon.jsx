import React from "react";

const poses = [
  "coding",
  "suit",
  "cube",
  "wave",
  "document",
  "house",
  "shop",
  "hardware",
];
export default function Toon({ pose }) {
  const index = poses.indexOf(pose);
  return (
    <div className={"toon " + pose} aria-hidden="true">
      <img
        src={index >= 4 ? "./scenes.png" : "./avatars.png"}
        style={{
          left: index % 2 ? "-100%" : 0,
          top: index % 4 >= 2 ? "-100%" : 0,
        }}
        alt=""
      />
    </div>
  );
}
