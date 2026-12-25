import meeting from "./meeting";
import presentasi from "./presentasi";
import date from "./date";
import dinner from "./dinner";
import party from "./party";
import weekend from "./weekend";
import outdoor from "./outdoor";

// Urutan di sini = urutan terbit (1 artikel per hari): BOFU, MOFU, MOFU, TOFU, TOFU per segmen.
export const suasanaArticles = [...meeting, ...presentasi, ...date, ...dinner, ...party, ...weekend, ...outdoor];
