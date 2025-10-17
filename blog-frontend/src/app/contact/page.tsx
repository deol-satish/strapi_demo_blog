export default function ContactPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-gray-50 text-gray-800">
      <h1 className="text-4xl font-bold mb-4">Contact</h1>
      <p className="max-w-xl text-lg leading-relaxed">
        You can reach me anytime at{" "}
        <a
          href="mailto:johndoe@example.com"
          className="text-blue-600 hover:underline font-medium"
        >
          johndoe@example.com
        </a>
        .
      </p>
      <p className="max-w-xl mt-3 text-lg">
        I’d love to hear from you about collaborations, feedback, or just to
        say hello!
      </p>
    </main>
  );
}
