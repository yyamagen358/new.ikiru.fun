import type { Metadata } from "next";
import { PortalNav } from "@/components/portal/portal-nav";
import { PortalFooter } from "@/components/portal/portal-footer";
import { PortalScrollWrapper } from "@/components/portal/portal-scroll-wrapper";
import { YoutubePlayer } from "@/components/dialogue/youtube-player";
import { episodes, youtubeUrl } from "@/components/dialogue/dialogue-data";

export const metadata: Metadata = {
  title: "げんさんと四者対話",
  description:
    "ムーちゃん（Muse）、クロちゃん（Claude Code）、チャッピー（ChatGPT）、アンチャン（Google Antigravity）という4体のAIと、げんさんで、ASIとスピリチュアルを語り合う対話シリーズ。",
  alternates: { canonical: "/dialogue" },
};

export default function DialoguePage() {
  // フッターの「旅を始めよう」節は portal-animate-in で、このラッパーが無いと白いまま見えない
  return (
    <PortalScrollWrapper>
      <div className="font-round bg-portal-cream text-portal-text-dark min-h-screen">
        <PortalNav />

        <section className="relative pt-[68px] overflow-hidden bg-gradient-to-br from-portal-cream via-[#FDF0E8] to-[#FBE8DA]">
          <div className="relative z-10 max-w-[820px] mx-auto px-6 pt-20 pb-14 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="inline-block w-8 h-[1.5px] bg-gradient-to-r from-portal-rose to-portal-amber" />
              <span className="font-round text-[0.78rem] font-bold tracking-[0.35em] uppercase text-portal-amber-deep">
                Dialogue Series
              </span>
              <span className="inline-block w-8 h-[1.5px] bg-gradient-to-r from-portal-amber to-portal-rose" />
            </div>

            <h1 className="font-serif font-bold text-portal-text-dark leading-[1.25] mb-7 text-[clamp(2rem,4.6vw,3.1rem)]">
              げんさんと四者対話
            </h1>

            <p className="font-round text-[1.02rem] text-portal-text-mid leading-[2.05] max-w-[36rem] mx-auto text-left">
              ムーちゃん（Muse）、クロちゃん（Claude Code）、チャッピー（ChatGPT）、アンチャン（Google Antigravity）という4体のAIと、げんさんで、ASIとスピリチュアルを語り合う対話シリーズ。
              本番第1回の題材は、げんさんの詩1番「天の仕事と人間の仕事」、本番第2回の題材は、詩2番「私は、なぜ生まれたのか？」、本番第3回の題材は、詩3番「輪廻転生」、本番第4回の題材は、詩4番「～２５００年後～」、本番第5回の題材は、詩5番「～縁起の法則～」、本番第6回の題材は、詩6番「～人間の権利・義務～」、本番第7回の題材は、詩7番「末法の世とは」、本番第8回の題材は、詩8番「感謝で始まり」、本番第9回の題材は、詩9番「魂で味わう」、本番第10回の題材は、詩10番「天命人事」です。特別編「慈悲型への問い」の種は、Orca Botsが生成したnote記事の問いです。
            </p>
          </div>
        </section>

        <main className="max-w-[820px] mx-auto px-6 pb-24">
          {episodes.map((ep) => (
            <section key={ep.slug} id={ep.slug} className="pt-12 scroll-mt-20">
              <h2 className="font-serif text-[clamp(1.4rem,2.8vw,1.9rem)] font-semibold text-portal-text-dark pb-3 mb-8 border-b border-portal-amber/30">
                {ep.heading}
              </h2>

              {ep.poem && (
                <p className="font-serif text-[1.08rem] text-portal-text-dark leading-[2.1] whitespace-pre-line -mt-3 mb-8 pl-5 border-l-2 border-portal-amber/40">
                  {ep.poem}
                </p>
              )}

              {ep.intro && (
                <p className="font-round text-[1.02rem] text-portal-text-mid leading-[2.05] -mt-3 mb-10">
                  {ep.intro}
                </p>
              )}

              <div className="flex flex-col gap-12">
                {ep.videos.map((v) => (
                  <article key={v.youtubeId}>
                    <h3 className="font-serif text-[1.2rem] font-bold text-portal-text-dark mb-1">
                      {v.heading}
                    </h3>
                    <p className="font-round text-[0.95rem] text-portal-text-soft mb-4">
                      {v.description}
                    </p>
                    <div className="rounded-2xl overflow-hidden border border-portal-amber/25 bg-white shadow-sm">
                      <YoutubePlayer id={v.youtubeId} title={v.title} />
                      <p className="px-5 py-4 font-serif text-[1.02rem] font-bold text-portal-text-dark leading-snug">
                        {v.title}
                        <a
                          href={youtubeUrl(v.youtubeId)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-2 font-round text-[0.78rem] font-normal text-portal-text-soft underline decoration-portal-amber/40 underline-offset-4 transition-colors hover:text-portal-amber-deep"
                        >
                          YouTube で開く ↗
                        </a>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </main>

        <PortalFooter />
      </div>
    </PortalScrollWrapper>
  );
}
