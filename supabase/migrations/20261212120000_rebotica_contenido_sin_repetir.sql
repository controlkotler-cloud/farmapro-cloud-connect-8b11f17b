-- Rebotica: un premio de contenido (plantilla exclusiva, masterclass del vault)
-- no se repite nunca a la misma persona ni a nadie de su farmacia, aunque
-- vuelva a salir en el cajón de otro mes.
--
-- Antes la anti-repetición comparaba por fila de premio (prize_id). Cada cajón
-- mensual crea filas nuevas, así que el mismo Termómetro de octubre, noviembre
-- y diciembre contaba como tres premios distintos: 4 personas lo recibieron dos
-- veces (comprobado 12-12-2026). Ahora se compara por `contenido_ref`, la
-- pieza concreta que se entrega (fichero del bucket o ruta del vault).
--
-- Regla de Francesc (12-12-2026): la plantilla exclusiva cambia cada trimestre
-- y nunca se repite a nadie. 1.er trimestre de 2027: «El libro de faltas».

BEGIN;

ALTER TABLE public.rebotica_prizes
  ADD COLUMN IF NOT EXISTS contenido_ref text;

COMMENT ON COLUMN public.rebotica_prizes.contenido_ref IS
  'Pieza concreta que entrega un premio de contenido: nombre del fichero en el bucket recursos-portal (plantilla) o ruta /vault/... (masterclass). Dos premios con el mismo contenido_ref cuentan como el mismo para la anti-repetición. NULL = se compara por id del premio.';

-- Masterclass: la ruta ya vivía en la descripción.
UPDATE public.rebotica_prizes
   SET contenido_ref = COALESCE(substring(descripcion from '/vault/[a-z0-9-]+'),
                                '/vault/masterclass-5-palancas')
 WHERE tipo = 'contenido'
   AND titulo ILIKE 'masterclass%'
   AND contenido_ref IS NULL;

-- Plantilla: hasta diciembre de 2026, el Termómetro del cliente.
UPDATE public.rebotica_prizes p
   SET contenido_ref = 'vault-termometro-cliente-nps-k7q2.xlsx'
  FROM public.rebotica_campaigns c
 WHERE c.id = p.campaign_id
   AND p.titulo ILIKE 'plantilla%'
   AND c.quincena_inicio < DATE '2027-01-01'
   AND p.contenido_ref IS NULL;

-- Plantilla del 1.er trimestre de 2027 (cajones de enero, febrero y marzo).
UPDATE public.rebotica_prizes p
   SET contenido_ref = 'vault-libro-faltas-venta-perdida-t3w8.xlsx',
       descripcion   = 'El «Libro de faltas»: apunta en diez segundos lo que te piden y no tienes, y la hoja te dice cada mes cuánta venta se escapa, en qué categoría y por qué motivo, y qué productos piden tanto que deberían entrar en tu surtido. No se puede comprar: solo sale de los cajones. Lo descargas con el botón de aquí abajo.',
       updated_at    = now()
  FROM public.rebotica_campaigns c
 WHERE c.id = p.campaign_id
   AND p.titulo ILIKE 'plantilla%'
   AND c.quincena_inicio >= DATE '2027-01-01'
   AND c.quincena_inicio <  DATE '2027-04-01';

-- Anti-repetición por contenido, no por fila de premio.
CREATE OR REPLACE FUNCTION public.rebotica_pick_and_consume_prize(p_campaign_id uuid, p_tier text, p_user_id uuid DEFAULT NULL::uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_prize_id uuid;
  v_team uuid;
BEGIN
  -- Farmacia (equipo) del usuario, si pertenece a alguna: sirve para no
  -- repetir el mismo contenido dentro del mismo equipo.
  IF p_user_id IS NOT NULL THEN
    SELECT team_id INTO v_team
      FROM public.team_members
     WHERE user_id = p_user_id
       AND status = 'active'
     LIMIT 1;
  END IF;

  SELECT pr.id INTO v_prize_id
    FROM public.rebotica_prizes pr
   WHERE pr.campaign_id = p_campaign_id
     AND pr.stock_restante > 0
     AND pr.tier IN ('todos', p_tier)
     -- CRÍTICO: los premios de calendario (Baúl y Gordo) llevan peso 0 y los
     -- adjudica el cron. Sin este filtro el ORDER BY divide entre cero y el
     -- sorteo entero revienta con 22012 (nadie puede abrir su cajón).
     AND pr.peso > 0
     -- Anti-repetición de premios de contenido (masterclass, plantilla): la
     -- misma pieza (contenido_ref) no vuelve ni a la misma persona ni a nadie
     -- de su farmacia, en ningún cajón de ningún mes.
     AND (
       p_user_id IS NULL
       OR pr.tipo <> 'contenido'
       OR NOT EXISTS (
            SELECT 1
              FROM public.rebotica_openings o
              JOIN public.rebotica_prizes po ON po.id = o.prize_id
             WHERE COALESCE(po.contenido_ref, po.id::text) = COALESCE(pr.contenido_ref, pr.id::text)
               AND (
                 o.user_id = p_user_id
                 OR (
                   v_team IS NOT NULL
                   AND EXISTS (
                     SELECT 1 FROM public.team_members tm
                      WHERE tm.user_id = o.user_id
                        AND tm.team_id = v_team
                        AND tm.status = 'active'
                   )
                 )
               )
          )
     )
   ORDER BY -ln(random()) / pr.peso
   LIMIT 1
   FOR UPDATE SKIP LOCKED;

  IF v_prize_id IS NULL THEN
    RETURN NULL;
  END IF;

  UPDATE public.rebotica_prizes
     SET stock_restante = stock_restante - 1,
         updated_at = now()
   WHERE id = v_prize_id;

  RETURN v_prize_id;
END;
$function$;

-- El frontend necesita el fichero de la plantilla de cada premio (antes iba
-- fijo en el código). Cambia el tipo de retorno: hay que borrar y recrear.
DROP FUNCTION IF EXISTS public.rebotica_my_rewards();
CREATE FUNCTION public.rebotica_my_rewards()
 RETURNS TABLE(opening_id uuid, campaign_id uuid, campaign_nombre text, opened_at timestamp with time zone, redeemed_at timestamp with time zone, expires_at timestamp with time zone, fulfilled_at timestamp with time zone, fulfil_note text, resource_id uuid, resource_title text, prize_id uuid, titulo text, descripcion text, tipo text, tier text, plan_comp_until timestamp with time zone, contenido_ref text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT o.id, o.campaign_id, c.nombre,
         o.opened_at, o.redeemed_at, o.expires_at,
         o.fulfilled_at, o.fulfil_note,
         o.resource_id, r.title,
         p.id, p.titulo, p.descripcion, p.tipo, p.tier,
         pr.plan_comp_until,
         p.contenido_ref
    FROM public.rebotica_openings o
    JOIN public.rebotica_prizes p ON p.id = o.prize_id
    JOIN public.rebotica_campaigns c ON c.id = o.campaign_id
    LEFT JOIN public.resources r ON r.id = o.resource_id
    LEFT JOIN public.profiles pr ON pr.id = o.user_id
   WHERE o.user_id = auth.uid()
   ORDER BY o.opened_at DESC;
$function$;

REVOKE ALL ON FUNCTION public.rebotica_my_rewards() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.rebotica_my_rewards() TO anon, authenticated, service_role;

COMMIT;
