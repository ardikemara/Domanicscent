import meeting from "./meeting";
import presentasi from "./presentasi";
import date from "./date";
import dinner from "./dinner";
import party from "./party";
import weekend from "./weekend";
import outdoor from "./outdoor";
import malam from "./malam";
import pagi from "./pagi";
import siang from "./siang";
import unisex from "./unisex";
import pria from "./pria";
import wanita from "./wanita";
import khusus from "./khusus";

// Urutan di sini = urutan terbit (1 artikel per hari). Tambah hanya di ujung, supaya tanggal lama tidak bergeser.
export const suasanaArticles = [...meeting, ...presentasi, ...date, ...dinner, ...party, ...weekend, ...outdoor, ...malam, ...pagi, ...siang, ...unisex, ...pria, ...wanita, ...khusus];
