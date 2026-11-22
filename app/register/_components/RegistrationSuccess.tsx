import { CheckCircle2 } from "lucide-react";

export function RegistrationSuccess({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-white p-10 text-center shadow-clinical-lg md:p-16">
      <CheckCircle2 className="size-16 text-secondary" aria-hidden />
      <h2 className="mt-6 text-2xl font-semibold text-primary">{title}</h2>
      <p className="mt-3 max-w-xl text-on-surface-variant">{message}</p>
    </div>
  );
}
