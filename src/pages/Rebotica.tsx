import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, type MotionProps } from 'framer-motion';
import { VideoEmbed } from '@/components/media/VideoEmbed';
import { useAuth } from '@/hooks/useAuth';
import { useEntitlements } from '@/hooks/useEntitlements';
import { TrialLockedBanner } from '@/components/plan/TrialLockedNotice';
import { AccessLockedCard } from '@/components/access/AccessLockedCard';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { lanzarDescarga, urlFirmada } from '@/lib/descargas';
import { extractFunctionErrorStatus, extractFunctionErrorMessage } from '@/lib/functionsError';
import { Cajonera } from '@/components/rebotica/Cajonera';
import {
  REBOTICA_NEXT_OPENING,
  REBOTICA_OPENING_TIME_LABEL,
  REBOTICA_OPEN_REWARD_ENABLED,
  REBOTICA_CURRENT_PARTNER,
  getNextOpeningDate,
  formatCuentaAtras,
  formatFechaLarga,
  addDaysISO,
  HORA_APERTURA_CAJON,
  readReboticaContextFromUrl,
  storeReboticaContext,
  loadReboticaContext,
} from '@/lib/rebotica';

// ---------------------------------------------------------------------------
// Premios del usuario (RPC `rebotica_my_rewards`, SECURITY DEFINER, solo los
// suyos). Desde el 10-09 el canje es automático en BD (trigger
// `rebotica_fulfil_opening`): créditos, Plus/Equipo y servicios se cumplen al
// abrir; solo "Recurso premium" pide elegir el recurso en /recursos.
// ---------------------------------------------------------------------------
interface ReboticaReward {
  opening_id: string;
  campaign_nombre: string | null;
  opened_at: string;
  redeemed_at: string | null;
  expires_at: string | null;
  fulfilled_at: string | null;
  fulfil_note: string | null;
  resource_id: string | null;
  resource_title: string | null;
  titulo: string;
  descripcion: string | null;
  tipo: string;
  plan_comp_until: string | null;
  // Fichero (plantilla) o ruta /vault/ (masterclass) que entrega el premio.
  // Viene de la BD: la plantilla exclusiva cambia cada trimestre.
  contenido_ref: string | null;
}

const fmtFecha = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('es-ES', { day: '2-digit', month: 'long' }) : '';

// Qué puede hacer el usuario con su premio, según tipo/título. Devuelve null
// cuando no hay acción (servicios: te escribimos nosotros; baúl/gordo: por email).
const rewardAction = (r: ReboticaReward): { to: string; label: string; external?: boolean } | null => {
  const t = r.titulo.toLowerCase();
  if (r.tipo === 'credito_ia') return { to: '/asistente-creativo', label: 'Usar mis créditos en IAFarma' };
  if (t.startsWith('masterclass')) {
    // Cada cajón puede traer una masterclass distinta: la ruta va en la
    // descripción del premio en BD. Sin ruta, la 1 (premios de sept. y oct.).
    const ruta = r.descripcion?.match(/\/vault\/[a-z0-9-]+/)?.[0];
    return { to: r.contenido_ref ?? ruta ?? '/vault/masterclass-5-palancas', label: 'Ver la masterclass' };
  }
  // `external` = fichero de Storage, se firma al pulsar. NO es un enlace
  // directo: el fichero vive en un bucket privado desde el 15-09-2026 y antes
  // se bajaba sin cuenta con solo saber la URL (el sufijo aleatorio del nombre
  // era justo eso, confiar en que nadie la publicase).
  if (t.startsWith('plantilla')) {
    return { to: r.contenido_ref ?? 'vault-termometro-cliente-nps-k7q2.xlsx', label: 'Descargar la plantilla', external: true };
  }
  if (t.startsWith('recurso premium')) {
    return r.resource_id
      ? { to: '/recursos', label: 'Ir a Recursos' }
      : { to: '/recursos', label: 'Elegir mi recurso premium' };
  }
  if (t.startsWith('1 mes de equipo')) return { to: '/mi-farmacia', label: 'Invitar a mi equipo' };
  if (t.startsWith('1 mes de plus')) return { to: '/formacion', label: 'Explorar el contenido Plus' };
  return null;
};

const rewardStatus = (r: ReboticaReward): string => {
  const t = r.titulo.toLowerCase();
  if (t.startsWith('recurso premium')) {
    if (r.resource_title) return `Recurso elegido: ${r.resource_title}.`;
    return r.expires_at ? `Pendiente de elegir. Tienes hasta el ${fmtFecha(r.expires_at)}.` : 'Pendiente de elegir.';
  }
  if (r.fulfil_note) return r.fulfil_note;
  if (r.tipo === 'gordo' || t.startsWith('el baúl')) return 'Te avisaremos por email.';
  if (r.tipo === 'servicio') return 'Ya lo tenemos apuntado: te escribiremos nosotros.';
  return r.redeemed_at ? 'Canjeado.' : '';
};

// ---------------------------------------------------------------------------
// Estética: portada de `docs/landing-rebotica-propuesta.html` (mockup validado
// 13-07, v3) traducida a canon DESIGN.md — Manrope (sans del portal) +
// Fraunces (font-serif), acento lime de la submarca Rebotica #A3D338/#7BB121,
// papel #FBFBF7, tinta #0B0F0B. CTAs pill; sobre lime SIEMPRE texto tinta.
// Sin planes ni precios (decisión 13-07: la landing es gratis-first).
// ---------------------------------------------------------------------------

const reveal: MotionProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const BTN_PRIMARY =
  'inline-block rounded-full bg-[#0B0F0B] px-6 py-3 text-[15px] font-bold text-white shadow-[0_6px_24px_rgba(11,15,11,.18)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(11,15,11,.24)] active:scale-[.97]';
const BTN_LIME_SM =
  'mt-4 inline-block rounded-full bg-[#A3D338] px-6 py-3 text-[14px] font-bold text-[#0B0F0B] shadow-[0_6px_20px_rgba(123,177,33,.3)] transition hover:-translate-y-0.5 active:scale-[.97]';
const BTN_LIME =
  'inline-block rounded-full bg-[#A3D338] px-8 py-4 text-[17px] font-bold text-[#0B0F0B] shadow-[0_8px_28px_rgba(123,177,33,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(123,177,33,.45)] active:scale-[.97]';

// Pieza 3 de la jornada de grabación: «Por qué regalamos» (el manifiesto de la Rebotica).
// Es la única pieza sin fecha ni rótulo caduco: la A-2 («en 60 segundos») llevaba quemado
// «10 de septiembre · abrimos el portal» y decía «se abre muy pronto» (cambio 10-09-2026).
// Vacío = el bloque de vídeo no se renderiza.
const REBOTICA_VIDEO_URL = 'https://iframe.mediadelivery.net/embed/748005/a010798c-ff81-4fa8-94eb-6acb964e8887';

const STEPS = [
  {
    n: '1',
    tag: 'sin cuenta',
    title: 'Elige tu cajón',
    desc: 'Nueve cajones con rótulo de botica. Escoge el tuyo por instinto, por rótulo o por corazonada: todos tienen algo dentro.',
  },
  {
    n: '2',
    tag: 'registro gratis',
    title: 'Ábrelo',
    desc: 'Crea tu cuenta gratuita del portal y ábrelo. Premio seguro: formación, plantillas o alguna de las sorpresas grandes.',
  },
  {
    n: '3',
    tag: 'tuyo',
    title: 'Canjea y repite',
    desc: 'Lo canjeas cuando quieras y el día 1 de cada mes se abre un cajón nuevo. Los usuarios Plus abren además el cajón de aniversario.',
  },
];

// Premios REALES, cuadrados con la tabla rebotica_prizes (11 premios activos).
// Antes este array estaba escrito a mano y anunciaba cosas que no existen
// ("un curso premium para siempre", "multiplicadores, puntos dobles, insignias
// raras") y se dejaba fuera el tercer premio más probable. Con bases legales
// publicadas eso es exposición innecesaria (Ley 3/1991). Si cambian los premios
// en BD, cambia también esta lista.
const PRIZES = [
  {
    rar: 'lo más frecuente',
    ico: 'P',
    title: 'Plantilla exclusiva de la Rebotica',
    desc: 'Una plantilla de trabajo que no se puede comprar ni descargar en ninguna otra parte del portal. Lista para usar mañana mismo en tu farmacia.',
  },
  {
    rar: 'muy frecuente',
    ico: 'M',
    title: 'Masterclass del vault',
    desc: 'Una sesión grabada de Alejandro que no está en el catálogo: solo sale de los cajones.',
  },
  {
    rar: 'frecuente',
    ico: '3',
    title: '3 créditos de imagen IAFarma',
    desc: 'Tres imágenes extra este mes con IAFarma: carteles, publicaciones y promociones para tu farmacia.',
  },
  {
    rar: 'a veces',
    ico: '+',
    title: 'Acceso desbloqueado',
    desc: 'Un recurso premium del catálogo que se queda en tu cuenta aunque estés en el plan Gratis, o un mes entero de Plus o de Equipo, de regalo y sin compromiso.',
  },
  {
    rar: 'poco',
    ico: 'A',
    title: 'Servicios con nombre y apellidos',
    desc: 'Quince minutos de videollamada con Alejandro para una consulta concreta, una radiografía digital de tu farmacia hecha a mano, o tu duda respondida en la próxima Impulso.',
  },
  {
    rar: 'sorteo mensual',
    ico: 'B',
    title: 'El Baúl',
    desc: 'Una mañana, sin avisar, llega a una farmacia un desayuno dulce para todo el equipo. Sin más adorno que una tarjeta de la Rebotica. Cada cajón que abres ese mes es una participación.',
  },
];

const FAQ_ITEMS = [
  {
    q: '¿Cuánto cuesta participar?',
    a: 'Nada. Eliges tu cajón sin cuenta y lo abres con tu registro gratuito del portal. Los usuarios Plus tienen ventajas (como el cajón de aniversario), pero el cajón del mes es para todos.',
  },
  {
    q: '¿Seguro que siempre hay premio?',
    a: 'Siempre. El valor varía (de una plantilla exclusiva al Gordo de la temporada), pero un cajón vacío no existe en esta casa.',
  },
  {
    q: '¿Qué hacéis con mis datos?',
    a: 'Tu cuenta es del portal farmapro y ahí se queda. Nunca cedemos la base y nunca recibirás correos comerciales de terceros por participar. Las bases legales completas están en el pie de esta página.',
  },
  {
    q: '¿Cada cuánto hay cajón nuevo?',
    a: 'Una vez al mes, en jueves y a las 08:00, con el email de farmapro. Un mes, un cajón, un premio.',
  },
];

/** Cuenta atrás en castellano natural, refrescada cada minuto. */
function useCuentaAtrasNatural(): string | null {
  const [label, setLabel] = useState<string | null>(() => formatCuentaAtras(getNextOpeningDate()));

  useEffect(() => {
    const tick = () => setLabel(formatCuentaAtras(getNextOpeningDate()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return label;
}

function useOpeningCountdown(): string | null {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const target = getNextOpeningDate().getTime();
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLabel(null);
        return;
      }
      const dd = Math.floor(ms / 86_400_000);
      const hh = String(Math.floor(ms / 3_600_000) % 24).padStart(2, '0');
      const mm = String(Math.floor(ms / 60_000) % 60).padStart(2, '0');
      const ss = String(Math.floor(ms / 1_000) % 60).padStart(2, '0');
      setLabel(`${dd}d ${hh}:${mm}:${ss}`);
    };
    tick();
    const id = window.setInterval(tick, 1_000);
    return () => window.clearInterval(id);
  }, []);

  return label;
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Rebotica() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  // Prueba gratis terminada: los cajones se cierran (bloqueo real en
  // rebotica_open_cajon; esto es para que lo vea antes de pulsar).
  const { isLocked } = useEntitlements();
  const { toast } = useToast();

  const [selected, setSelected] = useState<number | null>(null);
  const [opening, setOpening] = useState(false);
  // Cada incremento hace "saltar" la cajonera (ver prop `nudge` de Cajonera).
  const [nudge, setNudge] = useState(0);
  const goToCajonera = () => {
    scrollToId('cajonera');
    if (selected == null) setNudge((n) => n + 1);
  };
  // null = aún comprobando (no bloquea); true = hay campaña activa hoy; false = no hay ninguna.
  const [campaignOpen, setCampaignOpen] = useState<boolean | null>(null);
  // Último día de la campaña activa (YYYY-MM-DD), para decir "abierto hasta el ...".
  const [campaignFin, setCampaignFin] = useState<string | null>(null);

  const [rewards, setRewards] = useState<ReboticaReward[]>([]);
  // Apertura extra ganada por completar el reto de la semana (10-09-2026). El
  // derecho lo decide la BD; aquí solo se pinta. `reto` es el nombre del reto
  // completado, para que el usuario sepa de dónde le viene el premio.
  const [extra, setExtra] = useState<{ disponible: boolean; reto: string | null } | null>(null);
  const loadRewards = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any).rpc('rebotica_my_rewards');
    if (error) {
      console.error('Error cargando premios de la Rebotica:', error);
      return;
    }
    setRewards((data ?? []) as ReboticaReward[]);
  };
  useEffect(() => {
    if (!user) {
      setRewards([]);
      return;
    }
    void loadRewards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const countdown = useOpeningCountdown();
  const cuentaAtras = useCuentaAtrasNatural();
  const partner = REBOTICA_CURRENT_PARTNER;

  // Contexto que llega del email (?c=&cajon=&e=, patrón voto 1-clic) o de una
  // visita anterior guardada en local (por si vuelve tras registrarse).
  const ctx = useMemo(() => {
    const fromUrl = readReboticaContextFromUrl(searchParams.toString() ? `?${searchParams.toString()}` : '');
    const stored = loadReboticaContext();
    return { ...stored, ...fromUrl };
  }, [searchParams]);

  useEffect(() => {
    if (ctx.cajon) setSelected(ctx.cajon);
    if (ctx.cajon || ctx.campaign || ctx.email) storeReboticaContext(ctx);
    // Solo al montar / cuando cambian los parámetros de entrada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx.cajon, ctx.campaign, ctx.email]);

  // Comprobación previa de campaña. C10: antes solo se hacía con sesión, así
  // que el anónimo leía "Crear cuenta gratis y abrir mi cajón" aunque no
  // hubiera campaña abierta: se registraba, volvía y se encontraba con que
  // tenía que esperar. D-day 10-09: el SELECT directo a `rebotica_campaigns`
  // tampoco valía, porque su RLS solo deja leer a authenticated y al anónimo le
  // devolvía SIEMPRE 0 filas (el botón decía "tu cajón se abre el jueves 10 de
  // septiembre" con la campaña ya abierta). Ahora se pregunta a la RPC pública
  // `rebotica_campaign_abierta` (SECURITY DEFINER, legible por anon), que
  // responde igual con y sin sesión. Ante cualquier duda (error de red) NO
  // bloqueamos: el backend sigue siendo el gate real.
  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (supabase as any)
      .rpc('rebotica_campaign_abierta')
      .then(({ data, error }: { data: { abierta?: boolean; fin?: string } | null; error: unknown }) => {
        if (cancelled) return;
        if (error) {
          console.error('Error comprobando campaña activa de la Rebotica:', error);
          return;
        }
        setCampaignOpen(data?.abierta === true);
        setCampaignFin(data?.abierta && data.fin ? data.fin : null);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  // ¿Tiene apertura extra por reto? La RPC resuelve sola la campaña abierta y
  // el usuario de la sesión, así que el front no maneja ids. Sin sesión
  // devuelve `disponible: false` y no pinta nada.
  const loadExtra = useCallback(async () => {
    if (!user) {
      setExtra(null);
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any).rpc('rebotica_extra_opening_status');
    if (error) {
      console.error('Error comprobando la apertura extra de la Rebotica:', error);
      return;
    }
    setExtra({ disponible: data?.disponible === true, reto: data?.reto ?? null });
  }, [user]);

  useEffect(() => {
    void loadExtra();
  }, [loadExtra]);

  const handleSelect = (drawer: number) => {
    setSelected(drawer);
    storeReboticaContext({ cajon: drawer });
  };

  const handleOpen = async (source: 'welcome' | 'reto' = 'welcome') => {
    if (!selected) {
      goToCajonera();
      return;
    }

    if (!user) {
      storeReboticaContext({ cajon: selected });
      const qs = new URLSearchParams();
      qs.set('modo', 'registro');
      qs.set('cajon', String(selected));
      if (ctx.email) qs.set('e', ctx.email);
      navigate(`/login?${qs.toString()}`);
      return;
    }

    if (!REBOTICA_OPEN_REWARD_ENABLED) return;

    if (isLocked) {
      navigate('/precios');
      return;
    }

    // Ya sabemos (comprobación previa) que hoy no hay campaña activa: no
    // llegamos ni a llamar al servidor, evitamos el viaje de red inútil y el
    // "error" que en realidad es un estado normal (aún no toca).
    if (campaignOpen === false) {
      toast({
        title: 'Todavía no puedes abrir un cajón',
        description: proximoCajonMsg,
      });
      return;
    }

    setOpening(true);
    // El cajón elegido en la cajonera es solo estético: el sorteo real se
    // decide en el servidor. Si el email trajo `?c=` (campaign_id explícito)
    // lo mandamos; si no, la edge resuelve la campaña activa por fecha.
    const { data, error } = await supabase.functions.invoke('open-reward', {
      body: {
        cajon: selected,
        source,
        ...(ctx.campaign ? { campaign_id: ctx.campaign } : {}),
      },
    });
    setOpening(false);

    if (error || data?.error) {
      const status = extractFunctionErrorStatus(error);
      const bodyMessage = data?.error ?? (await extractFunctionErrorMessage(error));

      // 409 = estado esperado del negocio (sin campaña activa, fuera de
      // ventana o sin stock momentáneo), no un fallo del sistema: mensaje
      // neutro, no en rojo, con el motivo real del backend si lo tenemos.
      if (status === 409) {
        setCampaignOpen((prev) => (prev === true ? prev : false));
        toast({
          title: 'Todavía no puedes abrir un cajón',
          description: bodyMessage ?? proximoCajonMsg,
        });
        return;
      }

      toast({
        title: 'No se ha podido abrir el cajón',
        description: bodyMessage ?? 'Inténtalo de nuevo en unos segundos.',
        variant: 'destructive',
      });
      return;
    }

    if (data?.prize) {
      toast({
        title: data.already ? 'Ya tenías este premio' : `¡Premio! ${data.prize.titulo}`,
        description: data.already
          ? 'Lo tienes en «Tu premio», un poco más abajo en esta página.'
          : 'Lo tienes en «Tu premio», un poco más abajo en esta página, y te lo hemos enviado por email.',
      });
      // El canje lo hace la BD al instante (trigger); refrescamos el panel.
      void loadRewards();
      // La extra se gasta al usarla: hay que volver a preguntar.
      void loadExtra();
    } else {
      toast({
        title: 'No se ha podido abrir el cajón',
        description: 'Inténtalo de nuevo en unos segundos.',
        variant: 'destructive',
      });
    }
  };

  // Solo bloquea cuando ya se confirmó que no hay campaña activa hoy; mientras
  // se comprueba (null) se deja intentar con normalidad.
  const canAttemptOpen = campaignOpen !== false;

  // La fecha fija de REBOTICA_NEXT_OPENING solo vale mientras esté en el
  // futuro (cuenta atrás viva). Una vez pasada, no prometemos ninguna fecha:
  // o hay campaña abierta (y decimos hasta cuándo) o avisaremos por email.
  const proximaFechaViva = countdown != null;
  const abiertoHasta = campaignFin ? formatFechaLarga(campaignFin) : null;
  // Campañas mensuales (10-09-2026): el siguiente cajón abre el día después de
  // cerrar el actual (día 1 del mes siguiente). Se deriva del fin real de la
  // campaña, no de una fecha fija en código.
  const proximoCajonDia = campaignFin ? formatFechaLarga(addDaysISO(campaignFin, 1)) : null;
  const proximoCajonMsg = proximoCajonDia
    ? `Tu próximo cajón se abre el ${proximoCajonDia}.`
    : proximaFechaViva
      ? `Vuelve el ${REBOTICA_NEXT_OPENING.dateLabel} para tu próximo cajón.`
      : 'Te avisamos por email en cuanto se abra el próximo cajón.';
  const proximoCajonStrip = campaignOpen && abiertoHasta
    ? `Cajón abierto · hasta el ${abiertoHasta}`
    : proximaFechaViva
      ? `Próximo cajón: ${REBOTICA_NEXT_OPENING.dateLabel} · ${REBOTICA_OPENING_TIME_LABEL}`
      : 'Próximo cajón: te avisamos por email';

  const openLabel = !user
    ? canAttemptOpen
      ? 'Crear cuenta gratis y abrir mi cajón'
      : proximaFechaViva
        ? `Crear cuenta gratis · tu cajón se abre el ${REBOTICA_NEXT_OPENING.dateLabel}`
        : 'Crear cuenta gratis · te avisamos del próximo cajón'
    : !canAttemptOpen
      ? proximaFechaViva
        ? `Tu cajón se abre el ${REBOTICA_NEXT_OPENING.dateLabel} a las ${HORA_APERTURA_CAJON}:00`
        : 'Todavía no hay cajón abierto · te avisamos por email'
      : opening
        ? 'Abriendo...'
        : 'Abrir mi cajón';

  const partnerSlot = partner && (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-[10px] border border-[#e7e9e4] bg-white px-3.5 py-1.5 shadow-[0_4px_14px_rgba(11,15,11,.08)]"
    >
      <img src={partner.logoUrl} alt={partner.name} className="h-5" />
    </a>
  );

  // Usuario ya registrado: va directo al cajón, sin el aparato de captación
  // (hero de venta, "cómo funciona", FAQ, CTA "únete gratis") pensado para
  // quien todavía no conoce la Rebotica.
  if (user) {
    return (
      <div className="min-h-screen bg-[#FBFBF7] font-sans text-[#0B0F0B]">
        <nav className="sticky top-0 z-50 border-b border-[#e7e9e4] bg-[#FBFBF7]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-3">
            <Link to="/dashboard" className="flex items-center gap-2.5">
              <img src="/logo-farmapro.svg" alt="farmapro" className="h-6" />
              <span className="border-l border-[#e7e9e4] pl-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c6660]">
                La Rebotica
              </span>
            </Link>
            <Link to="/dashboard" className="text-sm font-semibold text-[#5c6660] transition hover:text-[#0B0F0B]">
              &larr; Volver al portal
            </Link>
          </div>
        </nav>
        <TrialLockedBanner />

        {isLocked ? (
          <div className="mx-auto max-w-[640px] px-6 py-16">
            <AccessLockedCard
              title="Los cajones son para suscriptores"
              description="Tu periodo de prueba ha terminado. Contrata un plan para volver a abrir tu cajón cada mes y entrar en los sorteos."
              ctaLabel="Contratar un plan"
            />
          </div>
        ) : (
        <div className="mx-auto max-w-[640px] px-6 py-16 text-center">
          <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#7BB121]">
            {proximoCajonStrip}
          </p>
          <h1 className="font-serif text-[clamp(28px,3.6vw,40px)] font-semibold leading-[1.15]">
            El cajón de este mes
          </h1>

          <div className="mt-8">
            <Cajonera selected={selected} onSelect={handleSelect} disabled={opening} nudge={nudge} />
            <div className="mx-auto mt-5 flex w-full max-w-md flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => handleOpen()}
                disabled={opening || (!!user && selected != null && !canAttemptOpen)}
                className={
                  selected && (canAttemptOpen || !user)
                    ? `${BTN_LIME} w-full text-center text-[16px] disabled:cursor-not-allowed disabled:opacity-70`
                    : selected
                      ? 'w-full cursor-not-allowed rounded-full bg-muted px-8 py-4 text-center text-[15px] font-bold text-muted-foreground'
                      : 'w-full cursor-pointer rounded-full bg-[#0B0F0B]/[.06] px-8 py-4 text-center text-[15px] font-bold text-[#5c6660] transition hover:bg-[#0B0F0B]/10'
                }
              >
                {selected ? openLabel : 'Primero toca un cajón de la cajonera'}
              </button>
              {selected != null && !canAttemptOpen && cuentaAtras && (
                <p className="text-center text-xs text-[#5c6660]">{cuentaAtras}</p>
              )}
              {extra?.disponible && canAttemptOpen && (
                <div className="mt-3 w-full rounded-[14px] border border-[#A3D338]/40 bg-[#A3D338]/10 p-4 text-center">
                  <p className="text-[14px] font-bold text-[#0B0F0B]">Tienes una apertura extra</p>
                  <p className="mt-1 text-[13px] text-[#5c6660]">
                    {extra.reto
                      ? `La has ganado completando el reto de la semana: ${extra.reto}.`
                      : 'La has ganado completando el reto de la semana.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpen('reto')}
                    disabled={opening || selected == null}
                    className={`${BTN_LIME} mt-3 w-full text-center text-[15px] disabled:cursor-not-allowed disabled:opacity-70`}
                  >
                    {selected ? 'Abrir mi cajón extra' : 'Toca un cajón para abrir tu extra'}
                  </button>
                </div>
              )}
              {partner && (
                <div className="mt-2 flex items-center justify-center gap-2.5 text-[11.5px] uppercase tracking-[0.1em] text-[#5c6660]">
                  El cajón de este mes lo presenta {partnerSlot}
                </div>
              )}
            </div>
          </div>

          {rewards.length > 0 && (
            <section className="mt-12 text-left" aria-labelledby="tu-premio">
              <p id="tu-premio" className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-[#7BB121]">
                {rewards.length > 1 ? 'Tus premios' : 'Tu premio'}
              </p>
              <ul className="space-y-3">
                {rewards.map((r) => {
                  const action = rewardAction(r);
                  const status = rewardStatus(r);
                  const pendingChoice = r.titulo.toLowerCase().startsWith('recurso premium') && !r.resource_id;
                  return (
                    <li key={r.opening_id} className="rounded-2xl border border-[#e7e9e4] bg-white p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="font-serif text-[20px] font-semibold leading-tight">{r.titulo}</h2>
                        <span className="text-[11px] uppercase tracking-[0.1em] text-[#5c6660]">
                          {r.campaign_nombre ?? 'La Rebotica'} · {fmtFecha(r.opened_at)}
                        </span>
                      </div>
                      {r.descripcion && <p className="mt-2 text-[14px] leading-relaxed text-[#3c4640]">{r.descripcion}</p>}
                      {status && (
                        <p className={`mt-2 text-[13px] font-semibold ${pendingChoice ? 'text-[#b45309]' : 'text-[#5c6660]'}`}>{status}</p>
                      )}
                      {action &&
                        (action.external ? (
                          <button
                            type="button"
                            className={BTN_LIME_SM}
                            onClick={() =>
                              void lanzarDescarga(
                                () => urlFirmada(action.to),
                                window.open('', '_blank'),
                              )
                            }
                          >
                            {action.label}
                          </button>
                        ) : (
                          <Link to={action.to} className={BTN_LIME_SM}>
                            {action.label}
                          </Link>
                        ))}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <p className="mt-10 text-sm text-[#5c6660]">
            <Link to="/rebotica/bases-legales" className="underline underline-offset-4 hover:text-[#0B0F0B]">
              Bases legales y protección de datos
            </Link>
          </p>
        </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBF7] font-sans text-[#0B0F0B]">
      {/* NAV sticky con blur */}
      <nav className="sticky top-0 z-50 border-b border-[#e7e9e4] bg-[#FBFBF7]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo-farmapro.svg" alt="farmapro" className="h-6" />
            <span className="border-l border-[#e7e9e4] pl-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c6660]">
              La Rebotica
            </span>
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <Link to="/dashboard" className="text-sm font-semibold text-[#5c6660] transition hover:text-[#0B0F0B]">
                Ir al portal
              </Link>
            ) : (
              <>
                <Link
                  to="/login?modo=registro"
                  className="text-sm font-semibold text-[#5c6660] transition hover:text-[#0B0F0B]"
                >
                  Crear cuenta gratis
                </Link>
                <Link to="/login" className="text-sm font-semibold text-[#5c6660] transition hover:text-[#0B0F0B]">
                  Iniciar sesión
                </Link>
              </>
            )}
            <button type="button" onClick={goToCajonera} className={`${BTN_PRIMARY} hidden sm:inline-block`}>
              Elegir mi cajón gratis
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative pb-10 pt-16">
        <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5D0] px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] text-[#3c5a10]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#7BB121]" aria-hidden />
              Premio seguro · cada mes
            </span>
            <h1 className="font-serif text-[clamp(40px,5.2vw,64px)] font-semibold leading-[1.04] tracking-[-0.01em]">
              Cada mes, un cajón.
              <br />
              Dentro, <em className="italic text-[#7BB121]">siempre</em> hay premio.
            </h1>
            <p className="mt-5 max-w-[34em] text-[19px] leading-relaxed text-[#5c6660]">
              La Rebotica es el programa de recompensas de farmapro para la farmacia: eliges tu cajón,
              lo abres y te llevas masterclass exclusivas, herramientas o regalos de verdad. Nunca descuentos. Nunca humo.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button type="button" onClick={goToCajonera} className={BTN_LIME}>
                Elegir mi cajón gratis
              </button>
              <button
                type="button"
                onClick={() => scrollToId('como')}
                className="px-2 py-4 text-[16px] font-semibold text-[#0B0F0B] underline underline-offset-4"
              >
                Ver cómo funciona
              </button>
            </div>
            <p className="mt-3.5 text-[13.5px] text-[#5c6660]">
              Primero tocas un cajón, después creas tu cuenta gratis y lo abres. Sin tarjeta. Sin letra pequeña.
            </p>
          </div>

          {/* Cajonera interactiva */}
          <motion.div id="cajonera" className="scroll-mt-24" {...reveal}>
            <Cajonera selected={selected} onSelect={handleSelect} disabled={opening} nudge={nudge} />

            <div className="mx-auto mt-5 flex w-full max-w-md flex-col items-center gap-2">
              {!user && (
                <ol className="mb-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.08em]">
                  {[
                    { n: 1, t: 'Toca un cajón', done: !!selected, active: !selected },
                    { n: 2, t: 'Crea tu cuenta gratis', done: false, active: !!selected },
                    { n: 3, t: 'Ábrelo', done: false, active: false },
                  ].map((s) => (
                    <li
                      key={s.n}
                      className={
                        s.active ? 'text-[#3c5a10]' : s.done ? 'text-[#7BB121] line-through' : 'text-[#8d998b]'
                      }
                    >
                      <span
                        className={`mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                          s.active ? 'bg-[#A3D338] text-[#0B0F0B]' : s.done ? 'bg-[#EAF5D0] text-[#3c5a10]' : 'bg-[#0B0F0B]/[.06]'
                        }`}
                      >
                        {s.n}
                      </span>
                      {s.t}
                    </li>
                  ))}
                </ol>
              )}
              <button
                type="button"
                onClick={() => handleOpen()}
                disabled={opening || (!!user && selected != null && !canAttemptOpen)}
                className={
                  selected && (canAttemptOpen || !user)
                    ? `${BTN_LIME} w-full text-center text-[16px] disabled:cursor-not-allowed disabled:opacity-70`
                    : selected
                      ? 'w-full cursor-not-allowed rounded-full bg-muted px-8 py-4 text-center text-[15px] font-bold text-muted-foreground'
                      : 'w-full cursor-pointer rounded-full bg-[#0B0F0B]/[.06] px-8 py-4 text-center text-[15px] font-bold text-[#5c6660] transition hover:bg-[#0B0F0B]/10'
                }
              >
                {selected ? openLabel : 'Primero toca un cajón de la cajonera'}
              </button>
              {!user && selected && (
                <p className="text-center text-xs text-[#5c6660]">No hace falta tarjeta. Solo tu email y una contraseña.</p>
              )}
              {!user && !selected && (
                <p className="text-center text-xs text-[#5c6660]">
                  ¿Prefieres crear la cuenta primero?{' '}
                  <Link to="/login?modo=registro" className="font-semibold text-[#0B0F0B] underline underline-offset-4">
                    Crear cuenta gratis
                  </Link>
                </p>
              )}
              {user && selected != null && !canAttemptOpen && cuentaAtras && (
                <p className="text-center text-xs text-[#5c6660]">{cuentaAtras}</p>
              )}
              {partner && (
                <div className="mt-2 flex items-center justify-center gap-2.5 text-[11.5px] uppercase tracking-[0.1em] text-[#5c6660]">
                  El cajón de este mes lo presenta {partnerSlot}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </header>

      {/* STRIP de cuenta atrás */}
      <div className="bg-[#0B0F0B] py-3.5 text-white">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6 text-[15px]">
          <span>
            {campaignOpen && abiertoHasta ? (
              <>
                Cajón abierto <b className="text-[#A3D338]">hasta el {abiertoHasta}</b>
              </>
            ) : proximaFechaViva ? (
              <>
                Próximo cajón:{' '}
                <b className="text-[#A3D338]">
                  {REBOTICA_NEXT_OPENING.dateLabel} · {REBOTICA_OPENING_TIME_LABEL}
                </b>
              </>
            ) : (
              <>
                Próximo cajón: <b className="text-[#A3D338]">te avisamos por email</b>
              </>
            )}
          </span>
          {countdown && (
            <span className="rounded-lg border border-white/15 bg-white/[.08] px-3 py-1 font-bold tracking-[0.06em] [font-variant-numeric:tabular-nums]">
              {countdown}
            </span>
          )}
          {partner && (
            <span className="flex items-center gap-2.5 text-[13px] text-[#c9d1c9]">
              El cajón de este mes lo presenta {partnerSlot}
            </span>
          )}
        </div>
      </div>

      {/* CÓMO FUNCIONA */}
      <section id="como" className="scroll-mt-16 py-[76px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <motion.div className="mx-auto mb-11 max-w-[640px] text-center" {...reveal}>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#7BB121]">Cómo funciona</div>
            <h2 className="mt-2.5 font-serif text-[clamp(28px,3.6vw,40px)] font-semibold leading-[1.15]">
              Tres gestos. Como en la rebotica de siempre.
            </h2>
            <p className="mt-3 text-[16.5px] text-[#5c6660]">
              La rebotica de la farmacia es donde pasan las cosas buenas. Aquí también.
            </p>
          </motion.div>
          {REBOTICA_VIDEO_URL && (
            <motion.div className="mx-auto mb-11 max-w-[760px]" {...reveal}>
              <VideoEmbed url={REBOTICA_VIDEO_URL} title="Por qué la Rebotica regala" className="rounded-[18px]" />
            </motion.div>
          )}
          <div className="grid gap-4 sm:grid-cols-3">
            {STEPS.map((step) => (
              <motion.div
                key={step.n}
                {...reveal}
                className="relative rounded-[18px] border border-[#e7e9e4] bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(11,15,11,.08)]"
              >
                <span className="absolute right-5 top-5 rounded-full bg-[#EAF5D0] px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#3c5a10]">
                  {step.tag}
                </span>
                <div className="font-serif text-[44px] font-semibold leading-none text-[#A3D338]">{step.n}</div>
                <h3 className="mb-2 mt-3 font-serif text-[19px] font-semibold">{step.title}</h3>
                <p className="text-[14.5px] text-[#5c6660]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIOS */}
      <section className="pb-[76px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <motion.div className="mx-auto mb-11 max-w-[640px] text-center" {...reveal}>
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#7BB121]">Lo que puede tocarte</div>
            <h2 className="mt-2.5 font-serif text-[clamp(28px,3.6vw,40px)] font-semibold leading-[1.15]">
              De la masterclass al Gordo de la temporada
            </h2>
            <p className="mt-3 text-[16.5px] text-[#5c6660]">
              Todo son regalos completos. Un descuento no es un premio, y aquí lo sabemos.
            </p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRIZES.map((prize) => (
              <motion.div
                key={prize.title}
                {...reveal}
                className="relative overflow-hidden rounded-[18px] border border-[#e7e9e4] bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(11,15,11,.09)]"
              >
                {prize.rar === 'sorteo mensual' && (
                  <span className="absolute right-4 top-4 rounded-full bg-[#fdf3d7] px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#8a6d16]">
                    {prize.rar}
                  </span>
                )}
                <div className="font-serif text-[30px] italic text-[#7BB121]">{prize.ico}</div>
                <h3 className="mb-1.5 mt-2.5 font-serif text-lg font-semibold">{prize.title}</h3>
                <p className="text-sm text-[#5c6660]">{prize.desc}</p>
              </motion.div>
            ))}

            {/* EL GORDO */}
            <motion.div
              {...reveal}
              className="grid items-center gap-6 overflow-hidden rounded-[18px] border border-[#2d3a28] p-6 text-white sm:col-span-2 lg:col-span-3 lg:grid-cols-[auto_1fr_auto]"
              style={{ background: 'linear-gradient(120deg, #101510, #1c241a 60%, #24301f)' }}
            >
              <div className="font-serif text-[52px] italic leading-none text-[#ffd968]">G</div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#ffd968]">EL GORDO de la Rebotica</h3>
                <p className="mt-1 max-w-[52em] text-[#b9c4b6]">
                  Una vez por temporada, entre todas las aperturas del trimestre, sorteamos una Auditoría Farmacia
                  Silenciosa completa: visita, informe y plan de acción.
                </p>
                <p className="mt-2 max-w-[52em] text-[13px] text-[#8f9b8c]">
                  Sujeta a disponibilidad: si no puede hacerse, la cambiamos por otro premio de igual o mayor valor.
                </p>
              </div>
              <span className="justify-self-start rounded-full bg-[#0B0F0B] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.06em] text-[#ffd968] lg:justify-self-auto">
                valorada en 360 €+
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-[76px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <motion.div className="mx-auto max-w-[760px]" {...reveal}>
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group mb-2.5 rounded-[14px] border border-[#e7e9e4] bg-white px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-bold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="font-serif text-[22px] leading-none text-[#7BB121] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-[14.5px] text-[#5c6660]">{item.a}</p>
              </details>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="pb-[56px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-[26px] bg-[#0B0F0B] px-8 py-16 text-center text-white"
          >
            <span
              aria-hidden
              className="absolute -right-[120px] -top-[160px] h-[420px] w-[420px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(163,211,56,.22), transparent 70%)' }}
            />
            <h2 className="relative font-serif text-[clamp(30px,4vw,44px)] font-semibold leading-[1.12]">
              El siguiente cajón ya tiene <em className="italic text-[#A3D338]">tu nombre</em> en el rótulo.
            </h2>
            <p className="relative mt-3.5 text-[17px] text-[#b9c4b6]">
              Únete gratis a la comunidad farmapro: más de 7.500 profesionales de la farmacia.
            </p>
            <button type="button" onClick={goToCajonera} className={`${BTN_LIME} relative mt-7`}>
              Elegir mi cajón gratis
            </button>
            <p className="relative mt-3.5 text-[13px] text-[#8d998b]">
              Registro gratuito · premio seguro · bases legales a un clic
            </p>
          </motion.div>
        </div>
      </section>

      {/* PARTNER DE LA QUINCENA */}
      <section className="pb-[64px]">
        <div className="mx-auto max-w-[720px] px-6 text-center">
          <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#7BB121]">Partner del mes</div>
          {partner && (
            <div className="mx-auto mt-5 inline-block rounded-[18px] border border-[#e7e9e4] bg-white px-10 py-6 shadow-[0_14px_34px_rgba(11,15,11,.07)]">
              <div className="mb-3 text-[12px] uppercase tracking-[0.1em] text-[#5c6660]">
                El cajón de este mes lo presenta
              </div>
              <a href={partner.url} target="_blank" rel="noopener noreferrer" className="inline-block">
                <img src={partner.logoUrl} alt={partner.name} className="mx-auto h-12" />
              </a>
            </div>
          )}
          <p className="mt-6 text-[14.5px] text-[#5c6660]">
            <b className="text-[#0B0F0B]">¿Tienes una marca del sector?</b> Cada mes, un solo partner presenta el
            cajón ante miles de profesionales de farmacia. Sin subastas, sin banners, sin ruido: tu logo y el enlace a
            tu web. Escríbenos:{' '}
            <a href="mailto:somos@farmapro.es" className="font-bold text-[#0B0F0B] underline underline-offset-4">
              somos@farmapro.es
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e7e9e4] py-9 text-[13px] text-[#5c6660]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-4 px-6">
          <span>© 2026 farmapro · La Rebotica</span>
          <span>
            <Link to="/rebotica/bases-legales" className="underline underline-offset-4 hover:text-[#0B0F0B]">
              Bases legales y protección de datos
            </Link>
            {' · '}
            <Link to="/" className="hover:text-[#0B0F0B]">
              portal.farmapro.es
            </Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
