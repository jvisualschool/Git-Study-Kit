import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Lightbulb, BookOpen, Globe, Home, CheckCircle2, History } from "lucide-react"

const ConceptSection = () => {
    return (
        <div className="space-y-10">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <Lightbulb className="w-8 h-8 text-yellow-500" /> Git이 뭔가요?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    Git은 복잡한 파일 관리의 혼란을 해결하고, 작업의 모든 순간을 기록하는 강력한 도구입니다.
                </p>
            </div>

            <Card className="border-blue-100 bg-blue-50/20 dark:border-blue-900/40 dark:bg-blue-950/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                        <BookOpen className="w-5 h-5 text-blue-600" /> 버전 관리란?
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm">작업 중 이런 파일 목록을 본 적이 있으신가요?</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                            "포스터_최종.psd",
                            "포스터_최최종.psd",
                            "포스터_진짜최종.psd",
                            "포스터_교수님수정.psd",
                            "포스터_드디어끝.psd",
                        ].map((file, i) => (
                            <div key={i} className="px-3 py-2 bg-white dark:bg-zinc-800 rounded border text-xs font-mono truncate">
                                {file}
                            </div>
                        ))}
                    </div>
                    <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        Git은 이런 파일 복제 없이도 하나의 파일명으로 모든 과거 기록을 관리해줍니다.
                    </p>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Home className="w-5 h-5 text-blue-600" /> 로컬 버전관리 (핵심)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2 italic">✓ 내 컴퓨터 내부에서 작동</li>
                            <li className="flex items-center gap-2">✓ 작업 과정의 미세한 추적</li>
                            <li className="flex items-center gap-2 italic">✓ 인터넷 연결 없이도 가능</li>
                            <li className="font-bold text-blue-600 dark:text-blue-400 mt-2">이번 스터디의 주요 주제입니다!</li>
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Globe className="w-5 h-5 text-blue-600" /> 원격 저장소 (GitHub)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2 italic">✓ 완성된 작품의 대외 공유</li>
                            <li className="flex items-center gap-2">✓ 세계적인 포트폴리오 창구</li>
                            <li className="flex items-center gap-2 italic">✓ 다른 사람과의 실시간 협업</li>
                            <li className="mt-2">작업이 끝난 뒤 마지막에 사용합니다.</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-bold">주요 기능 예시</h3>
                <div className="bg-zinc-950 rounded-xl p-6 font-mono text-sm overflow-hidden border shadow-2xl">
                    <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="text-zinc-500 ml-2">git-history-mock</span>
                    </div>
                    <div className="space-y-4">
                        {[
                            { id: "4", msg: "디자인 완성 - 최종 색상 조정", time: "2시간 전", color: "text-emerald-400" },
                            { id: "3", msg: "타이포그래피 및 폰트 수정", time: "4시간 전", color: "text-blue-400" },
                            { id: "2", msg: "레이아웃 및 그리드 변경", time: "어제", color: "text-yellow-400" },
                            { id: "1", msg: "초기 구조 및 에셋 생성", time: "3일 전", color: "text-slate-400" },
                        ].map((commit, i) => (
                            <div key={i} className="flex gap-4 group">
                                <div className="flex flex-col items-center">
                                    <div className={`w-2 h-2 rounded-full ${commit.color} shrink-0 ring-4 ring-zinc-900`} />
                                    {i < 3 && <div className="w-0.5 h-6 bg-zinc-800" />}
                                </div>
                                <div className="transition-all group-hover:pl-1">
                                    <span className={`font-bold ${commit.color}`}>commit {commit.id}:</span>
                                    <span className="text-zinc-300 ml-2">"{commit.msg}"</span>
                                    <p className="text-[10px] text-zinc-500 mt-0.5">{commit.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Alert className="bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <AlertTitle className="text-emerald-800 dark:text-emerald-400 font-bold">핵심 정리</AlertTitle>
                <AlertDescription className="text-emerald-700 dark:text-emerald-500 text-xs">
                    Git은 작업의 '스냅샷'을 저장하는 도구입니다. 언제든 원하는 시점으로 타임머신을 탈 수 있게 해줍니다.
                </AlertDescription>
            </Alert>
        </div>
    )
}

export default ConceptSection
