import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, Sparkles, Zap, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  leaderFirstName: z.string().min(1, "الاسم الأول مطلوب"),
  leaderLastName: z.string().min(1, "اسم العائلة مطلوب"),
  teamName: z.string().min(1, "اسم الفريق مطلوب"),
  members: z
    .array(z.object({ name: z.string().min(1, "الاسم مطلوب"), skills: z.string().min(1, "المهارات مطلوبة") }))
    .length(5),
});

type FormValues = z.infer<typeof formSchema>;

const defaultValues: FormValues = {
  leaderFirstName: "",
  leaderLastName: "",
  teamName: "",
  members: Array.from({ length: 5 }, () => ({ name: "", skills: "" })),
};

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium mb-1.5 text-foreground/80">
      {children}
    </label>
  );
}

function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-md border border-input bg-background/50 px-3 py-2.5 text-sm text-right",
        "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60",
        "disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200",
        className
      )}
      {...props}
    />
  );
}

export default function Home() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues });

  const leaderFirst = watch("leaderFirstName");
  const leaderLast = watch("leaderLastName");

  useEffect(() => {
    const full = `${leaderFirst} ${leaderLast}`.trim();
    setValue("members.0.name", full, { shouldValidate: !!full });
  }, [leaderFirst, leaderLast, setValue]);

  const onSubmit = async (data: FormValues) => {
    setErrorMsg("");
    setIsPending(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "فشل التسجيل");
      setIsSuccess(true);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "حدث خطأ، حاول مجدداً");
    } finally {
      setIsPending(false);
    }
  };

  const inputClass = "bg-background/50 focus:ring-primary/50 text-right";

  if (isSuccess) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center p-6 bg-[hsl(var(--background))] relative overflow-hidden" dir="rtl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_70%)]" />
        <div className="relative z-10 max-w-md w-full bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl shadow-2xl p-12 text-center animate-in zoom-in-95 fade-in duration-500">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <CheckCircle2 className="w-10 h-10 text-[hsl(var(--primary))] relative z-10" />
          </div>
          <h2 className="text-3xl font-bold mb-3">تم التسجيل!</h2>
          <p className="text-[hsl(var(--muted-foreground))] text-lg mb-8">
            تم تسجيل فريقك بنجاح في آيديثون. استعدوا للابتكار!
          </p>
          <button
            onClick={() => { reset(defaultValues); setIsSuccess(false); }}
            className="border border-[hsl(var(--border))] rounded-md px-6 py-2.5 text-sm font-medium hover:bg-white/5 transition-colors"
          >
            تسجيل فريق آخر
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full pb-20 relative text-[hsl(var(--foreground))]" dir="rtl">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.12),transparent_60%)]" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 pt-16">
        {/* Header */}
        <header className="mb-14 text-center">
          <div className="flex justify-center mb-8">
            <img
              src="/logo.png"
              alt="شعار آيديثون"
              className="h-16 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">سجّل فريقك الآن</h1>
          <p className="text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
            انضم إلى تحدي الابتكار الأمثل. سجّل فريقك المكوّن من القائد و4 أعضاء وأحجز مكانك.
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
          {/* Section 1 */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-[hsl(var(--border))] pb-4">
              <div className="w-8 h-8 rounded-full bg-[hsl(var(--primary))]/20 flex items-center justify-center text-[hsl(var(--primary))] font-bold text-sm">١</div>
              <h2 className="text-2xl font-semibold">بيانات الفريق</h2>
            </div>

            <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <Label htmlFor="teamName">اسم الفريق</Label>
                <Input id="teamName" placeholder="مثال: فريق المبدعين" {...register("teamName")} />
                {errors.teamName && <p className="mt-1 text-xs text-red-400">{errors.teamName.message}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="leaderFirstName">الاسم الأول لقائد الفريق</Label>
                  <Input id="leaderFirstName" placeholder="الاسم الأول" {...register("leaderFirstName")} />
                  {errors.leaderFirstName && <p className="mt-1 text-xs text-red-400">{errors.leaderFirstName.message}</p>}
                </div>
                <div>
                  <Label htmlFor="leaderLastName">اسم العائلة لقائد الفريق</Label>
                  <Input id="leaderLastName" placeholder="اسم العائلة" {...register("leaderLastName")} />
                  {errors.leaderLastName && <p className="mt-1 text-xs text-red-400">{errors.leaderLastName.message}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-[hsl(var(--border))] pb-4">
              <div className="w-8 h-8 rounded-full bg-[hsl(var(--primary))]/20 flex items-center justify-center text-[hsl(var(--primary))] font-bold text-sm">٢</div>
              <h2 className="text-2xl font-semibold">أعضاء الفريق ومهاراتهم</h2>
            </div>

            <div className="space-y-4">
              {[0, 1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-6 hover:border-[hsl(var(--primary))]/30 transition-colors duration-300 shadow"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-6 h-6 rounded bg-[hsl(var(--muted))] flex items-center justify-center text-xs font-bold text-[hsl(var(--muted-foreground))]">
                      {index + 1}
                    </span>
                    <h3 className="font-semibold text-base">
                      {index === 0 ? "قائد الفريق" : `العضو ${index}`}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <Label>الاسم الكامل</Label>
                      <Input
                        placeholder={index === 0 ? "يُملأ تلقائياً من الأعلى" : "الاسم الكامل"}
                        disabled={index === 0}
                        {...register(`members.${index}.name`)}
                      />
                      {errors.members?.[index]?.name && (
                        <p className="mt-1 text-xs text-red-400">{errors.members[index]?.name?.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>المهارات والتخصص</Label>
                      <Input
                        placeholder="مثال: تصميم، برمجة، تسويق..."
                        {...register(`members.${index}.skills`)}
                      />
                      {errors.members?.[index]?.skills && (
                        <p className="mt-1 text-xs text-red-400">{errors.members[index]?.skills?.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="text-sm">{errorMsg}</span>
            </div>
          )}

          <div className="pt-4 flex justify-start">
            <button
              type="submit"
              disabled={isPending}
              className={cn(
                "flex items-center gap-2 px-10 py-4 rounded-xl text-lg font-semibold text-white transition-all duration-300",
                "bg-[hsl(var(--primary))] hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed",
                "shadow-[0_0_40px_-10px_hsl(var(--primary))] hover:shadow-[0_0_60px_-15px_hsl(var(--primary))]",
                "w-full md:w-auto"
              )}
            >
              {isPending ? (
                <>
                  <Loader2 className="ml-1 h-5 w-5 animate-spin" />
                  جارٍ الإرسال...
                </>
              ) : (
                <>
                  <Sparkles className="ml-1 h-5 w-5" />
                  إرسال التسجيل
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
