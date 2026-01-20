import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Globe, Github, Palette, Save, Users, ExternalLink, ChevronDown, CheckCircle2 } from "lucide-react"

const ShareSection = () => {
    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <Globe className="w-8 h-8 text-blue-600" /> 완성 후 공유하기
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                    내 컴퓨터에서 만든 버전을 세상 밖으로 꺼낼 시간입니다. GitHub을 사용해 보세요.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-zinc-950 text-white border-zinc-800 shadow-xl overflow-hidden group">
                    <CardHeader className="bg-zinc-900/50 border-b border-zinc-800 relative">
                        <Github className="w-12 h-12 absolute -right-2 -top-2 opacity-5 scale-150 transition-transform group-hover:scale-[2] duration-700" />
                        <CardTitle className="flex items-center gap-2">GitHub에 올리는 이유</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <div className="mt-1 p-2 bg-zinc-800 rounded-lg"><Palette className="w-4 h-4 text-pink-400" /></div>
                                <div>
                                    <p className="font-bold text-sm">포트폴리오 생성</p>
                                    <p className="text-xs text-zinc-400 mt-1">완성된 작업물을 전 세계 개발자, 디자이너에게 공개할 수 있습니다.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="mt-1 p-2 bg-zinc-800 rounded-lg"><Save className="w-4 h-4 text-blue-400" /></div>
                                <div>
                                    <p className="font-bold text-sm">영구적인 클라우드 백업</p>
                                    <p className="text-xs text-zinc-400 mt-1">컴퓨터가 갑자기 고장 나더라도 코드는 GitHub에 안전하게 보관됩니다.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="mt-1 p-2 bg-zinc-800 rounded-lg"><Users className="w-4 h-4 text-emerald-400" /></div>
                                <div>
                                    <p className="font-bold text-sm">실시간 협업 가능</p>
                                    <p className="text-xs text-zinc-400 mt-1">동료와 하나의 프로젝트를 동시에 안전하게 공유하고 합칠 수 있습니다.</p>
                                </div>
                            </li>
                        </ul>
                    </CardContent>
                </Card>

                <section className="space-y-6 flex flex-col justify-center">
                    <div className="p-6 bg-blue-50/50 dark:bg-blue-950/10 rounded-2xl border border-blue-100 dark:border-blue-900/50 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-10 -mt-10" />
                        <h3 className="font-bold text-blue-900 dark:text-blue-400 mb-3 flex items-center gap-2 underline underline-offset-4 decoration-blue-200">
                            보너스: GitHub Pages
                        </h3>
                        <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed mb-4">
                            GitHub에 <code>index.html</code>이 포함된 코드를 올리면, 단 몇 번의 클릭만으로 <b>무료 웹사이트</b>를 호스팅할 수 있습니다.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 group cursor-pointer hover:underline">
                            <span>설정 가이드 바로가기</span>
                            <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                        </div>
                    </div>
                </section>
            </div>

            <div className="space-y-8">
                <h3 className="text-xl font-bold flex items-center gap-3">
                    <ChevronDown className="w-5 h-5 text-blue-600" /> 따라하기 (GitHub 연동)
                </h3>
                <div className="space-y-4">
                    {[
                        { step: "1", title: "GitHub 회원가입 및 로그인", desc: "github.com에 접속하여 계정을 만듭니다." },
                        { step: "2", title: "레포지토리 생성", desc: "오른쪽 상단 '+' → 'New repository'를 클릭하여 저장소 이름을 설정합니다." },
                        { step: "3", title: "주소 복사", desc: "생성된 페이지에 나오는 'https://github.com/...' 주소를 복사합니다." },
                        { step: "4", title: "연결 및 업로드", desc: "내 컴퓨터에서 아래 명령어를 차례로 입력합니다." },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-zinc-800 group">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors dark:bg-zinc-800">
                                {item.step}
                            </span>
                            <div>
                                <p className="font-bold text-sm tracking-tight">{item.title}</p>
                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                                {i === 3 && (
                                    <div className="mt-3 p-3 bg-zinc-950 rounded-lg font-mono text-[10px] text-emerald-400 space-y-1">
                                        <p>git remote add origin [복사한주소]</p>
                                        <p>git push -u origin main</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-8 bg-blue-600 rounded-2xl text-center text-white shadow-xl shadow-blue-600/20">
                <h3 className="text-2xl font-bold mb-4">축하합니다! 🎉</h3>
                <p className="text-blue-100 text-sm mb-6 max-w-md mx-auto leading-relaxed">
                    이제 전 세계 누구나 당신의 결과물을 볼 수 있습니다. <br />
                    당신의 멋진 첫 걸음을 온 세상에 공유해 보세요!
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-full font-bold text-sm hover:scale-105 transition-transform cursor-pointer">
                    <CheckCircle2 className="w-4 h-4" /> 완성된 링크 공유하기
                </div>
            </div>
        </div>
    )
}

export default ShareSection
