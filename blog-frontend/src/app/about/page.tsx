export default function AboutPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-gray-50 text-gray-800">
      <h1 className="text-4xl font-bold mb-4">About Me</h1>
      <p className="max-w-2xl text-lg leading-relaxed">
        Hi, I'm <span className="font-semibold">John Doe</span> — a passionate
        developer and writer who loves exploring new technologies, sharing
        insights, and building clean, modern web applications.
      </p>
      <p className="max-w-2xl mt-4 text-lg leading-relaxed">
        This blog is where I share announcements, thoughts, and tutorials about
        web development, design, and creative projects.
      </p>
    </main>
  );
}
