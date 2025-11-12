import Link from 'next/link';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            Showcase Your Amazing Projects
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            A platform for developers to share their work, get feedback, and discover incredible projects from around the world.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/projects">
              <Button size="lg">Explore Projects</Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <Card>
            <CardHeader>
              <CardTitle>🚀 Share Your Work</CardTitle>
              <CardDescription>
                Upload your projects with detailed descriptions, images, and live demos.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>💡 Get Discovered</CardTitle>
              <CardDescription>
                Showcase your skills to potential employers, clients, and collaborators.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>📊 Track Analytics</CardTitle>
              <CardDescription>
                Monitor views, likes, and engagement on your projects with detailed analytics.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-primary/10 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Showcase Your Work?</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Join thousands of developers sharing their projects and building their portfolios.
          </p>
          <Link href="/register">
            <Button size="lg" className="px-8">
              Create Your Account
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 Project Showcase. Built with Next.js, TypeScript, and MySQL.</p>
        </div>
      </footer>
    </div>
  );
}
