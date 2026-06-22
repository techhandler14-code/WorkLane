import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Scoped Delivery Links",
      description: "Share deliverables with clients via secure links without requiring login",
    },
    {
      title: "Revision Tracking",
      description: "Manage revision requests with full history and version control",
    },
    {
      title: "File Versioning",
      description: "Keep all versions of your work preserved with timestamps and notes",
    },
    {
      title: "Approval Workflow",
      description: "Streamlined approval process with clear status tracking",
    },
    {
      title: "Activity Log",
      description: "Complete audit trail of all project actions and changes",
    },
    {
      title: "Client Portal",
      description: "Restricted client views that show only what you've shared",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 mb-6">
          Deliver work.<br />Get paid faster.
        </h1>
        <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          A structured workspace for freelancers to manage projects, share deliverables, and get client approvals — without the back-and-forth.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => navigate("/register")}
            className="px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
          >
            Get started free
          </button>
          <button
            onClick={() => navigate("/about")}
            className="px-6 py-3 text-base font-medium text-neutral-700 border border-neutral-300 rounded-md hover:bg-neutral-50 transition"
          >
            Learn more
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-semibold text-neutral-900 text-center mb-16">
            Everything you need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="p-6 border border-neutral-200 rounded-lg hover:border-neutral-300 transition">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <h2 className="text-3xl font-semibold text-neutral-900 mb-4">
          Ready to streamline your workflow?
        </h2>
        <p className="text-neutral-600 mb-8">
          Start managing your projects like a pro. Free forever.
        </p>
        <button
          onClick={() => navigate("/register")}
          className="px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
        >
          Get started now
        </button>
      </section>

    </div>
  );
};

export default HomePage;