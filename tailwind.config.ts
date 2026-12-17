import type {Config} from "tailwindcss";
export default {content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],theme:{extend:{colors:{ink:"#111111",blood:"#C92835",paper:"#F2F2F2",smoke:"#777777",neon:"#8B2FC9"},fontFamily:{display:["Anton","Archivo","sans-serif"],body:["Archivo","system-ui","sans-serif"]}}},plugins:[]} satisfies Config;
