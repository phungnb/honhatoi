/**
 * Danh xưng các đời trên và dưới một người "mốc" trong gia phả.
 *
 * Nguyên tắc: chỉ gán tên tiếng Việt có nguồn rõ (cha, ông, cụ/cố, kỵ/sơ;
 * con, cháu, chắt, chút, chít). Xa hơn thì ghi "trên/dưới N đời", không
 * gán tên Hán (thiên tổ, liệt tổ, vân tôn…) vì người Việt không dùng để
 * xưng hô và các tên phía trên còn thiếu nguồn cổ. Chi tiết và nguồn: trang
 * /app/danh-xung.
 *
 * Thuần túy, không phụ thuộc React, để dùng chung cho sơ đồ cây, danh sách
 * theo đời và trang tra cứu.
 */

export type Mien = "bac" | "nam";

export interface DongDoi {
  /** Cách mình bao nhiêu đời (1 = cha/con). */
  cach: number;
  /** Tên tiếng Việt; null khi không có tên thuần Việt. */
  viet: string | null;
  /** Cách gọi miền Nam nếu khác. */
  vietNam?: string;
  hanViet: string;
  chuHan: string;
  /** Mức tin cậy của tên Hán Việt. */
  nguon: "nhi-nha" | "han-thu" | "lan-truyen";
  ghiChu?: string;
}

/** Chín đời phía trên, tính từ cha (không tính bản thân). */
export const DOI_TREN: DongDoi[] = [
  { cach: 1, viet: "Cha (Bố, Ba)", hanViet: "Phụ / Khảo", chuHan: "父 / 考", nguon: "nhi-nha" },
  { cach: 2, viet: "Ông", hanViet: "Tổ / Vương phụ", chuHan: "祖 / 王父", nguon: "nhi-nha" },
  {
    cach: 3,
    viet: "Cụ",
    vietNam: "Cố",
    hanViet: "Tằng tổ",
    chuHan: "曾祖",
    nguon: "nhi-nha",
  },
  {
    cach: 4,
    viet: "Kỵ",
    vietNam: "Sơ",
    hanViet: "Cao tổ",
    chuHan: "高祖",
    nguon: "nhi-nha",
  },
  { cach: 5, viet: null, hanViet: "Thiên tổ", chuHan: "天祖", nguon: "lan-truyen" },
  { cach: 6, viet: null, hanViet: "Liệt tổ", chuHan: "烈祖", nguon: "lan-truyen" },
  { cach: 7, viet: null, hanViet: "Thái tổ", chuHan: "太祖", nguon: "lan-truyen" },
  { cach: 8, viet: null, hanViet: "Viễn tổ", chuHan: "遠祖", nguon: "lan-truyen" },
  {
    cach: 9,
    viet: null,
    hanViet: "Tị tổ",
    chuHan: "鼻祖",
    nguon: "lan-truyen",
    ghiChu: "Nghĩa gốc là ông tổ đầu tiên (thủy tổ), không phải một đời có số cố định.",
  },
];

/** Chín đời phía dưới, tính từ con. */
export const DOI_DUOI: DongDoi[] = [
  { cach: 1, viet: "Con", hanViet: "Tử", chuHan: "子", nguon: "nhi-nha" },
  { cach: 2, viet: "Cháu", hanViet: "Tôn", chuHan: "孫", nguon: "nhi-nha" },
  { cach: 3, viet: "Chắt", hanViet: "Tằng tôn", chuHan: "曾孫", nguon: "nhi-nha" },
  {
    cach: 4,
    viet: "Chút",
    hanViet: "Huyền tôn",
    chuHan: "玄孫",
    nguon: "nhi-nha",
    ghiChu: "Có nơi gọi đời này là Chít.",
  },
  {
    cach: 5,
    viet: "Chít",
    hanViet: "Lai tôn",
    chuHan: "來孫",
    nguon: "nhi-nha",
    ghiChu: "Chuỗi “con, cháu, chắt, chút, chít” là cách nói dân gian phổ biến; chưa thấy sách chuẩn ghi Chít là đời thứ 5.",
  },
  { cach: 6, viet: null, hanViet: "Côn tôn", chuHan: "晜孫", nguon: "nhi-nha" },
  { cach: 7, viet: null, hanViet: "Nhưng tôn", chuHan: "仍孫", nguon: "nhi-nha" },
  { cach: 8, viet: null, hanViet: "Vân tôn", chuHan: "雲孫", nguon: "nhi-nha" },
  {
    cach: 9,
    viet: null,
    hanViet: "Nhĩ tôn",
    chuHan: "耳孫",
    nguon: "han-thu",
    ghiChu: "Chú giải Hán thư hiểu khác nhau (chắt, con của huyền tôn, hoặc ngang nhưng tôn); xếp vào đời 9 là theo bảng lan truyền.",
  },
];

/**
 * Nhãn ngắn cho cả một hàng đời so với mốc, VD "Ông bà", "Con", "Trên 6 đời".
 * lech = đời của hàng − đời của mốc (âm: phía trên).
 */
export function bacSoVoiMoc(lech: number, mien: Mien = "bac"): string {
  if (lech === 0) return "Ngang mốc";
  const n = Math.abs(lech);
  if (lech < 0) {
    const ten = ["", mien === "nam" ? "Ba má" : "Cha mẹ", "Ông bà", mien === "nam" ? "Cố" : "Cụ", mien === "nam" ? "Sơ" : "Kỵ"];
    return n < ten.length ? ten[n] : `Trên ${n} đời`;
  }
  const ten = ["", "Con", "Cháu", "Chắt", "Chút", "Chít"];
  return n < ten.length ? ten[n] : `Dưới ${n} đời`;
}

/** Danh xưng của một người trực hệ (tổ tiên hoặc con cháu ruột) so với mốc. */
export function xungTrucHe(lech: number, gender: string | null | undefined, mien: Mien = "bac"): string {
  const nam = gender === "male";
  const nu = gender === "female";
  const g = (m: string, f: string, k: string) => (nam ? m : nu ? f : k);
  const n = Math.abs(lech);
  if (lech === 0) return "Mốc";
  if (lech < 0) {
    if (n === 1) return mien === "nam" ? g("Ba", "Má", "Ba/Má") : g("Cha", "Mẹ", "Cha/Mẹ");
    if (n === 2) return g("Ông", "Bà", "Ông/Bà");
    if (n === 3) return mien === "nam" ? g("Ông cố", "Bà cố", "Cố") : g("Cụ ông", "Cụ bà", "Cụ");
    if (n === 4) return mien === "nam" ? g("Ông sơ", "Bà sơ", "Sơ") : g("Ông kỵ", "Bà kỵ", "Kỵ");
    return `Tổ trên ${n} đời`;
  }
  const ten = ["", "Con", "Cháu", "Chắt", "Chút", "Chít"];
  return n < ten.length ? ten[n] : `Dưới ${n} đời`;
}

/**
 * Tìm tổ tiên và con cháu ruột của mốc theo quan hệ cha mẹ – con, kèm số đời
 * lệch (âm: phía trên). Vợ/chồng của tổ tiên trực hệ (VD bà nội khi cây chỉ
 * nối cháu với ông) được tính cùng đời với người đó. Nếu một người tới được
 * bằng nhiều đường thì lấy đường gần nhất.
 */
export function trucHe(
  mocId: string,
  parents: Map<string, string[]>,
  children: Map<string, string[]>,
  spouses: Map<string, string[]>,
): Map<string, number> {
  const out = new Map<string, number>([[mocId, 0]]);
  const di = (ke: Map<string, string[]>, buoc: number, kemVoChong: boolean) => {
    let tang = [mocId];
    let lech = 0;
    while (tang.length && Math.abs(lech) < 60) {
      lech += buoc;
      const next: string[] = [];
      for (const id of tang)
        for (const k of ke.get(id) ?? []) {
          if (out.has(k)) continue;
          out.set(k, lech);
          next.push(k);
        }
      if (kemVoChong)
        for (const id of [...next])
          for (const s of spouses.get(id) ?? []) {
            if (out.has(s)) continue;
            out.set(s, lech);
            next.push(s);
          }
      tang = next;
    }
  };
  di(parents, -1, true);
  di(children, 1, false);
  return out;
}
