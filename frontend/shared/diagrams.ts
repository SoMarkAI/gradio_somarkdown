let loading: Promise<any> | undefined;

// Mermaid is large, so it is loaded only when the content has a diagram
export function loadMermaid(): Promise<any> {
	loading ??= import("mermaid").then(
		(module) => module.default,
		(error) => {
			loading = undefined;
			throw error;
		}
	);
	return loading;
}

// Counts the diagrams that SoMarkDown has rendered as source code
export function countUndrawnDiagrams(html: string): number {
	const template = document.createElement("template");
	template.innerHTML = html;
	return template.content.querySelectorAll(
		"pre.mermaid, code.language-mermaid"
	).length;
}
