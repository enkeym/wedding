"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion, AnimatePresence } from "framer-motion"
import { PartyPopper, HeartCrack, Heart } from "lucide-react"
import { rsvpSchema, type RSVPFormData } from "@/lib/schema"
import { formatPhoneMask } from "@/lib/utils"
import { DIETARY_OPTIONS } from "@/lib/constants"
import ConfettiEffect from "@/components/ui/ConfettiEffect"
import GoldDivider from "@/components/ui/GoldDivider"
import SectionDecorations from "@/components/ui/SectionDecorations"

type SubmitStatus = "idle" | "loading" | "success-yes" | "success-no" | "error"

export default function RSVPSection() {
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [showConfetti, setShowConfetti] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<RSVPFormData>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      dietary: [],
      guestCount: 1
    }
  })

  const attending = watch("attending")
  const hasChildren = watch("hasChildren")

  const onSubmit = async (data: RSVPFormData) => {
    setStatus("loading")
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error("Failed")
      if (data.attending === "yes") {
        setShowConfetti(true)
        setStatus("success-yes")
      } else {
        setStatus("success-no")
      }
    } catch {
      setStatus("error")
    }
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = formatPhoneMask(e.target.value)
    setValue("phone", masked, { shouldValidate: true })
  }

  const inputClasses =
    "w-full px-4 py-3 bg-leaf/30 border border-sage/30 rounded-lg font-body text-cream placeholder:text-gold-light/50 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
  const labelClasses = "block text-base font-body text-gold-light mb-1.5"
  const errorClasses = "text-rose text-xs mt-1 font-body"

  const conditionalFieldVariants = {
    hidden: { height: 0, opacity: 0, marginTop: 0 },
    visible: { height: "auto", opacity: 1, marginTop: 16 }
  }

  if (status === "success-yes" || status === "success-no") {
    return (
      <section className="py-20 md:py-32 px-6 relative overflow-hidden">
        <SectionDecorations variant="c" />
        <div className="max-w-xl mx-auto text-center relative z-1">
          <ConfettiEffect active={showConfetti} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            {status === "success-yes" ? (
              <>
                <div className="flex justify-center gap-2 mb-4">
                  <PartyPopper className="text-gold" size={32} />
                </div>
                <h2 className="font-heading text-4xl md:text-5xl text-cream mb-4">
                  Ура!
                </h2>
                <p className="text-gold-light font-body text-lg">
                  Мы так рады, что Вы будете с нами!
                </p>
              </>
            ) : (
              <>
                <div className="flex justify-center mb-4">
                  <HeartCrack className="text-rose" size={32} />
                </div>
                <h2 className="font-heading text-4xl md:text-5xl text-cream mb-4">
                  Нам будет Вас не хватать
                </h2>
                <p className="text-gold-light font-body text-lg">
                  Мы обязательно поделимся с Вами фотографиями!
                </p>
              </>
            )}
          </motion.div>
          <GoldDivider className="mt-12" />
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-32 px-6 relative overflow-hidden">
      <SectionDecorations variant="c" />
      <div className="max-w-xl mx-auto relative z-1">
        <motion.h2
          className="font-heading text-4xl md:text-6xl text-cream text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: "easeOut" }}
        >
          Ждём Вашего ответа
        </motion.h2>

        <motion.p
          className="text-center text-gold-light font-body text-base md:text-lg mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Пожалуйста, подтвердите своё присутствие, заполнив форму ниже. Это
          поможет нам подготовить всё наилучшим образом для каждого гостя.
        </motion.p>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <label className={labelClasses}>Ваше имя *</label>
              <input
                {...register("firstName")}
                className={inputClasses}
                placeholder="Имя"
              />
              {errors.firstName && (
                <p className={errorClasses}>{errors.firstName.message}</p>
              )}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <label className={labelClasses}>Ваша фамилия *</label>
              <input
                {...register("lastName")}
                className={inputClasses}
                placeholder="Фамилия"
              />
              {errors.lastName && (
                <p className={errorClasses}>{errors.lastName.message}</p>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <label className={labelClasses}>Телефон *</label>
            <input
              {...register("phone")}
              onChange={handlePhoneChange}
              className={inputClasses}
              placeholder="+7 (___) ___-__-__"
              type="tel"
            />
            {errors.phone && (
              <p className={errorClasses}>{errors.phone.message}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            <label className={labelClasses}>Вы сможете присутствовать? *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  attending === "yes"
                    ? "border-sage bg-sage/15"
                    : "border-sage/20 bg-leaf/20 hover:border-sage/40"
                }`}
              >
                <input
                  type="radio"
                  value="yes"
                  {...register("attending")}
                  className="accent-sage"
                />
                <span className="font-body text-sm text-cream">
                  Да, с радостью буду!
                </span>
              </label>
              <label
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  attending === "no"
                    ? "border-rose bg-rose/15"
                    : "border-sage/20 bg-leaf/20 hover:border-sage/40"
                }`}
              >
                <input
                  type="radio"
                  value="no"
                  {...register("attending")}
                  className="accent-rose"
                />
                <span className="font-body text-sm text-cream">
                  К сожалению, не смогу
                </span>
              </label>
            </div>
            {errors.attending && (
              <p className={errorClasses}>{errors.attending.message}</p>
            )}
          </motion.div>

          <AnimatePresence>
            {attending === "yes" && (
              <motion.div
                className="space-y-5 overflow-hidden"
                variants={conditionalFieldVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div>
                  <label className={labelClasses}>
                    Сколько Вас будет? (включая Вас)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    {...register("guestCount", { valueAsNumber: true })}
                    className={`${inputClasses} max-w-32`}
                  />
                  {errors.guestCount && (
                    <p className={errorClasses}>{errors.guestCount.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClasses}>Особенности питания</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {DIETARY_OPTIONS.map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-2 p-2 rounded-lg border border-sage/20 bg-leaf/20 hover:border-sage/40 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          value={option}
                          {...register("dietary")}
                          className="accent-sage"
                        />
                        <span className="text-xs font-body text-cream">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelClasses}>Будете ли Вы с детьми?</label>
                  <div className="flex gap-3">
                    <label className="flex items-center gap-2 p-2 px-4 rounded-lg border border-sage/20 bg-leaf/20 hover:border-sage/40 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        value="yes"
                        {...register("hasChildren")}
                        className="accent-sage"
                      />
                      <span className="text-sm font-body text-cream">Да</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 px-4 rounded-lg border border-sage/20 bg-leaf/20 hover:border-sage/40 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        value="no"
                        {...register("hasChildren")}
                        className="accent-sage"
                      />
                      <span className="text-sm font-body text-cream">Нет</span>
                    </label>
                  </div>
                </div>

                <AnimatePresence>
                  {hasChildren === "yes" && (
                    <motion.div
                      variants={conditionalFieldVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      transition={{ duration: 0.3 }}
                    >
                      <label className={labelClasses}>Сколько детей?</label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        {...register("childrenCount", { valueAsNumber: true })}
                        className={`${inputClasses} max-w-32`}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className={labelClasses}>Нужен ли Вам трансфер?</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label className="flex items-center gap-2 p-2 px-4 rounded-lg border border-sage/20 bg-leaf/20 hover:border-sage/40 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        value="yes"
                        {...register("needsTransfer")}
                        className="accent-sage"
                      />
                      <span className="text-sm font-body text-cream">
                        Да, от метро
                      </span>
                    </label>
                    <label className="flex items-center gap-2 p-2 px-4 rounded-lg border border-sage/20 bg-leaf/20 hover:border-sage/40 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        value="no"
                        {...register("needsTransfer")}
                        className="accent-sage"
                      />
                      <span className="text-sm font-body text-cream">
                        Нет, приеду сам(а)
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className={labelClasses}>
                    Ваши пожелания или вопросы
                  </label>
                  <textarea
                    {...register("wishes")}
                    className={`${inputClasses} min-h-24 resize-none`}
                    placeholder="Напишите нам..."
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3.5 bg-sage text-cream font-body font-medium rounded-lg hover:bg-sage/80 transition-colors disabled:opacity-60"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {status === "loading" ? (
              <motion.span
                className="inline-block w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            ) : (
              <span className="inline-flex items-center gap-2">
                Отправить ответ
                <Heart size={16} fill="currentColor" />
              </span>
            )}
          </motion.button>

          {status === "error" && (
            <motion.p
              className="text-rose text-sm text-center font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Произошла ошибка. Пожалуйста, попробуйте ещё раз.
            </motion.p>
          )}
        </motion.form>

        <GoldDivider className="mt-16" />
      </div>
    </section>
  )
}
