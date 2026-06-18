import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

async function CasesData() {

  const supabase = await createClient();
  const { data: cases, error } = await supabase.from("Cases").select();

  return (
    <>{
      cases?.map((item) => (
        <div className="text-black" key={item.id}>
          {item.first_name}
          {item.status_text}
        </div>
        )
      )
    }
    </>
  )
  // <pre>{JSON.stringify(cases, null, 2)}</pre>;
}

export default function Dashboard() {

    return(
      <>
      <div className="w-full h-dvh">
        <div className="flex flex-row h-full w-full">
          <div className="w-1/5 h-full">
            <div className="flex flex-col w-full h-full">

            </div>
          </div>
          <div className="w-4/5 h-full">
            <div className="w-full h-full">
              <Suspense fallback={<div className="text-black">Loading cases...</div>}>
                <CasesData />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
      </>
    )
}