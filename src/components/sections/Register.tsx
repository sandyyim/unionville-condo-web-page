"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { site } from "@/content/site";
import {
  buyerTypes,
  leadFormSchema,
  visitSlots,
  type LeadFormValues,
} from "@/lib/validation";
import styles from "./Register.module.css";

const buyerLabels: Record<(typeof buyerTypes)[number], string> = {
  end_user: "End User (personal Use)",
  investor: "An Investor",
  realtor: "A Realtor",
};

const points = [
  "First look at floor plans and pricing",
  "Priority suite selection before public launch",
  "One-, two- and three-bedroom suites",
  "Updates as releases are announced",
  "No obligation to purchase",
];

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

function isoFromParts(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function currentIso() {
  const now = new Date();
  return isoFromParts(now.getFullYear(), now.getMonth(), now.getDate());
}

function isPastDay(todayIso: string, year: number, month: number, day: number) {
  if (!todayIso) return false;
  return isoFromParts(year, month, day) < todayIso;
}

function monthLabel(year: number, month: number) {
  return new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function dateLabel(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function slotMinutes(label: string) {
  const [time, meridiem] = label.split(" ");
  const [hourText, minuteText] = time.split(":");
  let hour = Number(hourText);
  const minute = Number(minuteText);
  if (meridiem === "PM" && hour !== 12) hour += 12;
  if (meridiem === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
}

function slotsFor(iso: string, todayIso: string) {
  if (!todayIso || iso !== todayIso) return [...visitSlots];
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  return visitSlots.filter((slot) => slotMinutes(slot) > minutes);
}

export function Register() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const todayIso = useSyncExternalStore(
    () => () => {},
    currentIso,
    () => "",
  );
  const today = todayIso
    ? {
        year: Number(todayIso.slice(0, 4)),
        month: Number(todayIso.slice(5, 7)) - 1,
      }
    : null;
  const [cursor, setCursor] = useState<{ year: number; month: number } | null>(
    null,
  );
  const view = cursor ?? today;
  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    control,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      buyerType: "end_user",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      brokerage: "",
      preferredVisitDate: "",
      website: "",
    },
  });

  useEffect(() => {
    if (window.location.hash === "#register") {
      setFocus("firstName");
    }
  }, [setFocus]);

  const buyerType = useWatch({ control, name: "buyerType" });
  const visitDate = useWatch({ control, name: "preferredVisitDate" });
  const visitTime = useWatch({ control, name: "preferredVisitTime" });
  const slots = visitDate ? slotsFor(visitDate, todayIso) : [];

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const params = new URLSearchParams(window.location.search);
    const payload = {
      ...values,
      brokerage: values.buyerType === "realtor" ? values.brokerage : undefined,
      pageUrl: window.location.href,
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
    };

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setSubmitError("Something went wrong. Please try again.");
      return;
    }

    setSubmitted(true);
    if (typeof window !== "undefined" && "dataLayer" in window) {
      (window as Window & { dataLayer?: unknown[] }).dataLayer?.push({
        event: "generate_lead",
      });
    }
  });

  const chooseDate = (iso: string) => {
    setValue("preferredVisitDate", iso, { shouldValidate: true });
    setValue("preferredVisitTime", "" as LeadFormValues["preferredVisitTime"]);
    clearErrors("preferredVisitTime");
  };

  const shiftMonth = (delta: number) => {
    setCursor((current) => {
      const base = current ?? today;
      if (!base) return current;
      const next = new Date(base.year, base.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const firstWeekday = view
    ? new Date(view.year, view.month, 1).getDay()
    : 0;
  const daysInMonth = view
    ? new Date(view.year, view.month + 1, 0).getDate()
    : 0;
  const cells: Array<number | null> = view
    ? [
        ...Array.from({ length: firstWeekday }, () => null),
        ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
      ]
    : [];
  const atCurrentMonth =
    !view ||
    !today ||
    (view.year === today.year && view.month === today.month);

  return (
    <section id="register" className={`pad sectionDark ${styles.section}`}>
      <div className={`wrap ${styles.row}`}>
        <div>
          <span className={styles.eyebrow}>Registration open</span>
          <h2 className={styles.title}>Be among the first.</h2>
          <p className={styles.lede}>
            Register to receive suite news and upcoming release information.
          </p>
          <ul className={styles.points}>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className={styles.badge}>Registration is open</p>
        </div>

        <div className={styles.card}>
          {submitted ? (
            <>
              <h3 className={styles.cardTitle}>Appointment request received</h3>
              <p className={styles.cardLead}>
                Thank you. A team member will follow up using your preferred
                contact details.
              </p>
            </>
          ) : (
            <>
              <h3 className={styles.cardTitle}>Book your appointment</h3>
              <p className={styles.cardLead}>
                Choose a time to visit. We’ll share community news, floor plans
                and upcoming release information.
              </p>
              <form className={styles.form} onSubmit={onSubmit} noValidate>
                <div className={styles.nameRow}>
                  <label className={styles.field}>
                    <span>First name</span>
                    <input {...register("firstName")} autoComplete="given-name" />
                    {errors.firstName ? (
                      <em className={styles.error}>{errors.firstName.message}</em>
                    ) : null}
                  </label>
                  <label className={styles.field}>
                    <span>Last name</span>
                    <input {...register("lastName")} autoComplete="family-name" />
                    {errors.lastName ? (
                      <em className={styles.error}>{errors.lastName.message}</em>
                    ) : null}
                  </label>
                </div>
                <label className={styles.field}>
                  <span>Email address</span>
                  <input
                    {...register("email")}
                    type="email"
                    autoComplete="email"
                  />
                  {errors.email ? (
                    <em className={styles.error}>{errors.email.message}</em>
                  ) : null}
                </label>
                <label className={styles.field}>
                  <span>Phone number</span>
                  <input {...register("phone")} type="tel" autoComplete="tel" />
                  {errors.phone ? (
                    <em className={styles.error}>{errors.phone.message}</em>
                  ) : null}
                </label>

                <fieldset className={styles.who}>
                  <legend>I am…</legend>
                  <div className={styles.pills}>
                    {buyerTypes.map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={
                          buyerType === value
                            ? `${styles.pill} ${styles.pillOn}`
                            : styles.pill
                        }
                        aria-pressed={buyerType === value}
                        onClick={() =>
                          setValue("buyerType", value, { shouldValidate: true })
                        }
                      >
                        {buyerLabels[value]}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <input type="hidden" {...register("buyerType")} />

                {buyerType === "realtor" ? (
                  <label className={styles.field}>
                    <span>Brokerage name</span>
                    <input
                      {...register("brokerage")}
                      autoComplete="organization"
                      placeholder="Your brokerage"
                    />
                    {errors.brokerage ? (
                      <em className={styles.error}>{errors.brokerage.message}</em>
                    ) : null}
                  </label>
                ) : null}

                <div className={styles.calendar}>
                  <div className={styles.calLabel}>
                    <span>Preferred visit date & time</span>
                    <span>Select a date, then a time</span>
                  </div>
                  <div className={styles.calHead}>
                    <button
                      type="button"
                      className={styles.nav}
                      aria-label="Previous month"
                      disabled={atCurrentMonth}
                      onClick={() => shiftMonth(-1)}
                    >
                      ‹
                    </button>
                    <strong>
                      {view ? monthLabel(view.year, view.month) : ""}
                    </strong>
                    <button
                      type="button"
                      className={styles.nav}
                      aria-label="Next month"
                      onClick={() => shiftMonth(1)}
                    >
                      ›
                    </button>
                  </div>
                  <div className={styles.week}>
                    {weekdays.map((day, index) => (
                      <span key={`${day}-${index}`}>{day}</span>
                    ))}
                  </div>
                  <div className={styles.days}>
                    {cells.map((day, index) =>
                      day === null ? (
                        <span key={`empty-${index}`} />
                      ) : (
                        <button
                          key={day}
                          type="button"
                          className={
                            view &&
                            visitDate === isoFromParts(view.year, view.month, day)
                              ? `${styles.day} ${styles.dayOn}`
                              : styles.day
                          }
                          disabled={
                            !view || isPastDay(todayIso, view.year, view.month, day)
                          }
                          onClick={() =>
                            view &&
                            chooseDate(isoFromParts(view.year, view.month, day))
                          }
                        >
                          {day}
                        </button>
                      ),
                    )}
                  </div>
                  <input type="hidden" {...register("preferredVisitDate")} />
                  <input type="hidden" {...register("preferredVisitTime")} />
                  {visitDate ? (
                    <>
                      <p className={styles.chosen}>{dateLabel(visitDate)}</p>
                      {slots.length > 0 ? (
                        <div className={styles.times}>
                          {slots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              className={
                                visitTime === slot
                                  ? `${styles.time} ${styles.timeOn}`
                                  : styles.time
                              }
                              aria-pressed={visitTime === slot}
                              onClick={() =>
                                setValue("preferredVisitTime", slot, {
                                  shouldValidate: true,
                                })
                              }
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className={styles.hint}>
                          No times left on this date. Please choose another day.
                        </p>
                      )}
                    </>
                  ) : null}
                  {!visitDate || !visitTime ? (
                    <p className={styles.hint}>
                      {errors.preferredVisitDate?.message ||
                        errors.preferredVisitTime?.message ||
                        (visitDate
                          ? "Date selected. Please choose a time."
                          : "Please select an available date from the calendar.")}
                    </p>
                  ) : null}
                </div>

                {submitError ? <p className={styles.error}>{submitError}</p> : null}

                <button
                  type="submit"
                  className={styles.submit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending…" : "Book my appointment"}
                </button>

                <label className={styles.legal}>
                  <input type="checkbox" {...register("consent")} />
                  <span>
                    By registering you agree to be contacted about {site.name}.
                    Your information is handled according to applicable privacy
                    laws.
                  </span>
                </label>
                {errors.consent ? (
                  <em className={styles.error}>{errors.consent.message}</em>
                ) : null}

                <input
                  {...register("website")}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  className="srOnly"
                  aria-hidden
                />
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
