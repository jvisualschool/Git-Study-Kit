import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Hand, Play, RotateCcw, Monitor, FileCode, CheckCircle2, History, FolderOpen, Copy, Check } from "lucide-react"

const CopyButton = ({ text }: { text: string }) => {
    const [copied, setCopied] = useState(false)
    const onCopy = () => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }
    return (
        <button onClick={onCopy} className="ml-2 text-muted-foreground hover:text-blue-600 transition-colors">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
    )
}

const steps = [
    {
        title: "1. 저장소 만들기",
        desc: "내 프로젝트를 Git이 관리하도록 명령합니다.",
        command: "git init",
        output: (
            <>
                <span className="text-zinc-500">$ git init</span><br />
                <span className="text-emerald-400">Initialized empty Git repository in /Users/portfolio/.git/</span>
            </>
        )
    },
    {
        title: "2. 파일 추적하기",
        desc: "새로 만든 index.html을 Git의 관리 대상(Staging)에 넣습니다.",
        command: "git add index.html",
        output: (
            <>
                <span className="text-zinc-500">$ git add index.html</span><br />
                <span className="text-zinc-500">$ git status</span><br />
                <span className="text-emerald-400">new file: index.html</span>
            </>
        )
    },
    {
        title: "3. 버전 기록하기",
        desc: "첫 번째 완성본을 영구적으로 기록합니다.",
        command: "git commit -m \"첫 커밋\"",
        output: (
            <>
                <span className="text-zinc-500">$ git commit -m "초기 웹사이트 뼈대 작성"</span><br />
                <span className="text-emerald-400">[main (root-commit) a1b2c3d] 초기 웹사이트 뼈대 작성</span>
            </>
        )
    },
    {
        title: "4. 히스토리 확인",
        desc: "내가 기록한 역사를 확인해봅니다.",
        command: "git log --oneline",
        output: (
            <>
                <span className="text-zinc-500">$ git log --oneline</span><br />
                <span className="text-blue-400">a1b2c3d 초기 웹사이트 뼈대 작성</span>
            </>
        )
    },
    {
        title: "5. 타임머신 타기",
        desc: "만약 문제가 생겨서 이전 기록으로 가고 싶다면?",
        command: "git checkout <해시>",
        output: (
            <>
                <span className="text-zinc-500">$ git checkout a1b2c3d</span><br />
                <span className="text-zinc-400">HEAD is now at a1b2c3d...</span><br />
                <span className="text-yellow-400 underline italic">📁 폴더를 보면 파일이 해당 시점으로 바뀌어 있습니다!</span>
            </>
        )
    },
]

const PracticeSection = () => {
    const [currentStep, setCurrentStep] = useState(-1)

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1)
        }
    }

    const handleReset = () => {
        setCurrentStep(-1)
    }

    const progress = ((currentStep + 1) / steps.length) * 100

    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <Hand className="w-8 h-8 text-blue-600" /> 실전 실습
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    버튼을 눌러 가상 터미널 시나리오를 진행해보세요. Git의 흐름을 몸소 느낄 수 있습니다.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
                {/* Terminal Simulation */}
                <div className="space-y-6">
                    <Card className="bg-zinc-950 border-zinc-800 shadow-2xl overflow-hidden min-h-[400px] flex flex-col">
                        <CardHeader className="bg-zinc-900/50 border-b border-zinc-800 py-3 flex flex-row items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex gap-1.5 px-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                                </div>
                                <Badge variant="outline" className="text-[10px] py-0 border-zinc-700 text-zinc-400 font-mono">zsh — git-tutorial</Badge>
                            </div>
                            {currentStep >= 0 && (
                                <span className="text-[10px] text-zinc-500 font-mono">Step {currentStep + 1} of {steps.length}</span>
                            )}
                        </CardHeader>
                        <CardContent className="p-6 font-mono text-xs md:text-sm text-zinc-300 leading-relaxed flex-1">
                            {currentStep === -1 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                                    <div className="p-4 bg-zinc-900 rounded-full border border-zinc-800 text-blue-400">
                                        <Monitor className="w-8 h-8" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="font-bold text-zinc-100 italic">터미널 준비 완료</p>
                                        <p className="text-zinc-500">실습 시작 버튼을 눌러주세요</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                    {steps.slice(0, currentStep + 1).map((step, i) => (
                                        <div key={i} className={`space-y-2 pb-4 ${i < currentStep ? 'opacity-40 border-b border-zinc-900' : ''}`}>
                                            <div className="flex items-center gap-2 text-blue-400 font-bold mb-1">
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span>{step.title}</span>
                                            </div>
                                            <div className="pl-5 space-y-1">
                                                {step.output}
                                            </div>
                                        </div>
                                    ))}
                                    {currentStep < steps.length - 1 && (
                                        <div className="flex items-center gap-2 text-zinc-500 animate-pulse">
                                            <span className="text-emerald-500 font-bold">$</span>
                                            <span className="italic block h-4 w-12 bg-zinc-800 rounded" />
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex flex-wrap gap-4">
                        <Button
                            size="lg"
                            className="px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 gap-2"
                            onClick={handleNext}
                            disabled={currentStep >= steps.length - 1}
                        >
                            {currentStep === -1 ? <><Play className="w-4 h-4" /> 실습 시작하기</> : "다음 단계 진행"}
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="gap-2 border-slate-200 dark:border-zinc-800"
                            onClick={handleReset}
                        >
                            <RotateCcw className="w-4 h-4" /> 초기화
                        </Button>
                    </div>
                </div>

                {/* Sidebar / Instructions */}
                <div className="space-y-6">
                    <Card className="border-none shadow-sm bg-blue-50/50 dark:bg-blue-950/10">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <FolderOpen className="w-4 h-4 text-blue-600" /> 가상 시나리오
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">프로젝트 목적</p>
                                <p className="text-sm font-medium">나만의 포트폴리오 사이트 만들기</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">주요 도구</p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="secondary" className="text-[10px] bg-white dark:bg-zinc-800">VS Code</Badge>
                                    <Badge variant="secondary" className="text-[10px] bg-white dark:bg-zinc-800">Git</Badge>
                                    <Badge variant="secondary" className="text-[10px] bg-white dark:bg-zinc-800">Chrome</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {currentStep >= 0 && (
                        <Card className="border-blue-200 dark:border-blue-900 animate-in zoom-in-95">
                            <CardHeader className="p-4">
                                <CardTitle className="text-sm font-bold">Step {currentStep + 1} 안내</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0 space-y-3">
                                <p className="text-sm leading-relaxed">{steps[currentStep].desc}</p>
                                <div className="space-y-2">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">명령어 복사</p>
                                    <div className="group relative bg-slate-50 dark:bg-zinc-900 rounded-lg p-3 border border-slate-200 dark:border-zinc-800 font-mono text-[11px] flex items-center justify-between">
                                        <span className="text-zinc-700 dark:text-zinc-300">
                                            {steps[currentStep].command}
                                        </span>
                                        <CopyButton text={steps[currentStep].command} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">
                            <span>학습 진행률</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="h-1.5" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PracticeSection
