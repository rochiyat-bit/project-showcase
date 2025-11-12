import Link from 'next/link';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Project Showcase
          </Link>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Discover Amazing Projects</h1>
          <p className="text-lg text-muted-foreground">
            Browse through thousands of projects created by talented developers worldwide.
          </p>
        </div>

        {/* Placeholder for projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Sample Project 1</CardTitle>
              <CardDescription>
                This is a placeholder for project listings. Projects will be loaded from the database.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">React</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Next.js</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sample Project 2</CardTitle>
              <CardDescription>
                Create an account and start adding your own projects to showcase your work.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">TypeScript</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Node.js</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sample Project 3</CardTitle>
              <CardDescription>
                Get started by logging in or creating a new account to access all features.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">MySQL</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Sequelize</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Ready to showcase your own projects?
          </p>
          <Link href="/register">
            <Button size="lg">Get Started for Free</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
