import React, { Children } from "react";

export default function layout({ Children }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] h-full gap-12">
      <div>Navigation</div>
      <div className="py-1">{Children}</div>
    </div>
  );
}
