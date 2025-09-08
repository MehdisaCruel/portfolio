import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow p-6 flex flex-col items-center">
        <motion.img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="rounded-full w-32 h-32 mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        />
        <h1 className="text-3xl font-bold">Your Name</h1>
        <p className="text-lg text-gray-600">
          Android (Kotlin) | Unity Game Developer | Full-Stack Web Developer
        </p>
      </header>

      {/* About */}
      <section className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p>
          I am a Computer Engineer with a Bachelor's degree in Software
          Engineering. I specialize in Android app development using Kotlin,
          Unity 3D/2D game development, and full-stack web development with React
          and Django. I am passionate about building efficient, user-friendly,
          and scalable applications.
        </p>
      </section>

      {/* Skills */}
      <section className="bg-gray-100 p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            "Android (Kotlin)",
            "Unity (C#)",
            "React",
            "Django",
            "JavaScript",
            "HTML/CSS",
            "Firebase",
            "SQL",
          ].map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-3 bg-white shadow rounded-xl text-center"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-6 text-center">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Project 1 */}
          <Card className="overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/400x250"
              alt="Movie App"
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-4">
              <h3 className="text-xl font-bold mb-2">Android Movie App</h3>
              <p className="text-sm text-gray-600 mb-3">
                Built with Kotlin and Jetpack Compose, integrated TMDB API to
                display upcoming movies, favorites, and search.
              </p>
              <Button variant="outline" asChild>
                <a href="#">View on GitHub</a>
              </Button>
            </CardContent>
          </Card>

          {/* Project 2 */}
          <Card className="overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/400x250"
              alt="Escape Room Game"
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-4">
              <h3 className="text-xl font-bold mb-2">3D Escape Room Game</h3>
              <p className="text-sm text-gray-600 mb-3">
                A 3D puzzle-based escape room game built in Unity using C# with
                optimized performance and interactive puzzles.
              </p>
              <Button variant="outline" asChild>
                <a href="#">Watch Demo</a>
              </Button>
            </CardContent>
          </Card>

          {/* Project 3 */}
          <Card className="overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/400x250"
              alt="Web Store"
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-4">
              <h3 className="text-xl font-bold mb-2">Online Store Website</h3>
              <p className="text-sm text-gray-600 mb-3">
                Full-stack e-commerce website built with React (frontend) and
                Django (backend), including authentication and product
                management.
              </p>
              <Button variant="outline" asChild>
                <a href="#">Live Demo</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <footer className="bg-white shadow p-6 mt-6">
        <h2 className="text-xl font-semibold text-center mb-4">Contact Me</h2>
        <div className="flex justify-center space-x-6">
          <a href="mailto:your.email@example.com">
            <Mail className="w-6 h-6" />
          </a>
          <a href="https://github.com/yourusername">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://linkedin.com/in/yourusername">
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
      </footer>
    </div>
  );
}
