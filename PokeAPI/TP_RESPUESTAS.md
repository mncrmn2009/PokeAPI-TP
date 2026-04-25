# Pokédex App — TP React + TypeScript

## Descripción

Aplicación Pokédex que consume datos en tiempo real de la [PokéAPI](https://pokeapi.co/), construida con React, TypeScript y Tailwind CSS. La app implementa una arquitectura de tres niveles de componentes con responsabilidades bien delimitadas.

## Características

- ✅ Consume **PokéAPI** para obtener lista de 20 Pokémon iniciales
- ✅ **Grilla responsiva** con tarjetas de Pokémon
- ✅ Cada tarjeta muestra: imagen, nombre, tipos
- ✅ Al seleccionar un Pokémon: **estadísticas base** (HP, Ataque, Defensa, etc.)
- ✅ **Manejo de loading** con indicador visual (spinner + skeleton)
- ✅ **Manejo de errores** con mensajes claros al usuario
- ✅ **Estilos con Tailwind CSS** — clases utilitarias, diseño responsivo
- ✅ **TypeScript tipado** — sin errores de compilación

## Arquitectura — 3 Niveles de Componentes

```
┌─────────────────────────────────────────────┐
│  Level 1: App.tsx                           │
│  • Fetch inicial de lista (/pokemon?limit=20)
│  • Estado global: pokemons[], loading, error
│  • Selección de Pokémon (selected)          │
│  • Renderiza PokemonList                    │
└─────────────────────────────────────────────┘
          ↓ props: pokemons, selected, onSelect
┌─────────────────────────────────────────────┐
│  Level 2: PokemonList.tsx                   │
│  • Puramente presentacional (sin estado)    │
│  • Itera pokemons[] y renderiza PokemonCard │
│  • Pasa props individuales: name, isSelected│
└─────────────────────────────────────────────┘
          ↓ props: name, isSelected, onSelect
┌─────────────────────────────────────────────┐
│  Level 3: PokemonCard.tsx                   │
│  • Fetch individual de detalle (/pokemon/{name})
│  • Estado local: detail, loading            │
│  • Muestra: imagen, tipos, stats (cuando selected)
│  • Notifica clic → onSelect(name)           │
└─────────────────────────────────────────────┘
```

## Stack Tecnológico

- **React 19** + **TypeScript**
- **Vite** — bundler ultrarrápido
- **Tailwind CSS** — estilos utilitarios
- **PokéAPI** — datos públicos sin autenticación

## Instalación y Setup

```bash
# Instalar dependencias
npm install
npm install --save-dev tailwindcss @tailwindcss/vite

# Desarrollar
npm run dev

# Build producción
npm run build

# Verificar tipos
npx tsc --noEmit

# Lint
npm run lint
```

## Estructura de Archivos

```
src/
├── components/
│   ├── pokemon.ts          ← Interfaces TypeScript
│   ├── PokemonList.tsx     ← Level 2
│   └── PokemonCard.tsx     ← Level 3
├── App.tsx                 ← Level 1
├── index.css               ← Tailwind + estilos globales
└── main.tsx                ← Entry point
```

## Preguntas Conceptuales

### 1. ¿Por qué el estado de la lista de pokémon vive en App.tsx y no en PokemonList o PokemonCard?

Porque **App.tsx es el ancestro común** de ambos componentes. Si el estado viviera en PokemonList, los datos de la API no serían accesibles en PokemonCard. Si viviera en PokemonCard, cada tarjeta haría su propio fetch de lista (ineficiente e incorrecto).

El estado en App permite:
- **Fetch única**: Se obtiene la lista una sola vez al montar
- **Compartir datos**: Ambos componentes inferiores acceden a la misma lista
- **Comunicación vertical**: PokemonCard notifica cambios a App a través de callbacks (onSelect)

Es el patrón de **state lifting** — cuando dos componentes necesitan sincronizar estado, ese estado sube al ancestro común más cercano.

### 2. ¿Qué diferencia hay entre un componente presentacional y un contenedor? ¿A cuál categoría pertenece cada uno?

**Componente Presentacional:**
- No tiene estado propio (o solo estado UI menor como hover)
- Recibe datos por props
- Se enfoca en **cómo se ve** (UI/UX)
- Reutilizable, fácil de testear
- Ej: botones, cards, listas sin fetch

**Componente Contenedor (Smart):**
- Maneja estado, fetch, lógica
- Se enfoca en **cómo funcionan las cosas** (lógica)
- Conecta componentes presentacionales con datos
- Menos reutilizable

**Clasificación en este TP:**
- **App.tsx** → **Contenedor** (fetch, estado global, lógica de selección)
- **PokemonList.tsx** → **Presentacional** (solo itera y renderiza, sin fetch)
- **PokemonCard.tsx** → **Contenedor** (fetch de detalle, estado local loading/detail)

### 3. Si no pusieras [name] como dependencia del useEffect en PokemonCard, ¿qué problema concreto ocurriría?

**Problema:** El fetch **solo se ejecutaría al montar el componente**, nunca cuando la prop `name` cambia.

**Escenario real:**
1. Usuario hace clic en Bulbasaur → PokemonCard recibe name="bulbasaur"
2. useEffect sin dependencia corre → fetch de bulbasaur ✅
3. Usuario hace clic en Pikachu → name cambia a "pikachu"
4. **useEffect NO corre** (sin dependencia) → sigue mostrando datos de bulbasaur ❌
5. La UI está desincronizada de la prop

**Con [name]:**
- React detecta que name cambió
- Corre useEffect de nuevo
- Hace el nuevo fetch correctamente

Es **crítico** para que los efectos reaccionen a cambios en sus inputs.

### 4. ¿Por qué se usan dos interfaces distintas (PokemonListItem y PokemonDetail) en lugar de modelar todo con una sola?

Porque **los datos que devuelve cada endpoint son completamente distintos**:

```typescript
// Endpoint de lista: /pokemon?limit=20
// Devuelve objetos SIMPLES:
PokemonListItem {
  name: string;
  url: string;
}

// Endpoint de detalle: /pokemon/{name}
// Devuelve objetos COMPLEJOS:
PokemonDetail {
  id, name, height, weight, base_experience,
  types: [...],
  stats: [...],
  sprites: {...}
}
```

**Beneficios de dos interfaces:**
- **Type safety**: TypeScript se queja si confundes una con la otra
- **Claridad semántica**: Los nombres comunican qué contiene cada cosa
- **Facilita refactoring**: Si la API cambia, es claro qué interfaz actualizar
- **Testing**: Puedes mockear datos realistas para cada caso

Si usaras una sola interfaz grande, los campos serían opcionales (`?`), TypeScript no podría ayudarte, y tendrías que hacer casteos manuales 😩.

### 5. ¿Qué ventaja tiene que PokemonList no sepa nada de la API? ¿Cómo facilita eso el testing o la reutilización?

**Ventajas de "ignorancia de API":**

**Testing:**
```typescript
// PokemonList es FÁCIL de testear
// No necesitas mockear fetch ni HTTP
it('renders cards for each pokemon', () => {
  const mockPokemons = [
    { name: 'pikachu', url: '...' },
    { name: 'charizard', url: '...' }
  ];
  const { getByText } = render(
    <PokemonList
      pokemons={mockPokemons}
      selected="pikachu"
      onSelect={vi.fn()}
    />
  );
  expect(getByText('pikachu')).toBeInTheDocument();
});
```

Sin API calls adentro, el test es **instantáneo y determinístico**.

**Reutilización:**
- Podrías usar PokemonList para mostrar una **lista filtrada** sin cambiar el componente
- Podrías cambiar de API (PokéAPI → tu backend) sin tocar PokemonList
- Podrías usar PokemonList en otra app que obtenga datos de otro lado

**Principio SOLID — Single Responsibility:**
- PokemonList = responsable de: iterar y renderizar
- App = responsable de: fetch de datos

Si PokemonList hiciera fetch, estaría haciendo dos cosas → acoplado, difícil de cambiar, difícil de testear.

---

## Créditos

- **PokéAPI**: https://pokeapi.co/ — datos gratuitos y públicos
- **Tailwind CSS**: https://tailwindcss.com/ — framework CSS moderno
- **React**: https://react.dev/ — biblioteca de UI

---

**Materia**: Programación III | **Institución**: UTN TUPaD
