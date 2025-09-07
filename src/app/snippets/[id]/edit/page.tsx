import { db } from "@/db";
import { notFound } from "next/navigation";
import SnippetEditForm from "@/components/snippet-edit-form";

interface SnippetEditPage{
    params : Promise<{
        id : string
    }>;
}


export default async function SnippetEditPage(props : SnippetEditPage) {
const {id} = await props.params;

const snippet = await db.snippet.findFirst({where : {id : parseInt(id)}})

if(!snippet){
    return notFound();
}


return <div>
    <SnippetEditForm snippet={snippet} />
</div>
}