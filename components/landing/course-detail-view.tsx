"use client";

import { StaticCourse } from "@/lib/data/static-courses";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, BookOpen, CheckCircle, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CourseDetailViewProps {
  course: StaticCourse;
}

export function CourseDetailView({ course }: CourseDetailViewProps) {
  const getColorClasses = (domain: string) => {
    const colors: Record<string, any> = {
      "Développement Web": {
        bg: "bg-blue-50 dark:bg-blue-950/30",
        border: "border-blue-200 dark:border-blue-800",
        text: "text-blue-600 dark:text-blue-400",
        badge: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
        button: "bg-blue-600 hover:bg-blue-700",
      },
      "Design Graphique": {
        bg: "bg-purple-50 dark:bg-purple-950/30",
        border: "border-purple-200 dark:border-purple-800",
        text: "text-purple-600 dark:text-purple-400",
        badge: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
        button: "bg-purple-600 hover:bg-purple-700",
      },
      "Marketing Digital": {
        bg: "bg-green-50 dark:bg-green-950/30",
        border: "border-green-200 dark:border-green-800",
        text: "text-green-600 dark:text-green-400",
        badge: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
        button: "bg-green-600 hover:bg-green-700",
      },
    };
    return colors[domain] || colors["Développement Web"];
  };

  const colors = getColorClasses(course.domain);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className={`relative py-20 overflow-hidden ${colors.bg}`}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-current/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-current/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Course Info */}
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge className={`${colors.badge} text-sm`}>
                  {course.domain}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                  {course.title}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  {course.description}
                </p>
              </div>

              {/* Course Meta */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.chapters.length} chapitres</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>Niveau {course.level}</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/connexion">
                  <Button size="lg" className={`${colors.button} text-white`}>
                    <Play className="h-4 w-4 mr-2" />
                    Commencer le cours
                  </Button>
                </Link>
                <Link href="/cours">
                  <Button variant="outline" size="lg">
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Retour aux cours
                  </Button>
                </Link>
              </div>
            </div>

            {/* Course Thumbnail */}
            <div className="relative">
              <div className={`relative h-96 rounded-2xl overflow-hidden ${colors.border} border-2`}>
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>À propos de ce cours</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {course.fullDescription}
                  </p>
                </CardContent>
              </Card>

              {/* Learning Objectives */}
              <Card>
                <CardHeader>
                  <CardTitle>Ce que vous allez apprendre</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {course.learningObjectives.map((objective, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {objective}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Course Chapters */}
              <Card>
                <CardHeader>
                  <CardTitle>Programme du cours</CardTitle>
                  <CardDescription>
                    {course.chapters.length} chapitres • {course.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {course.chapters.map((chapter, index) => (
                      <div key={chapter.id} className="flex items-start gap-4 p-4 rounded-lg border">
                        <div className="flex-shrink-0 w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div className="flex-grow">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {chapter.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {chapter.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {chapter.duration}
                            </span>
                            <span>{chapter.topics.length} sujets</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Course Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations du cours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Formateur</h4>
                    <p className="text-gray-600 dark:text-gray-400">{course.instructor}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Durée</h4>
                    <p className="text-gray-600 dark:text-gray-400">{course.duration}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Niveau</h4>
                    <Badge variant="secondary">{course.level}</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Chapitres</h4>
                    <p className="text-gray-600 dark:text-gray-400">{course.chapters.length} leçons</p>
                  </div>
                </CardContent>
              </Card>

              {/* Prerequisites */}
              <Card>
                <CardHeader>
                  <CardTitle>Prérequis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {course.prerequisites.map((prerequisite, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {prerequisite}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Tools */}
              <Card>
                <CardHeader>
                  <CardTitle>Outils utilisés</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {course.tools.map((tool, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
