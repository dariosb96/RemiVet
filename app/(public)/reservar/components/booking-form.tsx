
"use client";

import { useState, useTransition } from "react";

import {
  createPublicAppointment,
  type PublicAppointmentFormValues,
} from "../actions";

import { ServiceDTO } from "@/types/appointment";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  service: ServiceDTO;
  slot: Date;
  onSuccess?: (petName: string) => void;
}

export function BookingForm({
  service,
  slot,
  onSuccess,
}: Props) {
  const [pending, startTransition] = useTransition();

  const [error, setError] = useState<string | null>(null);

  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string>
  >({});

  const [pendingValues, setPendingValues] =
    useState<PublicAppointmentFormValues | null>(null);

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const values: PublicAppointmentFormValues = {
      ownerName: String(
        formData.get("ownerName") ?? ""
      ).trim(),

      phone: String(
        formData.get("phone") ?? ""
      ).trim(),

      email:
        String(formData.get("email") ?? "").trim() ||
        undefined,

      petName: String(
        formData.get("petName") ?? ""
      ).trim(),

      petSpecies: String(
        formData.get("petSpecies") ?? ""
      ).trim(),

      petAge:
        String(formData.get("petAge") ?? "").trim() ||
        undefined,

      notes: String(
        formData.get("notes") ?? ""
      ).trim(),

      serviceId: service.id,

      startAt: slot.toISOString(),
    };

    setError(null);
    setFieldErrors({});
    setPendingValues(values);
  }

  function confirmBooking() {
    if (!pendingValues) return;

    setError(null);
    setFieldErrors({});

    startTransition(async () => {
      const result = await createPublicAppointment(
        pendingValues
      );

      if (!result.success) {
        if ("errors" in result && result.errors) {
          const errors: Record<string, string> = {};

          for (const [field, messages] of Object.entries(
            result.errors
          )) {
            if (
              Array.isArray(messages) &&
              messages.length > 0
            ) {
              errors[field] = String(messages[0]);
            }
          }

          setFieldErrors(errors);

          setError(
            "Revisa los datos marcados en el formulario."
          );

          return;
        }

        setError(
          result.message ??
            "No fue posible reservar la cita."
        );

        return;
      }

      onSuccess?.(pendingValues.petName);
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative space-y-8 rounded-xl border bg-card p-6"
    >
      {/* TITULO */}

      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-pink-400">
          {pendingValues
            ? "Confirma tus datos"
            : "Completa tus datos"}
        </h2>
      </div>

      {/* ERRORES GENERALES */}

      {error && !pendingValues && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {/* PASO 1: FORMULARIO */}

      {!pendingValues ? (
        <>
          {/* DATOS DEL PROPIETARIO */}

          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="ownerName">
                Nombre del propietario
              </Label>

              <Input
                id="ownerName"
                name="ownerName"
                placeholder="Tu nombre"
                autoComplete="name"
                required
                aria-invalid={!!fieldErrors.ownerName}
              />

              {fieldErrors.ownerName && (
                <p className="text-sm text-destructive">
                  {fieldErrors.ownerName}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phone">
                Teléfono
              </Label>

              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="55 1234 5678"
                autoComplete="tel"
                required
                aria-invalid={!!fieldErrors.phone}
              />

              {fieldErrors.phone && (
                <p className="text-sm text-destructive">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">
                Correo electrónico (opcional)
              </Label>

              <Input
                id="email"
                name="email"
                type="email"
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                aria-invalid={!!fieldErrors.email}
              />

              {fieldErrors.email && (
                <p className="text-sm text-destructive">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          {/* DATOS DEL PACIENTE */}

          <div className="space-y-4">
            <h3 className="font-medium text-pink-400">
              Datos del paciente
            </h3>

            <div className="grid gap-2">
              <Label htmlFor="petName">
                Nombre del paciente
              </Label>

              <Input
                id="petName"
                name="petName"
                placeholder="Ej. Max"
                required
                aria-invalid={!!fieldErrors.petName}
              />

              {fieldErrors.petName && (
                <p className="text-sm text-destructive">
                  {fieldErrors.petName}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="petSpecies">
                Especie
              </Label>

              <Input
                id="petSpecies"
                name="petSpecies"
                placeholder="Ej. Perro"
                required
                aria-invalid={!!fieldErrors.petSpecies}
              />

              {fieldErrors.petSpecies && (
                <p className="text-sm text-destructive">
                  {fieldErrors.petSpecies}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="petAge">
                Edad
              </Label>

              <Input
                id="petAge"
                name="petAge"
                placeholder="Ej. 5 años"
                aria-invalid={!!fieldErrors.petAge}
              />

              {fieldErrors.petAge && (
                <p className="text-sm text-destructive">
                  {fieldErrors.petAge}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notes">
                Motivo de consulta
              </Label>

              <Textarea
                id="notes"
                name="notes"
                placeholder="Motivo de consulta o información adicional"
                rows={4}
                aria-invalid={!!fieldErrors.notes}
              />

              {fieldErrors.notes && (
                <p className="text-sm text-destructive">
                  {fieldErrors.notes}
                </p>
              )}
            </div>
          </div>

          {/* CONTINUAR */}

          <Button
            type="submit"
            className="w-full bg-pink-400 hover:bg-pink-200"
          >
            Continuar
          </Button>
        </>
      ) : (
        /* PASO 2: CONFIRMACION */

        <div className="space-y-5">

          {/* AVISO */}

          <div className="flex items-start gap-3">
            <span className="text-2xl">📢</span>

            <div>
              <h3 className="font-semibold text-pink-400">
                Importante: confirmación de tu cita
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Todas las citas requieren confirmación
                previa. Nuestra clínica se pondrá en
                contacto contigo con anticipación para
                confirmar tu asistencia.
              </p>
            </div>
          </div>



          {/* CONTACTO EDITABLE */}

          <div className="space-y-4 rounded-lg border bg-background p-4">
            <h4 className="text-sm font-semibold">
              Verifica tus datos de contacto
            </h4>

            <div className="grid gap-2">
              <Label htmlFor="confirm-phone">
                Teléfono
              </Label>

              <Input
                id="confirm-phone"
                type="tel"
                value={pendingValues.phone}
                onChange={(event) =>
                  setPendingValues((previous) =>
                    previous
                      ? {
                          ...previous,
                          phone: event.target.value,
                        }
                      : null
                  )
                }
                aria-invalid={!!fieldErrors.phone}
              />

              {fieldErrors.phone && (
                <p className="text-sm text-destructive">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="confirm-email">
                Correo electrónico (opcional)
              </Label>

              <Input
                id="confirm-email"
                type="email"
                value={pendingValues.email ?? ""}
                onChange={(event) =>
                  setPendingValues((previous) =>
                    previous
                      ? {
                          ...previous,
                          email:
                            event.target.value.trim() ||
                            undefined,
                        }
                      : null
                  )
                }
                aria-invalid={!!fieldErrors.email}
              />

              {fieldErrors.email && (
                <p className="text-sm text-destructive">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <p className="text-xs text-muted-foreground">
              Te contactaremos a traves de ese numero o correo para confirmar tu cita
            </p>
          </div>

          {/* ERROR */}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
            >
              {error}
            </div>
          )}

          {/* CONFIRMAR */}

          <Button
            type="button"
            onClick={confirmBooking}
            disabled={
              pending ||
              pendingValues.phone.trim().length < 10
            }
            className="w-full bg-pink-400 hover:bg-pink-300"
          >
            {pending
              ? "Confirmando cita..."
              : "Confirmar y agendar cita"}
          </Button>
        </div>
      )}
    </form>
  );
}
