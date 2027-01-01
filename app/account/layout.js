import SideNavigation from "@/app/_components/SideNavigation";

export default function layout({ Children }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] h-full gap-12">
      <SideNavigation />
      <div className="py-1">{Children}</div>
    </div>
  );
}
