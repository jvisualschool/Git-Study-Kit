import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, Trophy, HelpCircle, ArrowRight, RotateCcw, PartyPopper } from "lucide-react"

const quizQuestions = [
    {
        q: "Git의 세 가지 핵심 과정은 무엇인가요?",
        options: ["commit → add → push", "add → commit → push", "push → add → commit"],
        correct: 1,
        hint: "장바구니에 담기(add) -> 결제하기(commit) -> 배송하기(push) 순서입니다."
    },
    {
        q: "현재 작업 중인 파일들의 상태를 확인하는 명령어는?",
        options: ["git log", "git status", "git commit"],
        correct: 1,
        hint: "파일이 변경되었는지, 추가되었는지 '상태'를 봅니다."
    },
    {
        q: "커밋한 기록(히스토리)을 보고 싶을 때 사용하는 명령어는?",
        options: ["git log", "git show", "git info"],
        correct: 0,
        hint: "기록(log)을 남긴다는 뜻을 기억하세요."
    },
]

const QuizSection = () => {
    const [checkedItems, setCheckedItems] = useState<number[]>([])
    const [answers, setAnswers] = useState<(number | null)[]>(new Array(quizQuestions.length).fill(null))
    const [showResults, setShowResults] = useState(false)

    const toggleCheck = (id: number) => {
        setCheckedItems(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const handleSelectOption = (qIdx: number, oIdx: number) => {
        const newAnswers = [...answers]
        newAnswers[qIdx] = oIdx
        setAnswers(newAnswers)
    }

    const resetQuiz = () => {
        setAnswers(new Array(quizQuestions.length).fill(null))
        setShowResults(false)
    }

    const totalCorrect = answers.filter((ans, i) => ans === quizQuestions[i].correct).length

    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <CheckCircle2 className="w-8 h-8 text-blue-600" /> 학습 확인
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    오늘 배운 내용을 최종 점검해 보세요. 완주를 축하합니다!
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-[1fr_300px]">
                <div className="space-y-10">
                    {/* Checklist */}
                    <section className="space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/40 text-[10px] uppercase">1</span>
                            완주 체크리스트
                        </h3>
                        <div className="grid gap-3">
                            {[
                                "Git 설치 완료 및 초기 설정 (Name, Email)",
                                "git init 명령어로 저장소 생성 경험",
                                "git add 와 git commit 과정 이해",
                                "git log 로 히스토리 확인하기",
                                "git checkout 으로 과거 시점 방문하기",
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className={`flex items-center space-x-3 p-4 rounded-xl border transition-all cursor-pointer ${checkedItems.includes(i) ? 'bg-blue-50/50 border-blue-200 dark:bg-blue-950/10 dark:border-blue-900' : 'bg-white dark:bg-zinc-950'}`}
                                    onClick={() => toggleCheck(i)}
                                >
                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${checkedItems.includes(i) ? 'bg-blue-600 border-blue-600' : 'border-slate-200 dark:border-zinc-800'}`}>
                                        {checkedItems.includes(i) && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                                    </div>
                                    <span className={`text-sm font-medium ${checkedItems.includes(i) ? 'text-blue-900 dark:text-blue-200 line-through opacity-50' : ''}`}>
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Quiz */}
                    <section className="space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/40 text-[10px] uppercase">2</span>
                            복습 퀴즈
                        </h3>
                        <div className="space-y-6">
                            {quizQuestions.map((q, i) => (
                                <Card key={i} className="border-none shadow-sm bg-slate-50/50 dark:bg-zinc-900/50">
                                    <CardHeader className="p-4 pb-2">
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Question 0{i + 1}</p>
                                        <CardTitle className="text-sm font-bold tracking-tight">{q.q}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-4 pt-2">
                                        <div className="grid gap-2">
                                            {q.options.map((opt, oi) => (
                                                <button
                                                    key={oi}
                                                    className={`w-full text-left p-3 rounded-lg text-xs font-medium border transition-all ${answers[i] === oi ? 'border-blue-600 bg-blue-600 text-white shadow-md' : 'bg-white dark:bg-zinc-950 border-slate-100 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700'}`}
                                                    onClick={() => handleSelectOption(i, oi)}
                                                >
                                                    {String.fromCharCode(65 + oi)}. {opt}
                                                </button>
                                            ))}
                                        </div>
                                        {showResults && (
                                            <div className={`mt-3 p-3 rounded-lg text-[10px] leading-relaxed ${answers[i] === q.correct ? 'bg-emerald-50 text-emerald-800 border border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40' : 'bg-red-50 text-red-800 border border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/40'}`}>
                                                <p className="font-bold mb-1">{answers[i] === q.correct ? "✓ 정답입니다!" : `✗ 아쉬워요. (정답: ${String.fromCharCode(65 + q.correct)})`}</p>
                                                <p>{q.hint}</p>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button
                                onClick={() => setShowResults(true)}
                                disabled={answers.includes(null)}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold"
                            >
                                결과 확인하기
                            </Button>
                            <Button variant="ghost" onClick={resetQuiz} className="text-muted-foreground gap-2">
                                <RotateCcw className="w-4 h-4" /> 다시 풀기
                            </Button>
                        </div>
                    </section>
                </div>

                {/* Results / Motivation Sidebar */}
                <aside className="space-y-6">
                    <Card className={`border-none ${showResults ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-slate-100 dark:bg-zinc-900'} transition-all duration-700`}>
                        <CardHeader className="text-center">
                            <div className="mx-auto w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2">
                                {showResults && totalCorrect === quizQuestions.length ? <PartyPopper className="w-8 h-8" /> : <Trophy className="w-8 h-8 opacity-50" />}
                            </div>
                            <CardTitle className="text-xl">학습 리포트</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-center">
                            {showResults ? (
                                <div className="space-y-2">
                                    <p className="text-4xl font-black">{totalCorrect} / {quizQuestions.length}</p>
                                    <p className="text-xs font-medium opacity-80 leading-relaxed pt-2">
                                        {totalCorrect === quizQuestions.length ? "완벽합니다! Git 마스터로 불릴 자격이 충분해요." : "거의 다 왔어요! 틀린 부분을 다시 한 번 쓱 훑어볼까요?"}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-xs text-muted-foreground font-medium italic">퀴즈를 풀면 점수가 표시됩니다.</p>
                            )}
                        </CardContent>
                    </Card>

                    <div className="p-6 bg-slate-50 dark:bg-zinc-900 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800 space-y-4">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                            <HelpCircle className="w-4 h-4 text-blue-600" /> 다음 단계
                        </h4>
                        <div className="space-y-3">
                            {[
                                "동료와 함께 협업해보기",
                                "터미널 대신 GUI 툴 써보기",
                                "나만의 프로젝트 10개 커밋하기",
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-[10px] font-medium text-muted-foreground group cursor-pointer hover:text-blue-600 transition-colors">
                                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default QuizSection
