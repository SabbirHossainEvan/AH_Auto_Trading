"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLanguage } from "@/i18n/useLanguage";
import { useToast } from "@/hooks/use-toast";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BrandButton } from "@/components/common/BrandButton";
import { MessageCircle, ShieldCheck } from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().min(2, "minChars"),
  phone: z
    .string()
    .min(8, "invalidPhone")
    .regex(/^[+\d\s()-]+$/, "invalidPhone"),
  serviceType: z.string().min(1, "required"),
  message: z.string().min(10, "minChars"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const { t, lang } = useLanguage();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      serviceType: "",
      message: "",
    },
  });

  const serviceValue = watch("serviceType");

  const services = [
    { value: "buy-damaged", label: t.forms.serviceBuyDamaged },
    { value: "buy-repaired", label: t.forms.serviceBuyRepaired },
    { value: "parts", label: t.forms.serviceParts },
    { value: "general", label: t.forms.serviceGeneral },
  ];

  const getErrorMessage = (key?: string) => {
    if (!key) return undefined;
    if (key === "minChars") {
      // Heuristic: phone/fullName messages use min 2, message uses min 10.
      // We don't know which field here without context, so render generic.
      return t.forms.minChars.replace("{n}", "10");
    }
    if (key === "required") return t.forms.required;
    if (key === "invalidPhone") return t.forms.invalidPhone;
    return undefined;
  };

  const onSubmit = (data: ContactFormValues) => {
    setSubmitting(true);
    const serviceLabel =
      services.find((s) => s.value === data.serviceType)?.label ?? data.serviceType;
    const message = whatsappMessages.contact(lang, {
      name: data.fullName,
      phone: data.phone,
      serviceType: serviceLabel,
      message: data.message,
    });
    openWhatsApp(message);
    toast({
      title: t.forms.successToast,
      description: t.sellCar.privacyNote,
    });
    setSubmitting(false);
    reset();
  };

  const inputClass = "border-gray-light focus:border-brand focus:ring-brand/20 h-11 bg-white";
  const labelClass = "text-sm font-semibold text-ink";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-fullName" className={labelClass}>
            {t.forms.fullName}
          </Label>
          <Input
            id="c-fullName"
            placeholder={t.forms.fullNamePlaceholder}
            className={inputClass}
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          {errors.fullName && (
            <span className="text-xs text-destructive">
              {errors.fullName.message === "minChars"
                ? t.forms.minChars.replace("{n}", "2")
                : getErrorMessage(errors.fullName.message)}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-phone" className={labelClass}>
            {t.forms.phone}
          </Label>
          <Input
            id="c-phone"
            placeholder={t.forms.phonePlaceholder}
            className={inputClass}
            aria-invalid={!!errors.phone}
            inputMode="tel"
            {...register("phone")}
          />
          {errors.phone && (
            <span className="text-xs text-destructive">{getErrorMessage(errors.phone.message)}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-serviceType" className={labelClass}>
          {t.forms.serviceType}
        </Label>
        <Select
          value={serviceValue}
          onValueChange={(v) => setValue("serviceType", v, { shouldValidate: true })}
        >
          <SelectTrigger
            id="c-serviceType"
            className="h-11 w-full border-gray-light bg-white focus:border-brand"
            aria-invalid={!!errors.serviceType}
          >
            <SelectValue placeholder={t.forms.selectService} />
          </SelectTrigger>
          <SelectContent>
            {services.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.serviceType && (
          <span className="text-xs text-destructive">{getErrorMessage(errors.serviceType.message)}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-message" className={labelClass}>
          {t.forms.message}
        </Label>
        <Textarea
          id="c-message"
          placeholder={t.forms.messagePlaceholder}
          className="border-gray-light bg-white focus:border-brand min-h-28"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <span className="text-xs text-destructive">{getErrorMessage(errors.message.message)}</span>
        )}
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <BrandButton type="submit" variant="yellow" size="lg" disabled={submitting} className="w-full">
          <MessageCircle className="size-4 rtl-flip" aria-hidden />
          {submitting ? t.forms.submitting : t.forms.sendWhatsapp}
        </BrandButton>
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-body">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
          {t.sellCar.privacyNote}
        </p>
      </div>
    </form>
  );
}
