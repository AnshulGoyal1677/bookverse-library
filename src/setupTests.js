import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

// React Router's browser runtime expects these Web APIs in jsdom.
globalThis.TextEncoder ??= TextEncoder;
globalThis.TextDecoder ??= TextDecoder;
