import { i as __toESM } from "../_runtime.mjs";
import { G as require_react, _ as createFileRoute, b as require_jsx_runtime, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-DmY_igRp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-lg font-semibold",
			children: "Algo salió mal"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
			children: errorMessage(error)
		})]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var profile = {
	name: "Luciano de la Peña",
	shortName: "Luciano",
	lastName: "de la Peña",
	monogram: "LdP",
	email: "luciano.delapena@gmail.com",
	location: "Buenos Aires",
	timezone: "America/Argentina/Buenos_Aires",
	github: "https://github.com/luciano130605",
	githubHandle: "luciano130605",
	linkedin: "https://www.linkedin.com/in/luciano-de-la-pe%C3%B1a-520095203/",
	site: "https://www.lucianodelapena.com/"
};
var nav = [
	{
		id: "intro",
		n: "01"
	},
	{
		id: "proyectos",
		n: "02"
	},
	{
		id: "educacion",
		n: "03"
	},
	{
		id: "cursos",
		n: "04"
	},
	{
		id: "habilidades",
		n: "05"
	},
	{
		id: "contacto",
		n: "06"
	}
];
var copy = {
	es: {
		role: "Estudiante de Desarrollo de Software",
		available: "Abierto a prácticas y primeros roles",
		locationLine: "Buenos Aires, Argentina",
		languages: "Español nativo · Inglés A2",
		intro: " Me gusta crear proyectos web, aprender nuevas tecnologías y seguir mejorando mis habilidades como desarrollador.",
		introLead: "Estudiante de Desarrollo de Software.",
		nav: {
			intro: "Inicio",
			proyectos: "Proyectos",
			educacion: "Educación",
			cursos: "Cursos",
			habilidades: "Habilidades",
			contacto: "Contacto"
		},
		sections: {
			proyectos: "Proyectos",
			proyectosNote: "Seleccionado",
			educacion: "Educación",
			cursos: "Cursos y certificaciones",
			habilidades: "Habilidades",
			contacto: "Contacto"
		},
		cta: {
			write: "Escribime",
			github: "GitHub",
			linkedin: "LinkedIn",
			copy: "Copiar email",
			copied: "Email copiado",
			repo: "Repo",
			live: "Web",
			cert: "Ver certificado",
			menu: "Menú",
			close: "Cerrar",
			skip: "Saltar al contenido",
			themeLight: "Tema claro",
			themeDark: "Tema oscuro",
			langEs: "Español",
			langEn: "English"
		},
		clockLabel: "Hora local",
		footerNote: "Hecho en Buenos Aires",
		projects: [
			{
				title: "Calendar",
				status: "En línea",
				kicker: "Página web",
				desc: "Calendario académico para organizar parciales, finales, trabajos prácticos y fechas importantes. Permite visualizar y gestionar las actividades de forma simple, con una interfaz minimalista y adaptable a distintos dispositivos.",
				points: [
					"Organización de parciales, finales y trabajos prácticos",
					"Visualización de fechas en calendario",
					"Interfaz responsive y minimalista"
				],
				tags: [
					"HTML",
					"CSS",
					"JavaScript"
				],
				image: "/projects/calendar.png",
				repo: "https://github.com/luciano130605/calendar",
				live: "https://luciano130605.github.io/calendar/"
			},
			{
				title: "Evently",
				status: "En línea",
				kicker: "Página web",
				desc: "Plataforma para crear y gestionar invitaciones digitales, entradas con código QR y diseños. Pensada para que un organizador arme el evento, lo comparta y controle el acceso desde un solo lugar.",
				points: [
					"Invitaciones digitales con diseño propio",
					"Entradas con código QR",
					"Gestión del evento en un solo tablero"
				],
				tags: [
					"React",
					"JavaScript",
					"Supabase"
				],
				image: "/projects/evently.png",
				repo: "https://github.com/luciano130605/evently",
				live: "https://evently-azure-six.vercel.app/"
			},
			{
				title: "SF Symbols",
				status: "En línea",
				kicker: "Página web",
				desc: "Explorador interactivo de íconos SF Symbols de Apple. Permite buscar, visualizar y comparar símbolos.",
				points: ["Exploración y búsqueda de íconos SF Symbols", "Vista previa de símbolos y sus variantes"],
				tags: [
					"HTML",
					"CSS",
					"JavaScript"
				],
				image: "/projects/sf-symbols.png",
				repo: "https://github.com/luciano130605/sf-symbol",
				live: "https://sf-symbol-theta.vercel.app/"
			},
			{
				title: "Sanguchería QR",
				status: "En línea",
				kicker: "Página web",
				desc: "Sistema de pedidos por QR para sangucherías. El cliente escanea el QR, pone su nombre y arma su sánguche desde el celular; recibe un comprobante con número, paga en la caja y recién ahí el pedido pasa a la cocina. Cuando está listo, el comprobante cambia de color y el celular vibra.",
				points: [
					"Armado paso a paso: de cero o partiendo de uno de la casa",
					"Pantallas de caja, cocina, llamador y panel del dueño",
					"Comprobante en vivo con tiempo estimado y calificación",
					"El precio lo calcula el servidor y se congela en el pedido"
				],
				tags: [
					"React",
					"TypeScript",
					"Tailwind",
					"Vercel Functions",
					"MongoDB"
				],
				image: "/projects/sanguches.png",
				repo: "https://github.com/luciano130605/sanguches",
				live: "https://sangucheria.qr.lucianodelapena.com/"
			},
			{
				title: "Dónde compro",
				status: "En línea",
				kicker: "Página web",
				desc: "Comparador de supermercados que permite comparar precios de productos y listas de compras entre distintas cadenas, encontrar las opciones más económicas y aprovechar descuentos bancarios. Utiliza datos oficiales de Precios Claros (SEPA) y catálogos online actualizados automáticamente.",
				points: [
					"Comparación de precios entre supermercados",
					"Listas de compras y cálculo del total",
					"Promociones y descuentos bancarios",
					"Actualización automática de precios",
					"Filtros por zona y supermercado"
				],
				tags: [
					"Astro",
					"React",
					"JavaScript",
					"Tailwind CSS",
					"Node.js",
					"Web Scraping"
				],
				image: "/projects/donde-compro.png",
				repo: "https://github.com/luciano130605/donde-comprar",
				live: "https://donde-comprar-nine.vercel.app"
			},
			{
				title: "Sensor de humedad",
				status: "En línea",
				kicker: "Página web",
				desc: "Sistema que mide la humedad de la tierra de una planta con una ESP32, con tablero web para ver el estado y ajustar la configuración.",
				points: ["Firmware en C++ para ESP32: lee el sensor de humedad, manda la mediana de varias muestras cada 15 minutos y permite cambiar la red wifi desde un portal propio.", "Backend en Node, TypeScript y Fastify con MongoDB: decide cuándo regar, ordena el riego al Sonoff y avisa al celular cuando hay que regar."],
				tags: [
					"ESP32",
					"React",
					"TypeScript",
					"Tailwind",
					"Fastify",
					"MongoDB",
					"IoT"
				],
				image: "/projects/sensor-humedad.png",
				repo: "https://github.com/luciano130605/riego-front",
				live: "https://riego-front.vercel.app"
			},
			{
				title: "Che",
				status: "En desarrollo",
				kicker: "Proyecto de tesis",
				desc: "Asistente inteligente para la organización de tareas y actividades mediante lenguaje natural. Permite crear y gestionar tareas por texto o voz, organizar la semana y recibir recordatorios personalizados a través de notificaciones, Telegram y Email.",
				points: [
					"Creación de tareas mediante lenguaje natural e IA",
					"Organización semanal y gestión de actividades",
					"Recordatorios mediante notificaciones push, Telegram y Email"
				],
				tags: [
					"Tailwind",
					"TypeScript",
					"React",
					"Node.js"
				],
				image: "/projects/che.png",
				repo: "https://github.com/luciano130605/frontend-che",
				live: "https://frontend-che.vercel.app/"
			}
		],
		education: [{
			title: "Tecnicatura en Desarrollo de Software",
			school: "IFTS N°11",
			dates: "2024 — Actual"
		}],
		courses: [
			{
				title: "Cloud Foundations — Training Badge",
				org: "AWS Academy",
				year: "2026",
				href: "https://www.credly.com/badges/03ea76cc-4582-409e-a52d-458f830d363a/public_url"
			},
			{
				title: "Diseño UX",
				org: "Buenos Aires Aprende",
				year: "2025",
				href: "/certificados/ux.pdf"
			},
			{
				title: "Tester QA Manual",
				org: "Educación IT",
				year: "2025",
				href: "/certificados/qa.pdf"
			}
		],
		skillGroups: [
			{
				label: "Frontend",
				items: [
					"React",
					"TypeScript",
					"JavaScript",
					"HTML",
					"CSS",
					"Tailwind CSS"
				]
			},
			{
				label: "Backend",
				items: ["Node.js", "Express"]
			},
			{
				label: "Base de datos",
				items: ["MySQL", "MongoDB"]
			},
			{
				label: "Herramientas",
				items: [
					"Git",
					"GitHub",
					"Supabase",
					"Postman"
				]
			}
		],
		contactLead: "Si tenés un proyecto, una práctica o simplemente querés charlar sobre código, escribime."
	},
	en: {
		role: "Software Development student",
		available: "Open to internships and junior roles",
		locationLine: "Buenos Aires, Argentina",
		languages: "Native Spanish · English A2",
		intro: "I enjoy creating web projects, learning new technologies, and continuing to improve my skills as a developer.",
		introLead: "Software Development student.",
		nav: {
			intro: "Intro",
			proyectos: "Work",
			educacion: "Education",
			cursos: "Courses",
			habilidades: "Skills",
			contacto: "Contact"
		},
		sections: {
			proyectos: "Work",
			proyectosNote: "Selected",
			educacion: "Education",
			cursos: "Courses & certificates",
			habilidades: "Skills",
			contacto: "Contact"
		},
		cta: {
			write: "Email me",
			github: "GitHub",
			linkedin: "LinkedIn",
			copy: "Copy email",
			copied: "Email copied",
			repo: "Repo",
			live: "Web",
			cert: "View certificate",
			menu: "Menu",
			close: "Close",
			skip: "Skip to content",
			themeLight: "Light theme",
			themeDark: "Dark theme",
			langEs: "Español",
			langEn: "English"
		},
		clockLabel: "Local time",
		footerNote: "Made in Buenos Aires",
		projects: [
			{
				title: "Calendar",
				status: "Live",
				kicker: "Website",
				desc: "Academic calendar designed to organize exams, assignments, and important dates. Allows users to easily view and manage academic activities through a clean, minimalist interface that adapts to different devices.",
				points: [
					"Organization of exams, assignments, and deadlines",
					"Calendar-based date visualization",
					"Responsive and minimalist interface"
				],
				tags: [
					"HTML",
					"CSS",
					"JavaScript"
				],
				image: "/projects/calendar.png",
				repo: "https://github.com/luciano130605/calendar",
				live: "https://luciano130605.github.io/calendar/"
			},
			{
				title: "Evently",
				status: "Live",
				kicker: "Website",
				desc: "Platform for creating and managing digital invitations, QR code tickets, and custom designs. Built to help event organizers create, share, and manage their events and access control from a single place.",
				points: [
					"Custom-designed digital invitations",
					"QR code ticket generation",
					"Centralized event management dashboard"
				],
				tags: [
					"React",
					"JavaScript",
					"Supabase"
				],
				image: "/projects/evently.png",
				repo: "https://github.com/luciano130605/evently",
				live: "https://evently-azure-six.vercel.app/"
			},
			{
				title: "SF Symbols",
				status: "Live",
				kicker: "Website",
				desc: "Interactive explorer for Apple's SF Symbols icon library. Allows users to search, preview, and compare symbols and their variations.",
				points: ["SF Symbols browsing and search", "Symbol previews and variant comparison"],
				tags: [
					"HTML",
					"CSS",
					"JavaScript"
				],
				image: "/projects/sf-symbols.png",
				repo: "https://github.com/luciano130605/sf-symbol",
				live: "https://sf-symbol-theta.vercel.app/"
			},
			{
				title: "Sanguchería QR",
				status: "Live",
				kicker: "Website",
				desc: "QR ordering system for sandwich shops. Customers scan the QR code, enter their name and build their sandwich from their phone; they get a numbered receipt, pay at the counter, and only then does the order reach the kitchen. When it's ready, the receipt changes color and the phone vibrates.",
				points: [
					"Step-by-step builder: from scratch or starting from a house sandwich",
					"Cashier, kitchen, pickup display and owner dashboard screens",
					"Live receipt with estimated time and ratings",
					"Prices are calculated on the server and locked into each order"
				],
				tags: [
					"React",
					"TypeScript",
					"Tailwind",
					"Vercel Functions",
					"MongoDB"
				],
				image: "/projects/sanguches.png",
				repo: "https://github.com/luciano130605/sanguches",
				live: "https://sangucheria.qr.lucianodelapena.com/"
			},
			{
				title: "Where I Shop",
				status: "Live",
				kicker: "Website",
				desc: "Supermarket comparison tool that lets you compare product prices and shopping lists across different chains, find the best deals, and take advantage of bank discounts. It uses official Clear Price Information (SEPA) data and automatically updated online catalogs.",
				points: [
					"Price comparison between supermarkets",
					"Shopping lists and total calculation",
					"Promotions and bank discounts",
					"Automatic price updates",
					"Filters by area and supermarket"
				],
				tags: [
					"Astro",
					"React",
					"JavaScript",
					"Tailwind CSS",
					"Node.js",
					"Web Scraping"
				],
				image: "/projects/donde-compro.png",
				repo: "https://github.com/luciano130605/donde-comprar",
				live: "https://donde-comprar-nine.vercel.app"
			},
			{
				title: "Soil Moisture Sensor",
				status: "Live",
				kicker: "Website",
				desc: "A system that measures soil moisture for a plant using an ESP32, featuring a web dashboard to monitor status and adjust settings.",
				points: ["C++ firmware for ESP32: reads the moisture sensor, transmits the median value of multiple samples every 15 minutes, and allows for Wi-Fi network configuration via a dedicated portal.", "Backend built with Node, TypeScript, and Fastify, using MongoDB: determines when to water, triggers the Sonoff device, and sends notifications to your mobile phone when watering is required."],
				tags: [
					"ESP32",
					"React",
					"TypeScript",
					"Tailwind",
					"Fastify",
					"MongoDB",
					"IoT"
				],
				image: "/projects/sensor-humedad.png",
				repo: "https://github.com/luciano130605/riego-front",
				live: "https://riego-front.vercel.app"
			},
			{
				title: "Che",
				status: "In Development",
				kicker: "Thesis Project",
				desc: "AI-powered assistant for organizing tasks and activities using natural language. Enables users to create and manage tasks through text or voice, plan their week, and receive personalized reminders via push notifications, Telegram, and email.",
				points: [
					"AI-powered task creation using natural language",
					"Weekly planning and task management",
					"Reminders via push notifications, Telegram, and email"
				],
				tags: [
					"Tailwind",
					"TypeScript",
					"React",
					"Node.js"
				],
				image: "/projects/che.png",
				repo: "https://github.com/luciano130605/frontend-che",
				live: "https://frontend-che.vercel.app/"
			}
		],
		education: [{
			title: "High school, sports orientation",
			school: "Instituto Comunicaciones",
			dates: "2018 — 2022"
		}],
		courses: [
			{
				title: "Cloud Foundations — Training Badge",
				org: "AWS Academy",
				year: "2026",
				href: "https://www.credly.com/badges/03ea76cc-4582-409e-a52d-458f830d363a/public_url"
			},
			{
				title: "UX Design",
				org: "Buenos Aires Aprende",
				year: "2025",
				href: "/certificados/ux.pdf"
			},
			{
				title: "Manual QA Tester",
				org: "Educación IT",
				year: "2025",
				href: "/certificados/qa.pdf"
			}
		],
		skillGroups: [
			{
				label: "Frontend",
				items: [
					"React",
					"TypeScript",
					"JavaScript",
					"HTML",
					"CSS",
					"Tailwind CSS"
				]
			},
			{
				label: "Backend",
				items: ["Node.js", "Express"]
			},
			{
				label: "Database",
				items: ["MySQL", "MongoDB"]
			},
			{
				label: "Tools",
				items: [
					"Git",
					"GitHub",
					"Supabase",
					"Postman"
				]
			}
		],
		contactLead: "If you have a project, an internship, or just want to talk about code — write to me."
	}
};
var SiteContext = (0, import_react.createContext)(null);
var LANG_KEY = "ldp-lang";
var THEME_KEY = "ldp-theme";
function applyTheme(theme) {
	document.documentElement.dataset.theme = theme;
}
function applyLang(lang) {
	document.documentElement.lang = lang === "es" ? "es" : "en";
}
function SiteProvider({ children }) {
	const [lang, setLangState] = (0, import_react.useState)("es");
	const [theme, setThemeState] = (0, import_react.useState)("light");
	(0, import_react.useEffect)(() => {
		const storedLang = window.localStorage.getItem(LANG_KEY);
		const storedTheme = window.localStorage.getItem(THEME_KEY);
		if (storedLang === "es" || storedLang === "en") {
			setLangState(storedLang);
			applyLang(storedLang);
		}
		if (storedTheme === "dark" || storedTheme === "light") {
			setThemeState(storedTheme);
			applyTheme(storedTheme);
		}
	}, []);
	const setLang = (0, import_react.useCallback)((next) => {
		setLangState(next);
		applyLang(next);
		window.localStorage.setItem(LANG_KEY, next);
	}, []);
	const setTheme = (0, import_react.useCallback)((next) => {
		setThemeState(next);
		applyTheme(next);
		window.localStorage.setItem(THEME_KEY, next);
	}, []);
	const toggleLang = (0, import_react.useCallback)(() => {
		setLang(lang === "es" ? "en" : "es");
	}, [lang, setLang]);
	const toggleTheme = (0, import_react.useCallback)(() => {
		setTheme(theme === "dark" ? "light" : "dark");
	}, [theme, setTheme]);
	const value = (0, import_react.useMemo)(() => ({
		lang,
		theme,
		t: copy[lang],
		setLang,
		setTheme,
		toggleLang,
		toggleTheme
	}), [
		lang,
		theme,
		setLang,
		setTheme,
		toggleLang,
		toggleTheme
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteContext.Provider, {
		value,
		children
	});
}
function useSite() {
	const ctx = (0, import_react.useContext)(SiteContext);
	if (!ctx) throw new Error("useSite must be used within SiteProvider");
	return ctx;
}
function ThemedToaster() {
	const { theme } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme,
		position: "bottom-center",
		toastOptions: { className: "!font-sans !bg-elevated !text-fg !border-transparent !shadow-[var(--shadow-border)]" }
	});
}
var styles_default = "/assets/styles-Du3jp75M.css";
var APP_NAME = "Luciano de la Peña";
var Route$1 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Luciano de la Peña — Software Developer" },
			{
				name: "description",
				content: "Software Developer y estudiante de Desarrollo de Software en Buenos Aires, Argentina"
			},
			{
				name: "author",
				content: APP_NAME
			},
			{
				name: "theme-color",
				content: "#f5f6f4"
			},
			{
				name: "robots",
				content: "index, follow"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:title",
				content: "Luciano de la Peña — Software Developer"
			},
			{
				property: "og:description",
				content: "Software Developer y estudiante de Desarrollo de Software en Buenos Aires, Argentina"
			},
			{
				property: "og:url",
				content: "https://tudominio.com"
			},
			{
				property: "og:image",
				content: "https://lucianodelapena.com/og.jpg"
			},
			{
				property: "og:locale",
				content: "es_AR"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "Luciano de la Peña — Software Developer"
			},
			{
				name: "twitter:description",
				content: "Software Developer y estudiante de Desarrollo de Software en Buenos Aires, Argentina"
			},
			{
				name: "twitter:image",
				content: "https://lucianodelapena.com/og.jpg"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "es",
		"data-theme": "light",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemedToaster, {})] }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter = () => import("./routes-BaivyWOQ.mjs");
var rootRouteChildren = { IndexRoute: createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter, "component") }).update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$1
}) };
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
export { profile as i, useSite as n, nav as r, router_exports as t };
