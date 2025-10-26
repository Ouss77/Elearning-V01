/**
 * Quiz-related database queries
 * 
 * This module handles quiz functionality which is now integrated with the content_items system.
 * Quizzes are content items with contentType="quiz", and attempts are tracked in quiz_attempts table.
 */

import { db } from "./index";
import { contentItems, chapters, courses, quizAttempts } from "@/drizzle/schema";
import { eq, and, desc } from "drizzle-orm";

export interface QuizWithAttempts {
  id: number;
  title: string;
  chapterId: number;
  chapterTitle: string;
  courseId: number;
  courseTitle: string;
  contentData: any;
  attempts: QuizAttempt[];
}

export interface QuizAttempt {
  id: number;
  studentId: number;
  quizId: number;
  answers: any;
  score: number;
  passed: boolean;
  attemptedAt: Date;
}

/**
 * Get all quizzes for a course with student attempts
 */
export async function getQuizzesByCourseWithAttempts(
  courseId: number,
  studentId: number
): Promise<{ success: boolean; data?: QuizWithAttempts[]; error?: string }> {
  try {
    const quizzes = await db
      .select({
        id: contentItems.id,
        title: contentItems.title,
        chapterId: contentItems.chapterId,
        chapterTitle: chapters.title,
        courseId: courses.id,
        courseTitle: courses.title,
        contentData: contentItems.contentData,
      })
      .from(contentItems)
      .innerJoin(chapters, eq(contentItems.chapterId, chapters.id))
      .innerJoin(courses, eq(chapters.courseId, courses.id))
      .where(
        and(
          eq(courses.id, courseId),
          eq(contentItems.contentType, "quiz")
        )
      )
      .orderBy(contentItems.orderIndex);

    // Get attempts for each quiz
    const quizzesWithAttempts: QuizWithAttempts[] = [];
    
    for (const quiz of quizzes) {
      const attempts = await db
        .select()
        .from(quizAttempts)
        .where(
          and(
            eq(quizAttempts.quizId, quiz.id),
            eq(quizAttempts.studentId, studentId)
          )
        )
        .orderBy(desc(quizAttempts.attemptedAt));

      quizzesWithAttempts.push({
        ...quiz,
        attempts: attempts.map(attempt => ({
          id: attempt.id,
          studentId: attempt.studentId,
          quizId: attempt.quizId,
          answers: attempt.answers,
          score: attempt.score,
          passed: attempt.passed,
          attemptedAt: attempt.attemptedAt,
        })),
      });
    }

    return { success: true, data: quizzesWithAttempts };
  } catch (error) {
    console.error("Error fetching quizzes with attempts:", error);
    return { success: false, error: "Failed to fetch quizzes" };
  }
}
