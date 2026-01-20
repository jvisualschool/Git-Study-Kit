import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import {
  Target,
  Lightbulb,
  Settings,
  FileText,
  Hand,
  Rocket,
  Globe,
  CheckCircle2,
  BookOpen,
  Smile,
  Github,
  Monitor,
  Apple,
  Terminal,
  Palette,
  Save,
  Users,
  ArrowRight,
  ArrowLeft
} from 'lucide-react'

// Components (will be defined below or moved to separate files)
import IntroSection from '@/components/sections/IntroSection'
import ConceptSection from '@/components/sections/ConceptSection'
import SetupSection from '@/components/sections/SetupSection'
import CommandsSection from '@/components/sections/CommandsSection'
import PracticeSection from '@/components/sections/PracticeSection'
import AdvancedSection from '@/components/sections/AdvancedSection'
import ShareSection from '@/components/sections/ShareSection'
import QuizSection from '@/components/sections/QuizSection'

import { ModeToggle } from './components/theme/mode-toggle'

function App() {
  const [activeTab, setActiveTab] = useState('intro')
  const [progress, setProgress] = useState(0)
  const [isSplashOpen, setIsSplashOpen] = useState(false)

  // Mapping tabs to progress (simplified)
  const tabValues = ['intro', 'concept', 'setup', 'basic', 'practice', 'advanced', 'share', 'quiz']
  const tabLabels: Record<string, string> = {
    intro: '시작하기',
    concept: '개념 이해',
    setup: '설치 및 설정',
    basic: '기본 명령어',
    practice: '실전 실습',
    advanced: '심화 기능',
    share: '완성 후 공유',
    quiz: '확인 학습'
  }
  const updateProgress = (tab: string) => {
    const index = tabValues.indexOf(tab)
    const newProgress = ((index + 1) / tabValues.length) * 100
    setProgress(newProgress)
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    updateProgress(value)
  }

  const currentIndex = tabValues.indexOf(activeTab)
  const nextTab = currentIndex < tabValues.length - 1 ? tabValues[currentIndex + 1] : null
  const prevTab = currentIndex > 0 ? tabValues[currentIndex - 1] : null

  const scrollToTop = () => {
    document.querySelector('[data-radix-scroll-area-viewport]')?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNext = () => {
    if (nextTab) {
      handleTabChange(nextTab)
      scrollToTop()
    }
  }

  const handlePrev = () => {
    if (prevTab) {
      handleTabChange(prevTab)
      scrollToTop()
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50 font-sans selection:bg-blue-100 dark:selection:bg-zinc-800">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-zinc-950/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSplashOpen(true)}
              className="p-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30"
            >
              <BookOpen className="w-6 h-6" />
            </button>
            <div className="cursor-pointer" onClick={() => setIsSplashOpen(true)}>
              <h1 className="text-xl font-bold tracking-tight">Git Study Kit</h1>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Local Version Control</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end gap-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase">{Math.round(progress)}% Complete</span>
              <Progress value={progress} className="w-32 h-1.5" />
            </div>
            <ModeToggle />
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
            </a>
          </div>
        </div>
      </header>

      <main className="container border-x min-h-[calc(100-4rem)] bg-white dark:bg-zinc-950 mx-auto px-0 md:flex">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full flex flex-col md:flex-row">
          {/* Sidebar Navigation */}
          <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r bg-slate-50/50 dark:bg-zinc-900/50">
            <ScrollArea className="h-full py-6">
              <div className="px-4 mb-4">
                <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Course Content</h2>
                <TabsList className="flex flex-col h-auto bg-transparent border-0 gap-1 p-0">
                  <TabsTrigger value="intro" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <Target className="w-4 h-4" /> 시작하기
                  </TabsTrigger>
                  <TabsTrigger value="concept" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <Lightbulb className="w-4 h-4" /> 개념 이해
                  </TabsTrigger>
                  <TabsTrigger value="setup" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <Settings className="w-4 h-4" /> 설치 및 설정
                  </TabsTrigger>
                  <TabsTrigger value="basic" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <FileText className="w-4 h-4" /> 기본 명령어
                  </TabsTrigger>
                  <TabsTrigger value="practice" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <Hand className="w-4 h-4" /> 실전 실습
                  </TabsTrigger>
                  <TabsTrigger value="advanced" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <Rocket className="w-4 h-4" /> 심화 기능
                  </TabsTrigger>
                  <TabsTrigger value="share" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <Globe className="w-4 h-4" /> 완성 후 공유
                  </TabsTrigger>
                  <TabsTrigger value="quiz" className="w-full justify-start gap-3 px-4 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" /> 확인 학습
                  </TabsTrigger>
                </TabsList>
              </div>
            </ScrollArea>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 bg-white dark:bg-zinc-950">
            <ScrollArea className="h-full">
              <div className="max-w-4xl mx-auto px-6 py-10 md:px-12 md:py-16">
                <TabsContent value="intro" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <IntroSection />
                </TabsContent>
                <TabsContent value="concept" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <ConceptSection />
                </TabsContent>
                <TabsContent value="setup" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <SetupSection />
                </TabsContent>
                <TabsContent value="basic" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <CommandsSection />
                </TabsContent>
                <TabsContent value="practice" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <PracticeSection />
                </TabsContent>
                <TabsContent value="advanced" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <AdvancedSection />
                </TabsContent>
                <TabsContent value="share" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <ShareSection />
                </TabsContent>
                <TabsContent value="quiz" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                  <QuizSection />
                </TabsContent>

                {/* Navigation Buttons Section */}
                <div className="mt-12 flex items-center justify-between gap-4">
                  {prevTab ? (
                    <Button
                      onClick={handlePrev}
                      variant="outline"
                      size="lg"
                      className="border-slate-200 dark:border-zinc-800 gap-2 group"
                    >
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      이전: {tabLabels[prevTab]}
                    </Button>
                  ) : <div />}

                  {nextTab && (
                    <Button
                      onClick={handleNext}
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shadow-lg shadow-blue-500/20 group ml-auto"
                    >
                      다음: {tabLabels[nextTab]} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  )}
                </div>

                {/* Footer Internal */}
                <footer className="mt-20 pt-8 border-t border-slate-100 dark:border-zinc-800">
                  <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] md:text-xs font-medium text-muted-foreground/60">
                    <span>© 2026 Git Study Kit</span>
                    <span className="text-slate-200 dark:text-zinc-800">|</span>
                    <a href="https://git-scm.com/book/ko/v2" target="_blank" className="hover:text-blue-600 transition-colors">Pro Git 책</a>
                    <span className="text-slate-200 dark:text-zinc-800">|</span>
                    <a href="https://learngitbranching.js.org/?locale=ko" target="_blank" className="hover:text-blue-600 transition-colors">Learn Git Branching</a>
                    <span className="text-slate-200 dark:text-zinc-800">|</span>
                    <a href="https://github.com" target="_blank" className="hover:text-blue-600 transition-colors">GitHub</a>
                    <span className="text-slate-200 dark:text-zinc-800">|</span>
                    <span className="flex items-center gap-1 text-slate-400 dark:text-zinc-600">Made for Non-Developers <Users className="w-3 h-3" /></span>
                    <span className="text-slate-200 dark:text-zinc-800">|</span>
                    <a href="mailto:jvisualschool@gmail.com" className="hover:text-blue-600 transition-colors font-semibold">Jinho Jung</a>
                  </div>
                </footer>
              </div>
            </ScrollArea>
          </div>
        </Tabs>
      </main>

      {/* Splash Modal */}
      <AnimatePresence>
        {isSplashOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSplashOpen(false)}
              className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-zinc-800"
            >
              <button
                onClick={() => setIsSplashOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Header 16:9 */}
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-800">
                <img
                  src={`splash.jpg?v=${Date.now()}`}
                  alt="Splash"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=1600&auto=format&fit=crop';
                  }}
                />
              </div>

              {/* Content Area */}
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between gap-6 mb-8 bg-slate-50 dark:bg-zinc-800/50 p-6 rounded-3xl border border-slate-100 dark:border-zinc-800">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-500/20">
                      <BookOpen className="w-8 h-8" />
                    </div>
                    <div className="text-left">
                      <h2 className="text-2xl font-black tracking-tight leading-none mb-1 text-slate-900 dark:text-white">Git Study Kit</h2>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Local Version Control</p>
                    </div>
                  </div>

                  <Button
                    onClick={() => setIsSplashOpen(false)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-6 py-5 h-auto text-sm font-bold shadow-xl shadow-blue-500/20 group transition-all hover:scale-105 active:scale-95"
                  >
                    학습 시작하기 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] md:text-xs font-semibold text-muted-foreground/60 px-4">
                  <span>© 2026 Git Study Kit</span>
                  <span className="text-slate-200 dark:text-zinc-800">|</span>
                  <a href="https://git-scm.com/book/ko/v2" target="_blank" className="hover:text-blue-600 transition-colors">Pro Git 책</a>
                  <span className="text-slate-200 dark:text-zinc-800">|</span>
                  <a href="https://learngitbranching.js.org/?locale=ko" target="_blank" className="hover:text-blue-600 transition-colors">Learn Git Branching</a>
                  <span className="text-slate-200 dark:text-zinc-800">|</span>
                  <a href="https://github.com" target="_blank" className="hover:text-blue-600 transition-colors">GitHub</a>
                  <span className="text-slate-200 dark:text-zinc-800">|</span>
                  <span className="flex items-center gap-1">Made for Non-Developers <Users className="w-3 h-3" /></span>
                  <span className="text-slate-200 dark:text-zinc-800">|</span>
                  <a href="mailto:jvisualschool@gmail.com" className="hover:text-blue-600 transition-colors font-semibold">Jinho Jung</a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
