
export type Language = "English" | "Spanish" | "French" | "German" | "Tamil" | "Malayalam" | "Unknown";
export const detectLanguage=(text:string):Language=>{
 if(/[அ-ஹ]/.test(text)) return "Tamil";
 if(/[അ-ൿ]/.test(text)) return "Malayalam";
 const lower=text.toLowerCase();
 if(/\b(hola|gracias|mañana)\b/.test(lower)) return "Spanish";
 if(/\b(bonjour|merci)\b/.test(lower)) return "French";
 if(/\b(hallo|danke)\b/.test(lower)) return "German";
 return "English";
};
export const smartReplies=(text:string)=> text.toLowerCase().includes("thank")?["You're welcome!","Anytime!","Happy to help."]:text.includes("?")?["Yes, sure.","Let me check.","Sounds good."]:["Okay 👍","Sounds good","Thanks!"];
export const summarize=(text:string)=>{const parts=text.split(/[.!?]\s+/).filter(Boolean);return parts.length>2?`${parts.slice(0,2).join(". ")}. Key points: ${parts.length} statements.`:text;};
export const translate=(text:string,target:string)=>`[${target}] ${text}`;
export const spamScore=(text:string)=>/(free money|click here|winner|urgent prize|crypto giveaway)/i.test(text)?0.92:0.04;
export const naturalLanguageSearch=(query:string)=>query.toLowerCase().replace(/\b(show|find|me|all|messages|about|from|sent)\b/g,"").trim();
