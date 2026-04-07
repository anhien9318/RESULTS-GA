"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Vui lòng nhập tên nhé");
      return;
    }

    router.push(`/result?name=${encodeURIComponent(name.trim())}`);
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-10"
      style={{ backgroundImage: "url('/pic.jpg')" }}
    >
      <div className="absolute inset-0 bg-[#9AB17A]/18 backdrop-blur-[1px]" />

      {/* title góc trái màn hình */}
      <div
        className="absolute left-6 top-6 z-20 rounded-full border border-[#D9DDD2] bg-[#FFF7EF]/95 px-6 py-2.5 text-sm text-[#7A8D62] shadow-md md:left-10 md:top-8 md:text-base"
        style={{ fontFamily: "Jellybost" }}
      >
        Changhenngaygap
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center justify-center">
        <div className="w-full max-w-4xl rounded-[26px] border-[6px] border-[#7E9C73] bg-[#C9D8C0]/95 p-4 shadow-[0_20px_60px_rgba(80,100,70,0.22)]">
          {/* top bar */}
          <div className="mb-4 flex items-center gap-3 rounded-[20px] border-[4px] border-[#7E9C73] bg-[#C9D8C0] px-4 py-3">
            <div className="flex items-center gap-3 text-3xl font-bold text-[#7E9C73]">
              <span>{"<"}</span>
              <span>{">"}</span>
            </div>

            <div className="h-8 flex-1 rounded-full bg-[#97AE89]" />

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F1EA] text-3xl font-bold text-[#7E9C73]">
              ×
            </div>
          </div>

          {/* body */}
          <div className="relative rounded-[24px] border-[4px] border-[#B7C8AA] bg-[#F4F4EF] px-6 pb-12 pt-12 md:px-10 md:pb-14 md:pt-14">
            {/* fake scrollbar */}
            <div className="absolute right-3 top-16 h-[220px] w-3 rounded-full bg-[#C7D4BB]" />
            <div className="absolute right-3 top-28 h-[90px] w-3 rounded-full bg-[#97AE89]" />
            <div className="absolute bottom-3 left-1/2 h-3 w-[120px] -translate-x-1/2 rounded-full bg-[#97AE89]" />

            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <div className="mb-8">
                <h1
                  className="text-[38px] leading-[1.12] tracking-[0.03em] text-[#6E7F58] sm:text-[48px] md:text-[56px]"
                  style={{ fontFamily: "Blobbychug" }}
                >
                  THI GIỮA HỌC KỲ II
                </h1>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex w-full flex-col items-center gap-5"
              >
                <input
                  type="text"
                  placeholder="Nhập tên của bạn"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-[24px] border-[2px] border-[#B7C08A] bg-[#FFFDF9] px-6 py-4 text-base text-[#6E7F58] outline-none transition placeholder:text-[#A7AF84] focus:border-[#8EA46F] focus:ring-4 focus:ring-[#DCE5B6]"
                />

                <button
                  type="submit"
                  className="rounded-full bg-[#9FB177] px-10 py-3.5 text-[17px] font-bold text-white shadow-[0_8px_18px_rgba(154,177,122,0.24)] transition hover:-translate-y-0.5 hover:scale-[1.01] hover:opacity-95 active:translate-y-0"
                  style={{
                    fontFamily:
                      '"Comic Sans MS", "Trebuchet MS", Arial, sans-serif',
                  }}
                >
                  yah~ 
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}