import React from "react";

export default function BackgroundCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[760px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute top-[35%] left-[-220px] h-[780px] w-[780px] rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -bottom-56 right-[-160px] h-[780px] w-[780px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.55)_62%,rgba(0,0,0,0.82)_100%)]" />
    </div>
  );
}
