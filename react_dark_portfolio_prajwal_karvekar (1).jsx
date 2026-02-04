import React from "react";

function GitHubProjects() {
  const [repos, setRepos] = React.useState([]);
  const [filter, setFilter] = React.useState("all");

  React.useEffect(() => {
    fetch("https://api.github.com/users/Prajwalkarvekar/repos")
      .then((res) => res.json())
      .then((data) => setRepos(data));
  }, []);

  return (
    <div>
      <div className="flex gap-4 mb-8">
        <button onClick={() => setFilter("all")} className="px-4 py-2 rounded-lg border border-green-500 text-sm hover:bg-green-500 hover:text-black">All</button>
        <button onClick={() => setFilter("react")} className="px-4 py-2 rounded-lg border border-green-500 text-sm hover:bg-green-500 hover:text-black">React</button>
        <button onClick={() => setFilter("html")} className="px-4 py-2 rounded-lg border border-green-500 text-sm hover:bg-green-500 hover:text-black">HTML/CSS</button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
    <div className="grid md:grid-cols-3 gap-8">
      {repos
        .filter((repo) => {
          if (filter === "all") return true;
          if (filter === "react") return repo.topics?.includes("react") || repo.name.toLowerCase().includes("react");
          if (filter === "html") return repo.name.toLowerCase().includes("html") || repo.name.toLowerCase().includes("css");
          return true;
        })
        .map((repo) => (
        <div
          key={repo.id}
          className="p-6 rounded-2xl bg-[#020617] border border-green-500/30 hover:border-green-500"
        >
          <h3 className="text-xl text-white font-semibold">{repo.name}</h3>
          <p className="mt-3 text-gray-400 text-sm">
            {repo.description || "No description provided"}
          </p>
          <a
            href={repo.html_url}
            target="_blank"
            className="inline-block mt-4 text-green-400 hover:underline"
          >
            View on GitHub →
          </a>
        </div>
      ))}
          </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#020617] text-gray-200 font-sans">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white">Prajwal Karvekar</h1>
        <p className="mt-4 text-xl text-green-400">React / Frontend Developer</p>
        <p className="mt-3 max-w-xl text-gray-400">
          I build clean, responsive, and user-friendly web applications using modern technologies.
        </p>
        <div className="mt-6 flex gap-4">
          <a
            href="https://www.linkedin.com/in/prajwal-karvekar-844b98235"
            target="_blank"
            className="px-5 py-2 rounded-xl bg-green-500 text-black font-medium hover:bg-green-400"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Prajwalkarvekar"
            target="_blank"
            className="px-5 py-2 rounded-xl border border-green-500 hover:bg-green-500 hover:text-black"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-white mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed">
          I am a Frontend / React Developer with hands-on experience in building responsive dashboards
          and business websites. I enjoy working on clean UI, REST API integration, and modern tools
          like Cursor and Antigravity to improve productivity.
        </p>
      </section>

      {/* SKILLS */}
      <section className="py-20 px-6 bg-[#020617] max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-white mb-8">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["HTML", "CSS", "JavaScript", "React", "REST APIs", "MongoDB", "GitHub", "Cursor"].map(
            (skill) => (
              <div
                key={skill}
                className="p-4 rounded-xl border border-green-500/30 text-center hover:bg-green-500/10"
              >
                {skill}
              </div>
            )
          )}
        </div>
      </section>

      {{/* PROJECTS */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-white mb-10">Projects</h2>

        <GitHubProjects />
      </section>

      {/* CONTACT */}
      <section className="py-16 text-center border-t border-green-500/20">
        <p className="text-gray-400">📧 prajwalkarvekar1999@gmail.com</p>
        <p className="mt-2 text-sm text-gray-500">© 2026 Prajwal Karvekar</p>
      </section>
    </div>
  );
}
