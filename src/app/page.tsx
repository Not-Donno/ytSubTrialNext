"use client"; // required for client-side hooks

import { useEffect, useState } from "react";

export default function YouTubeSubs() {
  const [subs, setSubs] = useState("Loading...");

  useEffect(() => {
    fetch("/api/subs")
      .then((res) => res.json())
      .then((data) => setSubs(data.subscribers))
      .catch(() => setSubs("Error"));
  }, []);

  return (
    <div className="p-4 text-xl font-bold">
      YouTube Subscribers: <span className="text-red-500">{subs}</span>
    </div>
  );
}
