import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/data/static-courses";
import { CourseDetailView } from "@/components/landing/course-detail-view";

interface CoursePageProps {
  params: {
    slug: string;
  };
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = getCourseBySlug(params.slug);

  if (!course) {
    notFound();
  }

  return <CourseDetailView course={course} />;
}
