"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

type StudentResult = {
  name: string;
  score: number;
  passed: boolean;
};

const passedNames = [
  "Ngoc Minh",
  "Hoàng Hà",
  "Rén",
  "Cơm nắm muối vừng",
  "Phương Anh",
  "Đỗ Trang",
  "Nhật Hạ",
  "Đào Qui Tâm",
  "Thiên Azuma",
  "Hạ Hạ",
  "Đậu nành phép thuật",
  "Trần Vũ Lan Anh",
  "Hui Hui",
  "Bảo Châu",
  "Mê Mụi",
  "MH",
  "Nguyen Peachy",
  "Trinh Đặng",
  "Quần Đính Đá của Hứa Vỹ Kiện",
  "Ninh Huyên",
  "Tận cùng thế giới",
  "Thuy",
  "Hương Giang",
  "Hồ Ngọc Quỳnh Như",
  "Kim Ly Lee"
];

const results: StudentResult[] = passedNames.map((name) => ({
  name,
  score: 10,
  passed: true,
}));

export default function ResultPage() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "";

  const student = results.find(
    (item) => item.name.toLowerCase().trim() === name.toLowerCase().trim()
  );

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-10"
      style={{ backgroundImage: "url('/pic.jpg')" }}
    >
      <div className="absolute inset-0 bg-[#9AB17A]/18 backdrop-blur-[1px]" />

      <audio autoPlay loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <div
        className="absolute left-6 top-6 z-20 rounded-full border border-[#D9DDD2] bg-[#FFF7EF]/95 px-6 py-2.5 text-sm text-[#7A8D62] shadow-md md:left-10 md:top-8 md:text-base"
        style={{ fontFamily: "Jellybost" }}
      >
        Changhenngaygap
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center justify-center">
        <div className="w-full max-w-5xl rounded-[26px] border-[6px] border-[#7E9C73] bg-[#C9D8C0]/95 p-4 shadow-[0_20px_60px_rgba(80,100,70,0.22)]">
          {/* top bar */}
          <div className="mb-4 rounded-[22px] border-[4px] border-[#7E9C73] bg-[#F4F4EF] px-5 py-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-[#EBCB8B]" />
              <span className="h-5 w-5 rounded-full bg-[#EBCB8B]" />
              <span className="h-5 w-5 rounded-full bg-[#EBCB8B]" />
            </div>

            <div className="h-[3px] w-full rounded-full bg-[#E7D9A9]" />
          </div>

          {/* body */}
          <div className="rounded-[24px] border-[4px] border-[#B7C8AA] bg-[#F4F4EF] px-6 py-10 md:px-12 md:py-12">
            <div className="mx-auto max-w-3xl text-center">
              <h1
                className="mb-8 text-[34px] leading-[1.15] tracking-[0.03em] text-[#6E7F58] sm:text-[44px] md:text-[52px]"
                style={{ fontFamily: "Blobbychug" }}
              >
                KẾT QUẢ CỦA BẠN
              </h1>

              {!student ? (
                <div className="rounded-[28px] border-2 border-[#D8DEC9] bg-[#FFFDF9] px-6 py-10 shadow-sm">
                  <div className="mb-3 text-5xl">🫶</div>
                  <p
                    className="text-2xl text-[#7A8D62]"
                    style={{ fontFamily: "Blobbychug" }}
                  >
                    Không tìm thấy kết quả
                  </p>
                  <p className="mt-3 text-base font-medium text-[#8A9A78]">
                    Không có dữ liệu cho tên
                  </p>
                  <p className="mt-2 break-words text-xl font-bold text-[#5F6F52]">
                    {name}
                  </p>

                  <div className="mt-8">
                    <Link
                      href="/"
                      className="inline-block rounded-full bg-[#9FB177] px-8 py-3 text-[17px] font-bold text-white shadow-[0_8px_18px_rgba(154,177,122,0.24)] transition hover:-translate-y-0.5 hover:scale-[1.01] hover:opacity-95"
                      style={{
                        fontFamily:
                          '"Comic Sans MS", "Trebuchet MS", Arial, sans-serif',
                      }}
                    >
                      quay lại nha ✨
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="rounded-[28px] border-2 border-[#D8DEC9] bg-[#FFFDF9] px-6 py-6 shadow-sm">
                    <p className="text-sm font-bold uppercase tracking-wide text-[#93A27D]">
                      Họ và tên
                    </p>
                    <p className="mt-2 text-2xl font-bold text-[#5F6F52] md:text-3xl">
                      {student.name}
                    </p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="rounded-[28px] border-2 border-[#D8DEC9] bg-[#F8F5F1] px-6 py-7 shadow-sm">
                      <p className="text-sm font-bold uppercase tracking-wide text-[#93A27D]">
                        Điểm số
                      </p>
                      <p
                        className="mt-3 text-6xl text-[#6E7F58]"
                        style={{ fontFamily: "Blobbychug" }}
                      >
                        {student.score}
                      </p>
                    </div>

                    <div
                      className={`rounded-[28px] px-6 py-7 shadow-sm ${
                        student.passed
                          ? "border-2 border-[#AFC38C] bg-[#E5EECF]"
                          : "border-2 border-[#E2D7C6] bg-[#FFF3E7]"
                      }`}
                    >
                      <p className="text-sm font-bold uppercase tracking-wide text-[#93A27D]">
                        Kết quả
                      </p>
                      <p
                        className={`mt-4 text-3xl ${
                          student.passed ? "text-[#6E8E57]" : "text-[#9A7B68]"
                        }`}
                        style={{ fontFamily: "Blobbychug" }}
                      >
                        {student.passed ? "ĐỖ RỒI ✨" : "TRƯỢT MẤT RỒI 🌼"}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3">
                    <Link
                      href="/"
                      className="inline-block rounded-full bg-[#9FB177] px-8 py-3 text-[17px] font-bold text-white shadow-[0_8px_18px_rgba(154,177,122,0.24)] transition hover:-translate-y-0.5 hover:scale-[1.01] hover:opacity-95"
                      style={{
                        fontFamily:
                          '"Comic Sans MS", "Trebuchet MS", Arial, sans-serif',
                      }}
                    >
                      quay lại nha ✨
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}