const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const FORBIDDEN_PATHS = [
	{ name: "env file", regex: /(?:^|\/)\.env(?:\.(?!example$)[^/]+)?$/ },
	{ name: "envrc file", regex: /(?:^|\/)\.envrc$/ },
	{ name: "private key or certificate", regex: /\.(?:pem|key|p12|pfx|jks|keystore)$/i },
	{ name: "SSH private key", regex: /(?:^|\/)(?:id_rsa|id_ed25519)[^/]*$/ },
	{ name: "secrets file", regex: /(?:^|\/)(?:\.secrets|secrets\.(?:json|ya?ml))$/i },
	{ name: "credentials JSON", regex: /(?:^|\/)[^/]*(?:credentials|service-account)[^/]*\.json$/i },
	{ name: "AI config (opencode)", regex: /(?:^|\/)opencode\.jsonc?$/i },
	{ name: "AI config (.opencode/)", regex: /(?:^|\/)\.opencode\// },
	{ name: "AI config (.claude/)", regex: /(?:^|\/)\.claude\// },
	{ name: "AI local markdown", regex: /(?:^|\/)(?:CLAUDE|AGENTS)\.local\.md$/ },
	{ name: "local markdown note", regex: /\.local\.md$/ },
	{ name: "AI config (.cursor)", regex: /(?:^|\/)(?:\.cursor\/|\.cursorrules$)/ },
	{ name: "AI config (.codex/)", regex: /(?:^|\/)\.codex\// },
	{ name: "AI config (.gemini/)", regex: /(?:^|\/)\.gemini\// },
	{ name: "AI config (.superpowers/)", regex: /(?:^|\/)\.superpowers\// },
	{ name: "AI config (.aider)", regex: /(?:^|\/)\.aider[^/]*$/ },
	{ name: "AI config (.windsurf)", regex: /(?:^|\/)(?:\.windsurf\/|\.windsurfrules$)/ },
	{ name: "AI config (.cline)", regex: /(?:^|\/)(?:\.cline\/|\.clinerules$)/ },
	{ name: "AI config (.roo)", regex: /(?:^|\/)(?:\.roo\/|\.roorules$)/ },
	{ name: "AI config (.continue/)", regex: /(?:^|\/)\.continue\// },
	{ name: "AI config (.copilot/)", regex: /(?:^|\/)\.copilot\// },
	{ name: "MCP config", regex: /(?:^|\/)\.?mcp\.jsonc?$/i },
	{ name: "openspec directory", regex: /(?:^|\/)openspec\// },
	{ name: "OS artifact (.DS_Store/Thumbs.db)", regex: /(?:^|\/)(?:\.DS_Store|Thumbs\.db)$/ },
	{ name: "editor config (.vscode/.idea)", regex: /(?:^|\/)\.(?:vscode|idea)\// },
	{ name: "TypeScript build cache", regex: /\.tsbuildinfo$/ },
];

const SKIP_CONTENT_FILES = new Set([
	"package-lock.json",
	"scripts/check-secrets.js",
	".github/workflows/actions.lock",
]);

const SKIP_CONTENT_EXTENSIONS = new Set([
	".png",
	".jpg",
	".jpeg",
	".webp",
	".ico",
	".gif",
	".pdf",
	".odt",
	".docx",
	".woff",
	".woff2",
	".ttf",
	".eot",
	".svg",
]);

const CONTENT_RULES = [
	{ name: "private key block", regex: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/g },
	{ name: "AWS access key", regex: /\b(?:AKIA|ASIA|ABIA|ACCA)[0-9A-Z]{16}\b/g },
	{ name: "GitHub token", regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b/g },
	{ name: "PostHog token", regex: /\b(?:phc|phx)_[A-Za-z0-9_-]{20,}\b/g },
	{ name: "OpenAI/Anthropic key", regex: /\bsk-(?:proj-|ant-)[A-Za-z0-9_-]{20,}\b/g },
	{ name: "Stripe key", regex: /\b(?:sk|rk)_(?:live|test)_[0-9A-Za-z]{16,}\b/g },
	{ name: "Slack token", regex: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/g },
	{ name: "Google API key", regex: /\bAIza[0-9A-Za-z\-_]{35}\b/g },
	{ name: "SendGrid API key", regex: /\bSG\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\b/g },
	{ name: "npm token", regex: /\bnpm_[A-Za-z0-9]{20,}\b/g },
	{ name: "embedded URL credentials", regex: /https?:\/\/[^/\s:@"'`]+:[^/\s:@"'`]+@[^\s"'`]+/g },
	{ name: "hardcoded local home path", regex: /(?:\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/|C:\\Users\\[A-Za-z0-9._-]+\\)/g },
];

const MAX_BLOB_BYTES = 10 * 1024 * 1024;

function redact(value) {
	return `${value.slice(0, 6)}...`;
}

function checkFilePath(file) {
	const findings = [];
	for (const rule of FORBIDDEN_PATHS) {
		if (rule.regex.test(file)) {
			findings.push({
				file,
				line: null,
				rule: `forbidden path (${rule.name})`,
				sample: file,
			});
		}
	}
	return findings;
}

function checkContent(file, content) {
	const findings = [];
	const lines = content.split(/\r?\n/);

	for (let i = 0; i < lines.length; i += 1) {
		const line = lines[i];
		for (const rule of CONTENT_RULES) {
			rule.regex.lastIndex = 0;
			let match;
			while ((match = rule.regex.exec(line)) !== null) {
				findings.push({
					file,
					line: i + 1,
					rule: rule.name,
					sample: redact(match[0]),
				});
			}
		}
	}
	return findings;
}

function shouldSkipContent(file) {
	const ext = path.extname(file).toLowerCase();
	return SKIP_CONTENT_FILES.has(file) || SKIP_CONTENT_EXTENSIONS.has(ext);
}

function getTrackedFiles() {
	const output = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" });
	return output.split("\0").filter(Boolean);
}

function getStagedFiles() {
	const output = execFileSync(
		"git",
		["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"],
		{ encoding: "utf8" },
	);
	return output.split("\0").filter(Boolean);
}

function readStagedFile(file) {
	return execFileSync("git", ["show", `:${file}`], {
		encoding: "utf8",
		maxBuffer: MAX_BLOB_BYTES,
	});
}

function main(argv = process.argv.slice(2)) {
	const staged = argv.includes("--staged");
	const files = staged ? getStagedFiles() : getTrackedFiles();
	const violations = [];
	let scannedContentCount = 0;

	for (const file of files) {
		violations.push(...checkFilePath(file));

		if (shouldSkipContent(file)) {
			continue;
		}

		let content;
		if (staged) {
			content = readStagedFile(file);
		} else {
			if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
				continue;
			}
			content = fs.readFileSync(file, "utf8");
		}

		if (content.includes("\0")) {
			continue;
		}

		scannedContentCount += 1;
		violations.push(...checkContent(file, content));
	}

	if (violations.length > 0) {
		console.error(`Secret/hygiene check failed with ${violations.length} finding(s):`);
		for (const v of violations) {
			const location = v.line === null ? v.file : `${v.file}:${v.line}`;
			console.error(`  - ${location} [${v.rule}] (${v.sample})`);
		}
		process.exit(1);
	}

	const scopeLabel = staged ? "staged paths" : "tracked paths";
	console.log(
		`Secret/hygiene check passed (${files.length} ${scopeLabel}, ${scannedContentCount} text files scanned).`,
	);
}

if (require.main === module) {
	main();
}

module.exports = {
	checkFilePath,
	checkContent,
};
