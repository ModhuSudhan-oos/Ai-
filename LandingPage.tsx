import Link from "next/link";
import { Button } from "~/components/ui/button";
import { MainNavbar } from "~/components/main-navbar";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNavbar />
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
          The Future of AI, Today.
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-gray-600 dark:text-gray-300">
          Unlock the power of 50+ AI tools designed to boost your creativity and
          productivity. From blog posts to logo designs, we have you covered.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg">
            <Link href="/register">Get Started for Free</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#features">Learn More</Link>
          </Button>
        </div>
      </section>

      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Features for Everyone
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2">Blog Generator</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Create high-quality blog posts in seconds on any topic.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2">Logo Maker</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Generate professional logos for your brand instantly.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2">Video Upscaler</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Enhance your video quality with AI-powered upscaling.
              </p>
            </div>
          </div>
          <p className="text-center mt-8 text-lg text-gray-600 dark:text-gray-300">
            ...and 47+ more tools!
          </p>
        </div>
      </section>
    </div>
  );
}
