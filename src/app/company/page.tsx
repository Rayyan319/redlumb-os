export default function CompanyPage() {
  const companies = [
    {
      name: "Baynoon Realty",
      tasks: 18,
      employees: 4,
      progress: 72,
    },
    {
      name: "Alif Holdings",
      tasks: 9,
      employees: 3,
      progress: 41,
    },
    {
      name: "REDLUMB Internal",
      tasks: 26,
      employees: 10,
      progress: 64,
    },
  ];

  return (
    <main className="min-h-screen bg-[#090909] text-white p-8">

      <h1 className="text-4xl font-bold mb-2">
        Company Workspace
      </h1>

      <p className="text-neutral-400 mb-8">
        Select a company to manage projects and tasks.
      </p>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {companies.map((company) => (
          <div
            key={company.name}
            className="rounded-xl border border-neutral-800 bg-[#111111] p-6 hover:border-[#FF4336] transition cursor-pointer"
          >
            <h2 className="text-2xl font-semibold">
              {company.name}
            </h2>

            <div className="mt-6 space-y-2 text-neutral-400">

              <p>Tasks: {company.tasks}</p>

              <p>Employees: {company.employees}</p>

              <p>Progress: {company.progress}%</p>

            </div>

            <div className="mt-6 h-2 rounded-full bg-neutral-800">
              <div
                className="h-full rounded-full bg-[#FF4336]"
                style={{ width: `${company.progress}%` }}
              />
            </div>

            <button
              className="mt-8 w-full rounded-lg bg-[#FF4336] py-3 font-semibold hover:bg-[#E6392D] transition"
            >
              Open Workspace
            </button>

          </div>
        ))}

      </div>

    </main>
  );
}