const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 mb-8">
        About WorkLane
      </h1>

      <div className="space-y-8 text-neutral-700">
        <section>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            The problem
          </h2>
          <p className="text-lg leading-relaxed">
            Freelancers spend hours managing client feedback across email, chat, and file sharing services. There's no single source of truth. Revisions get lost. Approvals are unclear. Payments get delayed because clients can't easily confirm what they signed off on.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            The solution
          </h2>
          <p className="text-lg leading-relaxed">
            WorkLane consolidates the entire handoff process into one structured workspace. Freelancers organize deliverables. Clients access them via secure links. Changes are tracked. Approvals are logged. Everything is clear.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            How it works
          </h2>
          <ol className="space-y-3 text-lg leading-relaxed list-decimal list-inside">
            <li>Create a project and add deliverables</li>
            <li>Upload files and organize your work</li>
            <li>Generate a share link for your client</li>
            <li>Client reviews and approves or requests revisions</li>
            <li>All history is preserved for your records</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            Built for real workflows
          </h2>
          <p className="text-lg leading-relaxed">
            WorkLane isn't a generic project manager. It's designed specifically for the freelancer-to-client handoff. Every feature exists to solve a real problem in that interaction.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;