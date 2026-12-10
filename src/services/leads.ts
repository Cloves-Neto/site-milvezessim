export type Lead = { name?: string; email: string }
export type LeadResult = { status: 'success' } | { status: 'unavailable' } | { status: 'error'; message: string }

const ENDPOINT = import.meta.env.VITE_LEADS_ENDPOINT as string | undefined

export const isLeadCaptureConfigured = Boolean(ENDPOINT)

/**
 * Envia o lead para o serviço configurado em VITE_LEADS_ENDPOINT.
 * Sem endpoint, retorna "unavailable" — nunca simula um cadastro concluído.
 */
export async function submitLead(lead: Lead): Promise<LeadResult> {
  if (!ENDPOINT) return { status: 'unavailable' }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, source: 'landing' }),
    })
    if (!res.ok) return { status: 'error', message: 'Não foi possível enviar agora. Tente novamente em instantes.' }
    return { status: 'success' }
  } catch {
    return { status: 'error', message: 'Falha de conexão. Verifique sua internet e tente novamente.' }
  }
}
