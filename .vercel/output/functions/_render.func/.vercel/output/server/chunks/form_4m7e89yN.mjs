import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as setOnSetGetEnv, n as getEnv$1, t as createInvalidVariablesError } from "./runtime_E-0ehvbw.mjs";
// node_modules/astro/dist/env/validators.js
function getEnvFieldType(options) {
	const optional = options.optional ? options.default !== void 0 ? false : true : false;
	let type;
	if (options.type === "enum") type = options.values.map((v) => `'${v}'`).join(" | ");
	else type = options.type;
	return `${type}${optional ? " | undefined" : ""}`;
}
var stringValidator = ({ max, min, length, url, includes, startsWith, endsWith }) => (input) => {
	if (typeof input !== "string") return {
		ok: false,
		errors: ["type"]
	};
	const errors = [];
	if (max !== void 0 && !(input.length <= max)) errors.push("max");
	if (min !== void 0 && !(input.length >= min)) errors.push("min");
	if (length !== void 0 && !(input.length === length)) errors.push("length");
	if (url !== void 0 && !URL.canParse(input)) errors.push("url");
	if (includes !== void 0 && !input.includes(includes)) errors.push("includes");
	if (startsWith !== void 0 && !input.startsWith(startsWith)) errors.push("startsWith");
	if (endsWith !== void 0 && !input.endsWith(endsWith)) errors.push("endsWith");
	if (errors.length > 0) return {
		ok: false,
		errors
	};
	return {
		ok: true,
		value: input
	};
};
var numberValidator = ({ gt, min, lt, max, int }) => (input) => {
	const num = Number.parseFloat(input ?? "");
	if (isNaN(num)) return {
		ok: false,
		errors: ["type"]
	};
	const errors = [];
	if (gt !== void 0 && !(num > gt)) errors.push("gt");
	if (min !== void 0 && !(num >= min)) errors.push("min");
	if (lt !== void 0 && !(num < lt)) errors.push("lt");
	if (max !== void 0 && !(num <= max)) errors.push("max");
	if (int !== void 0) {
		const isInt = Number.isInteger(num);
		if (!(int ? isInt : !isInt)) errors.push("int");
	}
	if (errors.length > 0) return {
		ok: false,
		errors
	};
	return {
		ok: true,
		value: num
	};
};
var booleanValidator = (input) => {
	const bool = input === "true" ? true : input === "false" ? false : void 0;
	if (typeof bool !== "boolean") return {
		ok: false,
		errors: ["type"]
	};
	return {
		ok: true,
		value: bool
	};
};
var enumValidator = ({ values }) => (input) => {
	if (!(typeof input === "string" ? values.includes(input) : false)) return {
		ok: false,
		errors: ["type"]
	};
	return {
		ok: true,
		value: input
	};
};
function selectValidator(options) {
	switch (options.type) {
		case "string": return stringValidator(options);
		case "number": return numberValidator(options);
		case "boolean": return booleanValidator;
		case "enum": return enumValidator(options);
	}
}
function validateEnvVariable(value, options) {
	const isOptional = options.optional || options.default !== void 0;
	if (isOptional && value === void 0) return {
		ok: true,
		value: options.default
	};
	if (!isOptional && value === void 0) return {
		ok: false,
		errors: ["missing"]
	};
	return selectValidator(options)(value);
}
// \0virtual:astro:env/internal
var schema = {
	"RESEND_API_KEY": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	},
	"FORM_TO_EMAIL": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	},
	"FORM_FROM_EMAIL": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	},
	"SEND_ACKNOWLEDGMENT": {
		"context": "server",
		"access": "public",
		"default": true,
		"type": "boolean"
	},
	"TURNSTILE_SECRET_KEY": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	},
	"PUBLIC_TURNSTILE_SITE_KEY": {
		"context": "client",
		"access": "public",
		"optional": true,
		"type": "string"
	}
};
// \0astro:env/server
/** @returns {string} */
var getEnv = (key) => {
	return getEnv$1(key);
};
var _internalGetSecret = (key) => {
	const rawVariable = getEnv(key);
	const variable = rawVariable === "" ? void 0 : rawVariable;
	const options = schema[key];
	const result = validateEnvVariable(variable, options);
	if (result.ok) return result.value;
	const type = getEnvFieldType(options);
	throw createInvalidVariablesError(key, type, result);
};
setOnSetGetEnv(() => {
	RESEND_API_KEY = _internalGetSecret("RESEND_API_KEY");
	FORM_TO_EMAIL = _internalGetSecret("FORM_TO_EMAIL");
	FORM_FROM_EMAIL = _internalGetSecret("FORM_FROM_EMAIL");
	TURNSTILE_SECRET_KEY = _internalGetSecret("TURNSTILE_SECRET_KEY");
});
var RESEND_API_KEY = _internalGetSecret("RESEND_API_KEY");
var FORM_TO_EMAIL = _internalGetSecret("FORM_TO_EMAIL");
var FORM_FROM_EMAIL = _internalGetSecret("FORM_FROM_EMAIL");
var TURNSTILE_SECRET_KEY = _internalGetSecret("TURNSTILE_SECRET_KEY");
// src/lib/forms.ts
var DURATIONS = [
	"Under 3 months",
	"3 to 6 months",
	"6 to 12 months",
	"12 to 24 months",
	"Over 24 months",
	"Not sure yet"
];
var COVERAGE = [
	"Inside the trailers only",
	"Inside and outdoors",
	"Not sure"
];
var POWER = [
	"Yes",
	"Not yet",
	"Not sure"
];
var UPLOAD = {
	maxFiles: 3,
	maxTotalBytes: 4194304,
	accept: ".pdf,.png,.jpg,.jpeg",
	types: {
		"application/pdf": [
			37,
			80,
			68,
			70
		],
		"image/png": [
			137,
			80,
			78,
			71
		],
		"image/jpeg": [
			255,
			216,
			255
		]
	}
};
var LIMITS = {
	short: 120,
	medium: 200,
	long: 4e3
};
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var clean = (v) => typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim() : "";
/** Labels used in the email, in display order. */
var FIELD_LABELS = {
	quote: [
		["name", "Name"],
		["company", "Company"],
		["email", "Email"],
		["phone", "Phone"],
		["location", "Site location"],
		["start_date", "Expected start"],
		["duration", "Estimated duration"],
		["requirements", "What the site needs"],
		["trailers_users", "Trailers and users"],
		["coverage", "Coverage"],
		["existing_service", "Existing internet on or near site"],
		["power", "Power at the trailer"],
		["cameras", "Site cameras need to connect"],
		["redundancy", "Backup connection wanted"]
	],
	contact: [
		["name", "Name"],
		["company", "Company"],
		["email", "Email"],
		["phone", "Phone"],
		["message", "Message"]
	]
};
async function parseSubmission(form) {
	const kind = clean(form.get("kind")) === "contact" ? "contact" : "quote";
	const errors = {};
	const fields = {};
	const text = (name, opts = {}) => {
		const value = clean(form.get(name));
		const max = opts.max ?? LIMITS.short;
		if (!value && opts.required) errors[name] = opts.required;
		else if (value.length > max) errors[name] = `Keep this under ${max} characters.`;
		if (value) fields[name] = value;
	};
	const oneOf = (name, options, required) => {
		const value = clean(form.get(name));
		if (!value) {
			if (required) errors[name] = required;
			return;
		}
		if (!options.includes(value)) errors[name] = "Choose one of the listed options.";
		else fields[name] = value;
	};
	const flag = (name) => {
		if (clean(form.get(name))) fields[name] = "Yes";
	};
	text("name", { required: "Enter your name." });
	text("company", kind === "quote" ? { required: "Enter your company name." } : {});
	text("email", {
		required: "Enter your email address.",
		max: LIMITS.medium
	});
	if (fields.email && !EMAIL_RE.test(fields.email)) errors.email = "Enter an email address like name@company.com.";
	text("phone", { max: 40 });
	if (kind === "quote") {
		text("location", {
			required: "Enter the site location, such as an address or nearest town.",
			max: LIMITS.medium
		});
		text("start_date", {
			required: "Enter an expected start date. An estimate is fine.",
			max: 40
		});
		oneOf("duration", DURATIONS, "Choose how long you expect to need service.");
		text("requirements", {
			required: "Tell us briefly what the site needs.",
			max: LIMITS.long
		});
		text("trailers_users", { max: LIMITS.medium });
		oneOf("coverage", COVERAGE);
		text("existing_service", { max: LIMITS.medium });
		oneOf("power", POWER);
		flag("cameras");
		flag("redundancy");
	} else text("message", {
		required: "Enter a message.",
		max: LIMITS.long
	});
	const attachments = [];
	if (kind === "quote") {
		const files = form.getAll("drawings").filter((f) => f instanceof File && f.size > 0);
		const total = files.reduce((n, f) => n + f.size, 0);
		if (files.length > UPLOAD.maxFiles) errors.drawings = `Attach up to ${UPLOAD.maxFiles} files.`;
		else if (total > UPLOAD.maxTotalBytes) errors.drawings = "Attachments must be 4 MB or less in total. Email larger drawings after we reply.";
		else for (const file of files) {
			const buf = Buffer.from(await file.arrayBuffer());
			const type = Object.entries(UPLOAD.types).find(([, magic]) => magic.every((b, i) => buf[i] === b))?.[0];
			if (!type) {
				errors.drawings = `${file.name} isn't a PDF, PNG or JPG file.`;
				break;
			}
			const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 100) || "attachment";
			attachments.push({
				filename: safeName,
				contentType: type,
				content: buf
			});
		}
	}
	if (Object.keys(errors).length) return { errors };
	return {
		submission: {
			kind,
			fields,
			attachments
		},
		errors
	};
}
/** Bot checks that don't need a third party: honeypot field and minimum fill time. */
function looksAutomated(form) {
	if (clean(form.get("website"))) return true;
	const started = Number(clean(form.get("started_at")));
	return Number.isFinite(started) && started > 0 && Date.now() - started < 2500;
}
// src/lib/email.ts
var escape = (s) => s.replace(/[&<>"']/g, (c) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[c]);
var oneLine = (s) => s.replace(/[\r\n]+/g, " ").slice(0, 120);
function buildNotification(sub) {
	const rows = FIELD_LABELS[sub.kind].filter(([key]) => sub.fields[key]);
	const who = [sub.fields.name, sub.fields.company].filter(Boolean).join(", ");
	return {
		subject: oneLine(sub.kind === "quote" ? `Jobsite quote request: ${who} (${sub.fields.location ?? "location not given"})` : `Website enquiry: ${who}`),
		text: rows.map(([key, label]) => `${label}:\n${sub.fields[key]}`).join("\n\n") + (sub.attachments.length ? `\n\nAttachments: ${sub.attachments.map((a) => a.filename).join(", ")}` : ""),
		html: `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows.map(([key, label]) => `<tr><th align="left" valign="top" style="color:#173A24;border-bottom:1px solid #e5e5e5;white-space:nowrap">${escape(label)}</th><td style="border-bottom:1px solid #e5e5e5">${escape(sub.fields[key]).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`
	};
}
function buildAcknowledgment(sub) {
	const first = sub.fields.name.split(/\s+/)[0];
	const isQuote = sub.kind === "quote";
	return {
		subject: isQuote ? "We received your jobsite quote request" : "We received your message",
		text: [
			`Hi ${first},`,
			"",
			isQuote ? `Thanks for sending the details for ${sub.fields.location}. We'll review them and follow up to scope the deployment, usually with a few questions about the site.` : "Thanks for getting in touch. We'll read your message and reply by email.",
			"",
			"If anything changes in the meantime, reply to this email.",
			"",
			"BridgerPeak Technology",
			"Bozeman, MT"
		].join("\n")
	};
}
async function sendWithResend(args) {
	const res = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${args.apiKey}`,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			from: args.from,
			to: [args.to],
			reply_to: args.replyTo,
			subject: args.subject,
			text: args.text,
			html: args.html,
			attachments: args.attachments?.map((a) => ({
				filename: a.filename,
				content: a.content.toString("base64")
			}))
		}),
		signal: AbortSignal.timeout(1e4)
	});
	if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
// src/pages/api/form.ts
var form_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var PAGES = {
	quote: {
		form: "/request-quote",
		thanks: "/request-quote/thanks"
	},
	contact: {
		form: "/contact",
		thanks: "/contact/thanks"
	}
};
var POST = async ({ request, clientAddress }) => {
	const wantsJson = request.headers.get("accept")?.includes("application/json") ?? false;
	const reply = (status, body, redirect) => wantsJson ? new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" }
	}) : new Response(null, {
		status: 303,
		headers: { Location: redirect }
	});
	if (Number(request.headers.get("content-length") ?? 0) > 4718592) return reply(413, {
		ok: false,
		errors: { drawings: "Attachments must be 4 MB or less in total." }
	}, "/request-quote?status=error");
	let form;
	try {
		form = await request.formData();
	} catch {
		return reply(400, {
			ok: false,
			message: "The form could not be read. Try again."
		}, "/request-quote?status=error");
	}
	const pages = PAGES[form.get("kind") === "contact" ? "contact" : "quote"];
	if (looksAutomated(form)) return reply(200, {
		ok: true,
		redirect: pages.thanks
	}, pages.thanks);
	if (TURNSTILE_SECRET_KEY) {
		const token = form.get("cf-turnstile-response");
		if (!(await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
			method: "POST",
			body: new URLSearchParams({
				secret: TURNSTILE_SECRET_KEY,
				response: String(token ?? ""),
				remoteip: clientAddress
			}),
			signal: AbortSignal.timeout(8e3)
		}).then((r) => r.json()).catch(() => ({ success: false }))).success) return reply(400, {
			ok: false,
			message: "The spam check did not complete. Reload the page and try again."
		}, `${pages.form}?status=error`);
	}
	const { submission, errors } = await parseSubmission(form);
	if (!submission) return reply(422, {
		ok: false,
		errors
	}, `${pages.form}?status=invalid`);
	const notification = buildNotification(submission);
	if (!RESEND_API_KEY || !FORM_TO_EMAIL || !FORM_FROM_EMAIL) {
		console.error("[form] RESEND_API_KEY, FORM_TO_EMAIL or FORM_FROM_EMAIL is not set.");
		return reply(503, {
			ok: false,
			message: "The form is not accepting submissions right now. Email us instead."
		}, `${pages.form}?status=error`);
	}
	try {
		await sendWithResend({
			apiKey: RESEND_API_KEY,
			from: FORM_FROM_EMAIL,
			to: FORM_TO_EMAIL,
			replyTo: submission.fields.email,
			...notification,
			attachments: submission.attachments
		});
	} catch (err) {
		console.error("[form] Notification failed:", err);
		return reply(502, {
			ok: false,
			message: "Your request could not be sent. Try again, or email us directly."
		}, `${pages.form}?status=error`);
	}
	await sendWithResend({
		apiKey: RESEND_API_KEY,
		from: FORM_FROM_EMAIL,
		to: submission.fields.email,
		replyTo: FORM_TO_EMAIL,
		...buildAcknowledgment(submission)
	}).catch((err) => console.error("[form] Acknowledgment failed:", err));
	return reply(200, {
		ok: true,
		redirect: pages.thanks
	}, pages.thanks);
};
// \0virtual:astro:page:src/pages/api/form@_@ts
var page = () => form_exports;
export { page };
