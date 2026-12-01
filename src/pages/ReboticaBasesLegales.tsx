import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { REBOTICA_NEXT_OPENING } from '@/lib/rebotica';

const SECTIONS = [
  {
    title: '1. Organizador',
    body: 'La Rebotica es una mecánica de fidelización organizada por farmapro (Mkpro), dirigida a profesionales del sector farmacéutico registrados en el portal portal.farmapro.es. No tiene coste de participación ni exige ninguna compra.',
  },
  {
    title: '2. Participantes',
    body: 'Puede participar cualquier persona mayor de edad vinculada al sector farmacéutico (titulares y cotitulares de oficina de farmacia, farmacéuticos, técnicos y demás personal de la farmacia) que se registre gratuitamente en el portal. Elegir un cajón no requiere cuenta; abrirlo sí, porque cada premio queda vinculado a una cuenta real (evita que dos personas reclamen el mismo premio). La participación es la misma para todos los perfiles: lo que cambia, solo para un número reducido de premios que únicamente pueden disfrutarse en una farmacia real, son las condiciones de entrega — ver secciones 4 y 6.',
  },
  {
    title: '3. Mecánica',
    body: 'En cada campaña (mensual) se publica una cajonera con varios cajones. Elegir un cajón es gratuito y no altera en ningún caso las probabilidades de premio: la elección es una forma de participar, no una jugada. El resultado se calcula en nuestros servidores, de forma ponderada según el stock real disponible en ese momento, y queda asignado de forma inmediata y definitiva al abrir el cajón. Cada participante puede abrir un cajón por campaña. Además del premio instantáneo, cada cajón abierto es también una participación automática en los sorteos periódicos de EL BAÚL y EL GORDO, con las condiciones descritas en la sección 6.',
  },
  {
    title: '4. Premios',
    body: 'El catálogo de premios de cada campaña se publica en la propia página de la Rebotica mientras esté activa. Los premios son siempre un regalo completo, sin condiciones de compra asociadas: la Rebotica regala, nunca descuenta. Ningún premio tiene contenido sanitario ni relacionado con la dispensación de medicamentos, en línea con el código deontológico farmacéutico. Todos los premios los aporta farmapro: ningún partner que patrocine una campaña entrega producto propio como premio, ni dentro ni fuera de su patrocinio. Algunos premios de servicio, como la Radiografía digital exprés, requieren aportar los datos públicos de una farmacia real (ficha de Google Business, web o redes) para poder ejecutarse; si el ganador no dispone de ellos, el premio se sustituye por una masterclass o un recurso premium del catálogo, siempre disponibles.',
  },
  {
    title: '5. Caducidad y canje',
    body: 'Cada premio indica su plazo de caducidad en el momento de abrir el cajón (orientativamente entre 7 y 14 días). Pasado ese plazo sin canjear, el premio se pierde sin derecho a compensación. Los premios no son acumulables entre sí ni canjeables por dinero.',
  },
  {
    title: '6. EL GORDO y EL BAÚL: sorteos periódicos y condición de entrega',
    body: 'Cada cajón abierto, además del premio instantáneo, es una participación automática en dos sorteos adicionales: EL BAÚL, un premio físico que se sortea una vez al mes entre todas las aperturas del mes natural, y EL GORDO, un premio de servicio que se sortea una vez por temporada entre todas las aperturas de esa temporada. Participar en ambos no exige nada adicional: toda apertura cuenta por igual. Su entrega, sin embargo, está sujeta a una condición particular, porque los dos se disfrutan físicamente en una farmacia: solo puede recibirlos quien, en la fecha del sorteo correspondiente, sea titular o cotitular de una oficina de farmacia abierta al público en España; no se entregarán a empleados, colaboradores ni a personas sin esa vinculación, sin perjuicio de que su participación en el resto de la Rebotica siga siendo válida en todo caso. farmapro podrá solicitar al ganador una acreditación razonable de esa condición antes de formalizar la entrega. EL BAÚL consiste en un desayuno dulce para el equipo de la farmacia ganadora (valor aproximado de 45 euros), acompañado únicamente de una tarjeta de la Rebotica, sin personalización. Se entrega única y exclusivamente en la oficina de farmacia del ganador, dentro de su horario de apertura, y nunca en domicilios particulares ni a terceros. Los dos premios se comunican al ganador por correo electrónico, en la dirección asociada a su cuenta del portal. En el caso de EL BAÚL, la comunicación informa de que ha resultado ganador sin anticipar el contenido ni el día de la entrega, que sigue siendo una sorpresa, y le solicita el nombre y la dirección de su oficina de farmacia, un teléfono de contacto y la confirmación de su condición de titular o cotitular, que farmapro podrá comprobar por medios razonables (datos de la cuenta del portal y registros públicos o colegiales). EL GORDO (la Auditoría Farmacia Silenciosa) se ejecuta en esa misma farmacia según el protocolo propio del servicio. Si por falta de disponibilidad no pudiera ejecutarse, farmapro podrá sustituir EL GORDO por otro premio de valor igual o superior, que comunicará al ganador. Si el ganador no reúne la condición de titular, no la acredita o no facilita los datos necesarios para la entrega en el plazo de siete (7) días naturales desde la comunicación del premio, renuncia a él, o la entrega o ejecución no puede completarse por causas a él imputables o por no constar en su cuenta una oficina de farmacia identificable, el premio se declara desierto respecto de ese ganador y se repite el sorteo entre las restantes participaciones del mismo periodo, aplicándose estas mismas condiciones. Ambos premios son personales e intransferibles y el ganador no puede canjearlos por dinero ni por otros premios.',
  },
  {
    title: '7. Protección de datos',
    body: 'Los datos tratados son los del registro en el portal (email y los que el participante facilite voluntariamente). La base legal es el consentimiento explícito otorgado en el registro, con doble comprobación (aviso legal / RGPD y comunicaciones comerciales) y registro de la versión de texto aceptada, fecha, origen e IP. Los premios los entrega siempre farmapro: los partners que patrocinan una campaña no reciben en ningún caso datos de los participantes ni de los ganadores. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a somos@farmapro.es.',
  },
  {
    title: '8. Modificación y cancelación',
    body: 'farmapro se reserva el derecho a modificar estas bases o cancelar una campaña por causas justificadas (técnicas, de disponibilidad de premios o de fuerza mayor), publicando el cambio en esta misma página con antelación razonable siempre que sea posible.',
  },
  {
    title: '9. Legislación aplicable',
    body: 'Estas bases se rigen por la legislación española. Cualquier controversia se someterá a los juzgados y tribunales que correspondan según la normativa de protección de consumidores y usuarios aplicable.',
  },
  {
    title: '10. Contacto',
    body: 'Para cualquier duda sobre esta mecánica, escribe a somos@farmapro.es.',
  },
];

export default function ReboticaBasesLegales() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/70 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link to="/rebotica" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Volver a la Rebotica
          </Link>
          <img src="/logo-farmapro.svg" alt="farmapro" className="h-6" />
        </div>
      </header>

      <div className="container mx-auto max-w-2xl px-4 py-14">
        <h1 className="text-3xl font-bold">Bases legales de la Rebotica</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Próxima apertura de campaña: {REBOTICA_NEXT_OPENING.dateLabel}. Estas bases aplican a todas
          las campañas de la Rebotica mientras no se indique lo contrario en una campaña concreta.
        </p>

        <div className="mt-8 space-y-8">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
