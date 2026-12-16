'use client'

import { use } from 'react'
import SoundLessonView from '@/components/learn/SoundLessonView'

export default function SoundLessonPage({ params }: { params: Promise<{ lang: string; lessonId: string }> }) {
  const { lang, lessonId } = use(params)
  return <SoundLessonView lang={lang} lessonId={lessonId} />
}
