import HeaderOfSitting from "@/components/setting/header of sitting/HeaderOfSitting";
import SideBar from "@/components/setting/side bar/SideBar";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
<>
<HeaderOfSitting/>
<section className="w-full bg-gray-50/60">
  <div className="container mx-auto px-4 py-8 sm:py-10">
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8">
      <div className="w-full lg:sticky lg:top-24">
        <SideBar/>
      </div>
      <main className="min-w-0 w-full">
        {children}
      </main>
    </div>
  </div>
</section>
</>
  );
}
