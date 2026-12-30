import fontCssText from "../assets/vendor/handwriting-font/handwriting-font.css?raw";

// The fonts have thousands of characters and are split into many files.
// Every file is loaded on its own, once one of its characters is shown.
const FONT_DIR = "../assets/vendor/handwriting-font/files/";
const FONT_FILES = import.meta.glob("../assets/vendor/handwriting-font/files/*.woff2", {
	import: "default",
	query: "?inline"
}) as Record<string, () => Promise<string>>;

interface FontPart {
	family: string;
	path: string;
	unicodeRange: string;
	ranges: number[][];
}

const FONT_FACE = /font-family:\s*'([^']+)'[^}]*url\(\.\/files\/([^)]+)\)[^}]*unicode-range:\s*([^;}]+)/g;

// Parts that have not been needed yet
let remainingParts: FontPart[] = Array.from(
	fontCssText.matchAll(FONT_FACE),
	([, family, name, unicodeRange]) => ({
		family,
		path: FONT_DIR + name,
		unicodeRange,
		ranges: unicodeRange.split(",").map((range) => {
			const [first, last = first] = range.trim().slice(2).split("-");
			return [parseInt(first, 16), parseInt(last, 16)];
		})
	})
);

async function loadPart({ family, path, unicodeRange }: FontPart): Promise<void> {
	const url = await FONT_FILES[path]();
	const face = new FontFace(family, `url("${url}") format("woff2")`, { unicodeRange });
	// Fonts have to be added to the page to work inside a shadow root
	document.fonts.add(await face.load());
}

export function loadHandwritingFont(root: Element): void {
	const text = Array.from(root.querySelectorAll(".handwriting"), (node) => node.textContent).join("");
	if (!text || typeof FontFace === "undefined") return;

	const characters = Array.from(new Set(text), (character) => character.codePointAt(0) as number);
	const isNeeded = ({ ranges }: FontPart): boolean =>
		ranges.some(([first, last]) => characters.some((code) => code >= first && code <= last));

	const neededParts = remainingParts.filter(isNeeded);
	remainingParts = remainingParts.filter((part) => !neededParts.includes(part));
	neededParts.forEach((part) => {
		loadPart(part).catch((error) => {
			console.error("Failed to load the handwriting font.", error);
		});
	});
}
