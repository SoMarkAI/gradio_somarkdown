import somarkdownCssText from "somarkdown/dist/somarkdown.css?raw";

const STYLE_ID = "somarkdown-page-styles";

// Browsers ignore @property inside a shadow root, so these rules go into the page
export function addPageStyles(): void {
	if (document.getElementById(STYLE_ID)) return;

	const style = document.createElement("style");
	style.id = STYLE_ID;
	style.textContent = (somarkdownCssText.match(/@property\s[^{]+\{[^}]*\}/g) ?? []).join("\n");
	document.head.appendChild(style);
}
