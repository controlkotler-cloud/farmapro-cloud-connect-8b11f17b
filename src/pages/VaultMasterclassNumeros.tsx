import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VideoEmbed } from '@/components/media/VideoEmbed';

/**
 * Vault de la Rebotica · Masterclass 4 (premio del cajón de enero 2027).
 *
 * Misma regla que las masterclasses 1, 2 y 3: página OCULTA, sin menú ni
 * listado y solo con sesión. El enlace llega por el premio "Masterclass del
 * vault": el botón de /rebotica saca la ruta de la descripción del premio en BD
 * (ver rewardAction en Rebotica.tsx).
 *
 * VIDEO_URL vacío hasta tener el vídeo en Bunny. Mientras esté vacío, ningún
 * premio enlaza a esta ruta.
 */
const VIDEO_URL = '';

const NUMEROS = [
  { n: '1', nombre: 'Venta libre frente a receta', idea: 'Cuánto de lo que vendes depende de ti. Si la venta libre crece, el negocio es más tuyo.' },
  { n: '2', nombre: 'Operaciones', idea: 'Cuántos tiques has hecho en el mes. Te dice si entra más gente o menos.' },
  { n: '3', nombre: 'Tique medio de venta libre', idea: 'Lo que se lleva cada persona cuando compra sin receta. Te dice si recomendáis o solo despacháis.' },
  { n: '4', nombre: 'Margen bruto en euros', idea: 'Los euros que quedan después de pagar el producto. Las nóminas se pagan con euros, no con porcentajes.' },
  { n: '5', nombre: 'Stock parado', idea: 'El valor de lo que lleva seis meses sin venderse. Es dinero tuyo en una estantería.' },
];

const RATO = [
  { nombre: 'Un día fijo', idea: 'La primera semana del mes, siempre el mismo día y a la misma hora. En la agenda, como una cita con un proveedor.' },
  { nombre: 'Una hoja, tres columnas', idea: 'Este mes, el mismo mes del año pasado y la diferencia. Cinco filas y nada más.' },
  { nombre: 'Una decisión', idea: 'Mira qué número se ha movido más y decide una sola cosa para el mes.' },
  { nombre: 'Dos minutos con el equipo', idea: 'Cuéntales un número, el que toque. Quien conoce el número empuja en la misma dirección.' },
];

export const VaultMasterclassNumeros = () => {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <Link
        to="/rebotica"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a la Rebotica
      </Link>

      <header className="mb-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
          <Lock className="h-3.5 w-3.5" />
          Vault de la Rebotica · solo sale de los cajones
        </div>
        <h1 className="font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl" style={{ textWrap: 'balance' }}>
          Tus números en 20 minutos al mes
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground" style={{ textWrap: 'pretty' }}>
          Masterclass de Alejandro Tellería, director de estrategia de farmapro. Unos 8 minutos para
          saber qué cinco números mirar cada mes, de dónde sacarlos y qué decidir con ellos, sin ser
          contable y sin perderte entre informes.
        </p>
      </header>

      {VIDEO_URL ? (
        <VideoEmbed url={VIDEO_URL} title="Ver la masterclass" className="rounded-xl" />
      ) : (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          El vídeo de esta masterclass se está terminando de montar. Vuelve en unos días.
        </div>
      )}

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-semibold text-foreground">Antes de darle al play</h2>
        <p className="mt-2 text-muted-foreground" style={{ textWrap: 'pretty' }}>
          Ten a mano una hoja en blanco y abierto tu programa de gestión. Al acabar vas a apuntar
          cinco números del mes pasado, y es más fácil con la pantalla delante.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold text-foreground">La caja sola engaña</h2>
        <p className="mt-2 text-foreground/90" style={{ textWrap: 'pretty' }}>
          Puedes vender más que el año pasado y ganar menos. La caja mezcla la receta, que no controlas,
          con la venta libre, que sí depende de ti. Las cuentas las hace tu asesoría; lo tuyo es mirar
          el negocio, y para eso bastan <strong>cinco números</strong>.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold text-foreground">Los cinco números</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-2">
          {NUMEROS.map((m) => (
            <li key={m.n} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-2xl italic text-brand-dark tabular-nums">{m.n}</span>
                <h3 className="text-lg font-semibold text-foreground">{m.nombre}</h3>
              </div>
              <p className="mt-2 text-sm text-foreground/90" style={{ textWrap: 'pretty' }}>{m.idea}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground" style={{ textWrap: 'pretty' }}>
          La regla para leerlos: cada número se compara con el mismo mes del año pasado, nunca con el
          mes anterior.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold text-foreground">El rato de los 20 minutos</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {RATO.map((p) => (
            <li key={p.nombre} className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-lg font-semibold text-foreground">{p.nombre}</h3>
              <p className="mt-2 text-sm text-foreground/90" style={{ textWrap: 'pretty' }}>{p.idea}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-xl border border-brand/20 bg-brand-soft p-6">
        <h2 className="font-serif text-xl font-semibold text-foreground">Tu siguiente paso</h2>
        <p className="mt-2 text-sm text-foreground/90" style={{ textWrap: 'pretty' }}>
          Hoy: pide a tu programa los cinco números del mes pasado y los del mismo mes del año anterior,
          y apúntalos en una hoja. Ya tienes hecha tu primera cita con los números.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/recursos">Ir a Recursos</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/formacion">Ir a Formación</Link>
          </Button>
        </div>
      </section>

      <p className="mt-10 text-xs text-muted-foreground">
        Este enlace es personal: te ha tocado en un cajón de la Rebotica. Un día fijo, una hoja y una
        decisión: con eso, ya llevas los números de tu farmacia.
      </p>
    </div>
  );
};

export default VaultMasterclassNumeros;
