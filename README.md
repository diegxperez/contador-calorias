# Contador de Calorías 🍎🏃‍♂️

Una aplicación web desarrollada con React, TypeScript y Vite para llevar un registro diario de las calorías consumidas y quemadas.

## 🚀 Lo que aprendimos en este proyecto

Durante el desarrollo de esta aplicación, se aplicaron y consolidaron los siguientes conceptos:

- **Custom Hooks**: Creación de `useActivities` para extraer y encapsular toda la lógica del estado (acciones de agregar, editar, eliminar), manteniendo los componentes limpios y enfocados únicamente en la UI.
- **Manejo de Estado Complejo**: Uso de `useState` para manejar arrays de objetos (las actividades) y el estado de formularios (DraftActivity).
- **Estado Derivado con `useMemo`**: Cálculo automático del total de calorías consumidas, quemadas y el balance total. El uso de `useMemo` optimiza el rendimiento para que estas sumas solo se recalculen cuando el array de actividades cambia realmente.
- **Persistencia de Datos**: Integración con `localStorage` mediante `useEffect` para inicializar y guardar las actividades. Esto permite que la información persista incluso al recargar la página.
- **Formularios Controlados**: Manejo eficiente de inputs y selects en React, controlando problemas comunes de UX (por ejemplo, previniendo que el valor de un `input type="number"` cambie accidentalmente al hacer scroll).
- **TypeScript**: Tipado estricto mediante interfaces (`Activity`, `DraftActivity`), eventos de formulario (`FormEvent`, `ChangeEvent`) y propiedades de componentes para un código más robusto y sin errores de ejecución.
- **Tailwind CSS**: Creación de interfaces modernas, responsivas y atractivas utilizando clases de utilidad.

## 🛠️ Tecnologías Utilizadas

- React
- TypeScript
- Vite
- TailwindCSS
- pnpm

## 💻 Cómo correr el proyecto en local

Sigue estos pasos para clonar y ejecutar el proyecto en tu entorno local:

1. **Clona el repositorio e ingresa al directorio:**
   ```bash
   git clone <url-del-repositorio>
   cd contador-calorias
   ```

2. **Instala las dependencias:**
   Este proyecto utiliza `pnpm` como gestor de paquetes. Si no lo tienes, puedes instalarlo globalmente con `npm install -g pnpm`.
   ```bash
   pnpm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   pnpm run dev
   ```

4. **Abre la aplicación:**
   Una vez que el servidor inicie, Vite te proporcionará una URL local (generalmente `http://localhost:5173/`). Haz clic en ella o ábrela en tu navegador.
