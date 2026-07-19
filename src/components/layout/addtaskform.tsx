"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";


type Props = {
  onClose: () => void;
};


export default function AddTaskForm({ onClose }: Props) {

  const [loading, setLoading] = useState(false);

  const [file, setFile] = useState<File | null>(null);


  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Medium",
    due_date: "",
    assigned_to: "",
    company_id: "",
  });



  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ){

    setTask({
      ...task,
      [e.target.name]: e.target.value
    });

  }



async function handleSubmit(
  e: React.FormEvent
){

e.preventDefault();

setLoading(true);



const {
 data:{
  user
 }
}=await supabase.auth.getUser();



if(!user){
 alert("User not authenticated");
 return;
}



let fileUrl = null;



// Upload file if selected

if(file){


const fileName =
`${Date.now()}-${file.name}`;



const {
 error:uploadError
}=await supabase.storage
.from("task-files")
.upload(
 fileName,
 file
);



if(uploadError){

console.log(uploadError);
alert(uploadError.message);
setLoading(false);
return;

}



const {
data
}=supabase.storage
.from("task-files")
.getPublicUrl(fileName);



fileUrl=data.publicUrl;


}




const {
error
}=await supabase
.from("tasks")
.insert({

title:task.title,

description:task.description,

priority:task.priority,

due_date:task.due_date,

assigned_to:task.assigned_to,

company_id:task.company_id,

assigned_by:user.id,

file_url:fileUrl

});




if(error){

console.log(error);
alert(error.message);

}

else{

alert("Task created successfully");
onClose();

}



setLoading(false);


}




return (

<div className="fixed inset-0 flex items-center justify-center bg-black/60">


<div className="w-full max-w-lg rounded-xl border border-neutral-800 bg-[#171717] p-6">


<div className="mb-6 flex justify-between">

<h2 className="text-xl font-semibold">
Create Task
</h2>


<button
onClick={onClose}
className="text-neutral-400"
>
✕
</button>


</div>



<form
onSubmit={handleSubmit}
className="space-y-4"
>



<input

name="title"

placeholder="Task title"

value={task.title}

onChange={handleChange}

className="w-full rounded-lg bg-neutral-900 p-3"

required

/>





<textarea

name="description"

placeholder="Task description"

value={task.description}

onChange={handleChange}

className="w-full rounded-lg bg-neutral-900 p-3"

/>






<select

name="priority"

value={task.priority}

onChange={handleChange}

className="w-full rounded-lg bg-neutral-900 p-3"

>


<option>
Low
</option>

<option>
Medium
</option>

<option>
High
</option>

<option>
Critical
</option>


</select>





<input

type="date"

name="due_date"

value={task.due_date}

onChange={handleChange}

className="w-full rounded-lg bg-neutral-900 p-3"

/>





<input

name="assigned_to"

placeholder="Employee ID"

value={task.assigned_to}

onChange={handleChange}

className="w-full rounded-lg bg-neutral-900 p-3"

/>





<input

name="company_id"

placeholder="Company ID"

value={task.company_id}

onChange={handleChange}

className="w-full rounded-lg bg-neutral-900 p-3"

/>






{/* File Upload */}

<div>

<label className="mb-2 block text-sm text-neutral-400">
Attach File
</label>


<input

type="file"

onChange={(e)=>
setFile(
 e.target.files?.[0] ?? null
)
}

className="w-full rounded-lg bg-neutral-900 p-3"

/>


</div>






<button

disabled={loading}

className="w-full rounded-lg bg-white py-3 font-medium text-black"

>

{
loading
?
"Creating..."
:
"Create Task"
}


</button>



</form>


</div>


</div>


);


}