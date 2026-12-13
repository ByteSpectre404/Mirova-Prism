import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  BRAND,
  FINISHES,
  MODELS,
  type FinishId,
  type ModelId,
  type StorageOption,
} from '../../content/brand';
import { COUNTRIES, RESERVE_COPY } from '../../content/copy';
import { useCountdown } from '../../hooks/useCountdown';
import {
  formatLkr,
  getAvailableStorage,
  getPriceLkr,
  type DeviceConfiguration,
} from '../../lib/pricing';
import { generateReservationNumber, type ReservationRecord } from '../../lib/reservation';
import { validateReservationInput, type ValidationErrors } from '../../lib/validation';
import { TicketCard } from './TicketCard';
import styles from './Reserve.module.css';

interface ReserveProps {
  config: DeviceConfiguration;
  onChangeModel: (model: ModelId) => void;
  onChangeFinish: (finish: FinishId) => void;
  onChangeStorage: (storage: StorageOption) => void;
}

const LOCAL_RESERVATIONS_KEY = 'mirova_prism_local_reservations';

export function Reserve({
  config,
  onChangeModel,
  onChangeFinish,
  onChangeStorage,
}: ReserveProps) {
  const countdown = useCountdown(BRAND.launchDateIso);
  const headingId = useId();
  const nameId = useId();
  const emailId = useId();
  const countryInputId = useId();
  const countryListId = useId();
  const newsletterId = useId();
  const honeypotId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryQuery, setCountryQuery] = useState('Sri Lanka');
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [activeCountryIndex, setActiveCountryIndex] = useState(0);
  const [newsletter, setNewsletter] = useState(false);
  const [website, setWebsite] = useState('');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<ReservationRecord | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [reservationCount, setReservationCount] = useState<number | null>(null);

  const countryWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/reserve/count')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (!cancelled && data && typeof data.count === 'number') {
          setReservationCount(data.count);
        }
      })
      .catch(() => {
        // backend unavailable in static mode
      });
    return () => {
      cancelled = true;
    };
  }, [ticket]);

  useEffect(() => {
    const onOutsideClick = (event: PointerEvent) => {
      if (
        countryWrapperRef.current &&
        !countryWrapperRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener('pointerdown', onOutsideClick);
    return () => document.removeEventListener('pointerdown', onOutsideClick);
  }, []);

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    if (!q) return [...COUNTRIES];
    const matches = COUNTRIES.filter((c) => c.toLowerCase().includes(q));
    return matches.length > 0 ? matches : [...COUNTRIES];
  }, [countryQuery]);

  const availableStorage = getAvailableStorage(config.model);
  const totalPrice = getPriceLkr(config.model, config.storage);

  const saveLocalFallback = (payload: {
    name: string;
    country: string;
    model: ModelId;
    finish: FinishId;
    storage: StorageOption;
  }): ReservationRecord => {
    let existing: ReservationRecord[] = [];
    try {
      const raw = window.localStorage.getItem(LOCAL_RESERVATIONS_KEY);
      if (raw) existing = JSON.parse(raw) as ReservationRecord[];
    } catch {
      existing = [];
    }
    const seq = existing.length + 101;
    const record: ReservationRecord = {
      reservationNumber: generateReservationNumber(seq, payload.name),
      name: payload.name,
      model: payload.model,
      finish: payload.finish,
      storage: payload.storage,
      country: payload.country,
      createdAt: new Date().toISOString(),
      source: 'local',
    };
    try {
      window.localStorage.setItem(LOCAL_RESERVATIONS_KEY, JSON.stringify([...existing, record]));
    } catch {
      // storage quota exceeded
    }
    return record;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateReservationInput({
      name,
      email,
      country: countryQuery,
      model: config.model,
      finish: config.finish,
      storage: config.storage,
      newsletter,
      website,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.normalized),
      });

      if (response.ok) {
        const data = (await response.json()) as Omit<ReservationRecord, 'source'>;
        setFallbackNotice(null);
        setTicket({ ...data, source: 'server' });
        setSubmitting(false);
        return;
      }

      if (response.status === 400) {
        const errBody = (await response.json()) as {
          error?: string;
          errors?: ValidationErrors;
        };
        if (errBody.errors) setErrors(errBody.errors);
        setSubmitError(errBody.error ?? 'Check the highlighted fields and try again.');
        setSubmitting(false);
        return;
      }

      if (response.status === 429) {
        const errBody = (await response.json()) as { error?: string };
        setSubmitError(errBody.error ?? 'Too many attempts. Wait a minute and try again.');
        setSubmitting(false);
        return;
      }

      throw new Error('Server unavailable');
    } catch {
      const fallbackRecord = saveLocalFallback({
        name: validation.normalized.name,
        country: validation.normalized.country,
        model: validation.normalized.model,
        finish: validation.normalized.finish,
        storage: validation.normalized.storage,
      });
      setFallbackNotice(RESERVE_COPY.errors.serverFallback);
      setTicket(fallbackRecord);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reserve" className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <h2 id={headingId} className="type-headline">
            {RESERVE_COPY.title}
          </h2>
          <p className={`${styles.subtitle} type-body`}>{RESERVE_COPY.subtitle}</p>

          <div className={`${styles.countdownCard} squircle`}>
            <p className={styles.countdownLabel}>{RESERVE_COPY.countdownLabel}</p>
            <div className={styles.countdownGrid} aria-hidden="true">
              <div className={styles.countCell}>
                <span className={styles.countNum}>{String(countdown.days).padStart(2, '0')}</span>
                <span className={styles.countUnit}>Days</span>
              </div>
              <div className={styles.countCell}>
                <span className={styles.countNum}>{String(countdown.hours).padStart(2, '0')}</span>
                <span className={styles.countUnit}>Hours</span>
              </div>
              <div className={styles.countCell}>
                <span className={styles.countNum}>{String(countdown.minutes).padStart(2, '0')}</span>
                <span className={styles.countUnit}>Minutes</span>
              </div>
              <div className={styles.countCell}>
                <span className={styles.countNum}>{String(countdown.seconds).padStart(2, '0')}</span>
                <span className={styles.countUnit}>Seconds</span>
              </div>
            </div>
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {countdown.accessibleSummary}
            </p>
            <p className={styles.launchMeta}>
              Launch: {BRAND.launchDateFull}
              {reservationCount !== null && reservationCount > 0
                ? ` · ${reservationCount} ${reservationCount === 1 ? 'reservation' : 'reservations'} recorded`
                : ''}
            </p>
          </div>
        </div>

        <div className={styles.rightCol}>
          {ticket ? (
            <TicketCard
              record={ticket}
              fallbackNotice={fallbackNotice}
              onReset={() => {
                setTicket(null);
                setFallbackNotice(null);
              }}
            />
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={`${styles.configSummary} squircle`}>
                <div className={styles.configControls}>
                  <label className={styles.miniSelectLabel}>
                    <span>Model</span>
                    <select
                      value={config.model}
                      onChange={(e) => onChangeModel(e.target.value as ModelId)}
                      className={`${styles.miniSelect} squircle`}
                    >
                      {(Object.keys(MODELS) as ModelId[]).map((id) => (
                        <option key={id} value={id}>
                          {MODELS[id].name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={styles.miniSelectLabel}>
                    <span>Finish</span>
                    <select
                      value={config.finish}
                      onChange={(e) => onChangeFinish(e.target.value as FinishId)}
                      className={`${styles.miniSelect} squircle`}
                    >
                      {FINISHES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={styles.miniSelectLabel}>
                    <span>Storage</span>
                    <select
                      value={config.storage}
                      onChange={(e) => onChangeStorage(e.target.value as StorageOption)}
                      className={`${styles.miniSelect} squircle`}
                    >
                      {availableStorage.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <p className={styles.configPrice} aria-live="polite">
                  {formatLkr(totalPrice)}
                </p>
              </div>

              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor={honeypotId}>Website</label>
                <input
                  id={honeypotId}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor={nameId} className={styles.label}>
                  {RESERVE_COPY.formNameLabel}
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${nameId}-err` : undefined}
                  className={`${styles.input} squircle`}
                />
                {errors.name && (
                  <p id={`${nameId}-err`} className={styles.errorText} role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor={emailId} className={styles.label}>
                  {RESERVE_COPY.formEmailLabel}
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${emailId}-err` : undefined}
                  className={`${styles.input} squircle`}
                />
                {errors.email && (
                  <p id={`${emailId}-err`} className={styles.errorText} role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={styles.fieldGroup} ref={countryWrapperRef}>
                <label htmlFor={countryInputId} className={styles.label}>
                  {RESERVE_COPY.formCountryLabel}
                </label>
                <div className={styles.comboboxWrap}>
                  <input
                    id={countryInputId}
                    type="text"
                    role="combobox"
                    aria-expanded={countryDropdownOpen}
                    aria-controls={countryListId}
                    aria-autocomplete="list"
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? `${countryInputId}-err` : undefined}
                    value={countryQuery}
                    onFocus={() => setCountryDropdownOpen(true)}
                    onChange={(e) => {
                      setCountryQuery(e.target.value);
                      setCountryDropdownOpen(true);
                      setActiveCountryIndex(0);
                      if (errors.country) setErrors((prev) => ({ ...prev, country: undefined }));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setCountryDropdownOpen(true);
                        setActiveCountryIndex((i) => Math.min(filteredCountries.length - 1, i + 1));
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        setActiveCountryIndex((i) => Math.max(0, i - 1));
                      } else if (e.key === 'Enter' && countryDropdownOpen) {
                        const chosen = filteredCountries[activeCountryIndex];
                        if (chosen) {
                          e.preventDefault();
                          setCountryQuery(chosen);
                          setCountryDropdownOpen(false);
                        }
                      } else if (e.key === 'Escape') {
                        setCountryDropdownOpen(false);
                      }
                    }}
                    className={`${styles.input} squircle`}
                  />

                  {countryDropdownOpen && (
                    <ul
                      id={countryListId}
                      role="listbox"
                      aria-label={RESERVE_COPY.formCountryLabel}
                      className={`${styles.listbox} squircle`}
                    >
                      {filteredCountries.map((country, idx) => (
                        <li
                          key={country}
                          role="option"
                          aria-selected={country === countryQuery}
                          className={`${styles.option} ${
                            idx === activeCountryIndex ? styles.optionActive : ''
                          }`}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setCountryQuery(country);
                            setCountryDropdownOpen(false);
                            if (errors.country) {
                              setErrors((prev) => ({ ...prev, country: undefined }));
                            }
                          }}
                          onClick={() => {
                            setCountryQuery(country);
                            setCountryDropdownOpen(false);
                            if (errors.country) {
                              setErrors((prev) => ({ ...prev, country: undefined }));
                            }
                          }}
                        >
                          {country}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {errors.country && (
                  <p id={`${countryInputId}-err`} className={styles.errorText} role="alert">
                    {errors.country}
                  </p>
                )}
              </div>

              <label htmlFor={newsletterId} className={styles.checkboxRow}>
                <input
                  id={newsletterId}
                  type="checkbox"
                  checked={newsletter}
                  onChange={(e) => setNewsletter(e.target.checked)}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxLabel}>{RESERVE_COPY.formNewsletterLabel}</span>
              </label>

              {submitError && (
                <p className={styles.errorText} role="alert">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`${styles.primarySubmit} squircle`}
              >
                {submitting ? RESERVE_COPY.submittingLabel : RESERVE_COPY.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
