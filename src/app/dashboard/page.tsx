import DashboardLayout from "@/components/layout/DashboardLayout";
import { supabase } from "@/lib/supabase";
import AddTaskButton from "@/components/layout/addtaskbutton";


export default async function DashboardPage() {


  // Current CEO
  const {
    data: {
      user
    }
  } = await supabase.auth.getUser();



  // Employees
  const {
    count: employeeCount
  } = await supabase
    .from("users")
    .select("*", { count: "exact", head: true });



  // Companies
  const {
    count: companyCount
  } = await supabase
    .from("companies")
    .select("*", { count: "exact", head: true });



  // Open Tasks

  const {
    count: openTasks
  } = await supabase
    .from("tasks")
    .select("*", { count:"exact", head:true })
    .neq("status","Completed");



  // Completed Tasks

  const {
    count: completedTasks
  } = await supabase
    .from("tasks")
    .select("*", { count:"exact", head:true })
    .eq("status","Completed");



  // Recent Activity

  const {
    data: recentTasks
  } = await supabase
    .from("tasks")
    .select(`
      id,
      title,
      created_at,
      users:assigned_to(
        name
      )
    `)
    .order("created_at",{ascending:false})
    .limit(5);



return (

<DashboardLayout
title="CEO Dashboard"
subtitle="Welcome back to REDLUMB OS"
>


<div className="mb-8 flex items-center justify-between">

<div>
<h1 className="text-3xl font-bold">
CEO Control Panel
</h1>

<p className="text-neutral-400">
Manage employees, companies and tasks
</p>
</div>


<AddTaskButton />

</div>




<section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">


<DashboardCard
title="Employees"
value={employeeCount ?? 0}
/>


<DashboardCard
title="Companies"
value={companyCount ?? 0}
/>


<DashboardCard
title="Open Tasks"
value={openTasks ?? 0}
/>


<DashboardCard
title="Completed Tasks"
value={completedTasks ?? 0}
/>


</section>





<section className="mt-8 rounded-xl border border-neutral-800 bg-[#111111] p-6">


<h2 className="mb-6 text-xl font-semibold">
Recent Activity
</h2>



<div className="space-y-4">


{
recentTasks?.map((task)=>(
<ActivityItem

key={task.id}

employee={
task.users?.name ?? "Unassigned"
}

task={
task.title
}

/>

))
}



</div>


</section>



</DashboardLayout>

);

}




type DashboardCardProps={
title:string;
value:number;
}



function DashboardCard({
title,
value
}:DashboardCardProps){

return(

<div className="rounded-xl border border-neutral-800 bg-[#111111] p-6">

<p className="text-sm text-neutral-400">
{title}
</p>


<h2 className="mt-4 text-4xl font-bold text-[#FF4336]">
{value}
</h2>


</div>

)

}






type ActivityItemProps={
employee:string;
task:string;
}



function ActivityItem({
employee,
task
}:ActivityItemProps){

return(

<div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900 p-4">


<div>

<h3 className="font-medium">
{employee}
</h3>


<p className="text-sm text-neutral-400">
{task}
</p>


</div>


<span className="text-sm text-[#FF4336]">
Recent
</span>



</div>

)

}