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
import { Camera, MessageCircle, ShieldCheck } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

const sellCarSchema = z.object({
  fullName: z.string().min(2, "minChars"),
  phone: z
    .string()
    .min(8, "invalidPhone")
    .regex(/^[+\d\s()-]+$/, "invalidPhone"),
  make: z.string().min(1, "required"),
  model: z.string().min(1, "required"),
  year: z
    .string()
    .min(1, "required")
    .refine((v) => {
      const n = Number(v);
      return Number.isInteger(n) && n >= 1980 && n <= CURRENT_YEAR + 1;
    }, "invalidYear"),
  condition: z.string().min(1, "required"),
  location: z.string().min(1, "required"),
  notes: z.string().optional(),
});

type SellCarFormValues = z.infer<typeof sellCarSchema>;

export function SellCarForm() {
  const { t, lang } = useLanguage();
  const { toast } = useToast();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<SellCarFormValues>({
    resolver: zodResolver(sellCarSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      make: "",
      model: "",
      year: "",
      condition: "",
      location: "",
      notes: "",
    },
  });

  const conditionValue = watch("condition");

  const conditions = [
    { value: "accident", label: t.forms.conditionAccident },
    { value: "engine", label: t.forms.conditionEngine },
    { value: "transmission", label: t.forms.conditionTransmission },
    { value: "flood", label: t.forms.conditionFlood },
    { value: "old", label: t.forms.conditionOld },
    { value: "other", label: t.forms.conditionOther },
  ];

  const onPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
    } else {
      setPhotoPreview(null);
    }
  };

  const getErrorMessage = (key?: string) => {
    if (!key) return undefined;
    if (key === "minChars") return t.forms.minChars.replace("{n}", "2");
    if (key === "required") return t.forms.required;
    if (key === "invalidPhone") return t.forms.invalidPhone;
    if (key === "invalidYear") return t.forms.invalidYear;
    return undefined;
  };

  const onSubmit = (data: SellCarFormValues) => {
    setSubmitting(true);
    const conditionLabel =
      conditions.find((c) => c.value === data.condition)?.label ?? data.condition;
    const message = whatsappMessages.sellCar(lang, {
      name: data.fullName,
      phone: data.phone,
      make: data.make,
      model: data.model,
      year: data.year,
      condition: conditionLabel,
      location: data.location,
      notes: data.notes,
    });
    openWhatsApp(message);
    toast({
      title: t.sellCar.successMessage,
      description: t.sellCar.privacyNote,
    });
    setSubmitting(false);
    reset();
    setPhotoPreview(null);
  };

  const inputClass =
    "border-gray-light focus:border-brand focus:ring-brand/20 h-11 bg-white";
  const labelClass = "text-sm font-semibold text-ink";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="fullName" className={labelClass}>
            {t.forms.fullName}
          </Label>
          <Input
            id="fullName"
            placeholder={t.forms.fullNamePlaceholder}
            className={inputClass}
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          {errors.fullName && (
            <span className="text-xs text-destructive">{getErrorMessage(errors.fullName.message)}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone" className={labelClass}>
            {t.forms.phone}
          </Label>
          <Input
            id="phone"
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="make" className={labelClass}>
            {t.forms.carMake}
          </Label>
          <Input
            id="make"
            placeholder={t.forms.carMakePlaceholder}
            className={inputClass}
            aria-invalid={!!errors.make}
            {...register("make")}
          />
          {errors.make && (
            <span className="text-xs text-destructive">{getErrorMessage(errors.make.message)}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="model" className={labelClass}>
            {t.forms.carModel}
          </Label>
          <Input
            id="model"
            placeholder={t.forms.carModelPlaceholder}
            className={inputClass}
            aria-invalid={!!errors.model}
            {...register("model")}
          />
          {errors.model && (
            <span className="text-xs text-destructive">{getErrorMessage(errors.model.message)}</span>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="year" className={labelClass}>
            {t.forms.year}
          </Label>
          <Input
            id="year"
            placeholder={t.forms.yearPlaceholder}
            className={inputClass}
            aria-invalid={!!errors.year}
            inputMode="numeric"
            {...register("year")}
          />
          {errors.year && (
            <span className="text-xs text-destructive">{getErrorMessage(errors.year.message)}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="location" className={labelClass}>
            {t.forms.location}
          </Label>
          <Input
            id="location"
            placeholder={t.forms.locationPlaceholder}
            className={inputClass}
            aria-invalid={!!errors.location}
            {...register("location")}
          />
          {errors.location && (
            <span className="text-xs text-destructive">{getErrorMessage(errors.location.message)}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="condition" className={labelClass}>
          {t.forms.vehicleCondition}
        </Label>
        <Select
          value={conditionValue}
          onValueChange={(v) => setValue("condition", v, { shouldValidate: true })}
        >
          <SelectTrigger
            id="condition"
            className="h-11 w-full border-gray-light bg-white focus:border-brand"
            aria-invalid={!!errors.condition}
          >
            <SelectValue placeholder={t.forms.conditionSelect} />
          </SelectTrigger>
          <SelectContent>
            {conditions.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.condition && (
          <span className="text-xs text-destructive">{getErrorMessage(errors.condition.message)}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="notes" className={labelClass}>
          {t.forms.additionalDetails}
        </Label>
        <Textarea
          id="notes"
          placeholder={t.forms.additionalPlaceholder}
          className="border-gray-light bg-white focus:border-brand min-h-24"
          {...register("notes")}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="photo" className={labelClass}>
          {t.forms.photoUpload}
        </Label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label
            htmlFor="photo"
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed border-gray-light bg-soft px-4 text-sm font-semibold text-body transition-colors hover:border-brand hover:text-brand"
          >
            <Camera className="size-4 rtl-flip" aria-hidden />
            <span>{t.forms.photoUpload}</span>
          </label>
          <input
            id="photo"
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={onPhotoChange}
          />
          {photoPreview && (
            <div className="relative h-16 w-24 overflow-hidden rounded-md border border-gray-light">
              <img
                src={photoPreview}
                alt="Vehicle photo preview"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
        <span className="flex items-center gap-1.5 text-xs text-body">
          <ShieldCheck className="size-3.5 text-success" aria-hidden />
          {t.forms.photoHint}
        </span>
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <BrandButton type="submit" variant="yellow" size="lg" disabled={submitting} className="w-full">
          <MessageCircle className="size-4 rtl-flip" aria-hidden />
          {submitting ? t.forms.submitting : t.forms.submitCta}
        </BrandButton>
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-body">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
          {t.sellCar.privacyNote}
        </p>
      </div>
    </form>
  );
}
