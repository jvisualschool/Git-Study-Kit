import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Save, Clock, Search, Palette, Smile } from "lucide-react"

const IntroSection = () => {
    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-900 px-3 py-1">
                    2시간 완성 가이드
                </Badge>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
                    모든 비개발자를 위한 <br />
                    <span className="text-blue-600 dark:text-blue-400">Git 로컬 버전관리</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                    어려운 코딩 지식 없이도 디자인 파일과 프로젝트를 체계적으로 관리하는 법을 배웁니다.<br />
                    혼자서도 충분히 따라올 수 있어요! <Smile className="inline-block w-5 h-5 ml-1 text-yellow-500" />
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-none shadow-sm bg-slate-50/50 dark:bg-zinc-900/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Target className="w-5 h-5 text-blue-600" /> 학습 목표
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm">
                                <div className="mt-1 p-1 bg-white dark:bg-zinc-800 rounded shadow-sm">
                                    <Save className="w-3.5 h-3.5 text-blue-600" />
                                </div>
                                <span>파일의 버전을 체계적으로 관리할 수 있어요</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm">
                                <div className="mt-1 p-1 bg-white dark:bg-zinc-800 rounded shadow-sm">
                                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                                </div>
                                <span>언제든 이전 버전으로 완벽하게 되돌릴 수 있어요</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm">
                                <div className="mt-1 p-1 bg-white dark:bg-zinc-800 rounded shadow-sm">
                                    <Search className="w-3.5 h-3.5 text-blue-600" />
                                </div>
                                <span>작업 히스토리를 추적하고 변경사항을 비교해요</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm">
                                <div className="mt-1 p-1 bg-white dark:bg-zinc-800 rounded shadow-sm">
                                    <Palette className="w-3.5 h-3.5 text-blue-600" />
                                </div>
                                <span>완성된 프로젝트를 전 세계와 공유할 수 있어요</span>
                            </li>
                        </ul>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-slate-50/50 dark:bg-zinc-900/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Clock className="w-5 h-5 text-blue-600" /> 학습 시간표
                        </CardTitle>
                        <CardDescription>총 2시간 과정 (휴식 포함)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                { label: "개념 이해", time: "20분", progress: 15 },
                                { label: "설치 및 설정", time: "15분", progress: 10 },
                                { label: "기본 명령어", time: "30분", progress: 25 },
                                { label: "실습", time: "40분", progress: 35 },
                                { label: "심화 & 공유", time: "15분", progress: 15 },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between text-sm">
                                    <span className="font-medium">{item.label}</span>
                                    <Badge variant="secondary" className="font-mono">{item.time}</Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <section className="space-y-6">
                <h3 className="text-2xl font-bold tracking-tight">Git 워크플로우 한눈에 보기</h3>
                <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 py-8">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-zinc-800 hidden md:block -z-10" />
                    {[
                        { step: "1", title: "프로젝트 시작", cmd: "git init" },
                        { step: "2", title: "작업 & 커밋", cmd: "반복" },
                        { step: "3", title: "완성", cmd: "Final" },
                        { step: "4", title: "GitHub 공유", cmd: "git push" },
                    ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center gap-3 bg-white dark:bg-zinc-950 p-4 rounded-xl border shadow-sm w-full md:w-auto">
                            <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold ring-4 ring-blue-50 dark:ring-blue-900/30">
                                {item.step}
                            </span>
                            <div className="text-center">
                                <p className="font-bold text-sm">{item.title}</p>
                                <p className="text-xs text-muted-foreground font-mono mt-1">{item.cmd}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default IntroSection
