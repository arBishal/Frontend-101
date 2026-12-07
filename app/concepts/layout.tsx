import Navbar from "@/app/components/Navbar";
import ConceptSidebar from "@/app/components/ConceptSidebar";
import ConceptNav from "@/app/components/ConceptNav";
import ConceptToc from "@/app/components/ConceptToc";

type ConceptsLayoutProps = {
  children: React.ReactNode;
};

export default function ConceptsLayout({ children }: ConceptsLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1">
        <ConceptSidebar />
        <main
          id="main-content"
          tabIndex={-1}
          className="font-reading flex min-w-0 flex-1 flex-col p-6 leading-relaxed lg:p-8"
        >
          {/* One shared, centered reading column: prose and demos align to the
              same width and edges instead of mismatching. */}
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
            <div className="flex-1">{children}</div>
            <ConceptNav />
          </div>
        </main>
        <ConceptToc />
      </div>
    </div>
  );
}
