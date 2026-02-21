export enum PaymentStatus {
  /** Carga manual: esperando aprobación del SUPER_ADMIN */
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  /** Pasarela: esperando respuesta del procesador (ej. Stripe) */
  PENDING = 'PENDING',
  /** Carga manual: aprobado por admin, membresía activada */
  APPROVED = 'APPROVED',
  /** Carga manual: rechazado por admin */
  REJECTED = 'REJECTED',
  /** Pasarela: pago confirmado por procesador, membresía activada */
  COMPLETED = 'COMPLETED',
  /** Pasarela: pago fallido */
  FAILED = 'FAILED',
  /** Cancelado por usuario o sistema */
  CANCELLED = 'CANCELLED',
}
