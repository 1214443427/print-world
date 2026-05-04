import { getAllModels } from "../lib/models"
import ModelsGrid from "../components/ModelsGrid";
import Form from "next/form"

async function page({searchParams}:{searchParams: Promise<{search: string}>}) {
    const search = (await searchParams)?.search
    const searchLower = search?.toLowerCase() || ""
    const data = await getAllModels();
    const filteredData = searchLower ? data.filter((model)=>
        ( 
            model.description.toLowerCase().includes(searchLower)||
            model.name.toLowerCase().includes(searchLower)
        ))
        :
        data
    return (
        <div className="p-5 gap-5">
            <div className="flex justify-between flex-col md:flex-row">
                <h1 className="font-bold text-3xl py-0 md:py-5">3D Models</h1>
                <Form action={"/models"} className="flex items-center">
                    <label htmlFor="search" className="sr-only">Search</label>
                    <input className="rounded-full border border-[#606060] p-1.5 h-10 ps-4 w-full md:w-75 mb-1"
                        type="text"
                        id="search"
                        name="search"
                        placeholder="Search for a model..."
                        autoComplete="off"
                        defaultValue={search}
                        />
                </Form>
            </div>
            
            <ModelsGrid models={filteredData}/>
        </div>
    )
}

export default page