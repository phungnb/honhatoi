import type { Metadata } from "next";
import Link from "next/link";
import { DOI_DUOI, DOI_TREN, DongDoi } from "@/lib/danh-xung";

export const metadata: Metadata = { title: "Danh xưng các đời · Họ Nhà Tôi" };

const NGUON: Record<DongDoi["nguon"], string> = {
  "nhi-nha": "Nhĩ Nhã",
  "han-thu": "Hán thư (chú giải)",
  "lan-truyen": "Bảng lan truyền, chưa có sách cổ",
};

function Bang({ rows, tren }: { rows: DongDoi[]; tren: boolean }) {
  const ordered = tren ? [...rows].reverse() : rows;
  const banThan = (
    <tr className="ban-than" key="ban-than">
      <td>—</td>
      <td>Bản thân (Ta)</td>
      <td>Kỷ</td>
      <td className="han">己</td>
      <td>Mốc để tính</td>
    </tr>
  );
  return (
    <div className="bang-cuon">
      <table className="bang-doi">
        <thead>
          <tr>
            <th>Cách</th>
            <th>Người Việt gọi</th>
            <th>Hán Việt</th>
            <th>Chữ Hán</th>
            <th>Nguồn tên Hán</th>
          </tr>
        </thead>
        <tbody>
          {!tren && banThan}
          {ordered.map((r) => (
            <tr key={r.cach}>
              <td style={{ whiteSpace: "nowrap" }}>
                {tren ? "Trên" : "Dưới"} {r.cach}
              </td>
              <td>
                {r.viet ? (
                  <strong>
                    {r.viet}
                    {r.vietNam ? ` (miền Nam: ${r.vietNam})` : ""}
                  </strong>
                ) : (
                  <span className="muted-text">{tren ? `Tổ tiên trên ${r.cach} đời` : `Hậu duệ dưới ${r.cach} đời`}</span>
                )}
                {r.ghiChu && <span className="ghi-chu">{r.ghiChu}</span>}
              </td>
              <td>{r.hanViet}</td>
              <td className="han">{r.chuHan}</td>
              <td>{NGUON[r.nguon]}</td>
            </tr>
          ))}
          {tren && banThan}
        </tbody>
      </table>
    </div>
  );
}

export default function DanhXungPage() {
  return (
    <article className="van-ban">
      <div className="page-head">
        <h1 className="page-title">Danh xưng các đời</h1>
        <p className="page-desc">
          Cha, ông, cụ, kỵ ở trên; con, cháu, chắt, chút, chít ở dưới. Xa hơn nữa thì gọi là gì, và
          cái gì có sách ghi, cái gì chỉ là truyền miệng.
        </p>
      </div>

      <p style={{ marginBottom: 12 }}>
        <Link className="btn primary" href="/app/gia-pha">
          Xem trên cây gia phả của họ mình
        </Link>
      </p>
      <p className="muted-text">
        Trên cây, chọn một người làm mốc: cột Đời sẽ hiện mỗi hàng là bậc gì so với người đó, tổ tiên
        và con cháu ruột có nhãn danh xưng.
      </p>

      <h2>Chín đời phía trên</h2>
      <Bang rows={DOI_TREN} tren />

      <h2>Chín đời phía dưới</h2>
      <Bang rows={DOI_DUOI} tren={false} />

      <h2>Cách đếm cho đúng</h2>
      <ul>
        <li>
          “Mười tám đời” là 9 đời trên cộng 9 đời dưới, <strong>không tính bản thân</strong>. Nhiều bài
          lan truyền tính bản thân vào 9 đời trên nên chỉ còn 8 đời dưới, và bỏ sót Liệt tổ (giữa Thiên
          tổ và Thái tổ) hoặc Côn tôn (giữa Lai tôn và Nhưng tôn).
        </li>
        <li>
          Cụ là cha của ông, kỵ là cha của cụ. Kỵ và Cao tổ là <strong>cùng một đời</strong>, không phải
          hai bậc.
        </li>
        <li>
          “Đời thứ N” ghi trong gia phả đếm từ thủy tổ (người lập họ là đời 1) trở xuống, khác với danh
          xưng tương đối ở trên, vốn tính từ chính mình.
        </li>
        <li>
          Thủy tổ (始祖) là người đầu tiên của dòng họ hay một chi, có thể cách mình 5 đời hay 20 đời.
          “Tị tổ” cũng mang nghĩa ấy nên không nên coi là một đời có số cố định.
        </li>
      </ul>

      <h2>Người Việt gọi thế nào</h2>
      <ul>
        <li>
          Phía trên: cha, ông, cụ (miền Nam: cố), kỵ (miền Nam: sơ). Trên kỵ thường gọi chung là tổ
          hoặc tổ tiên, không có từ riêng cho từng đời.
        </li>
        <li>
          Phía dưới: con, cháu, chắt, chút, chít. Có nơi gọi đời thứ 4 là chít thay vì chút. Từ đời thứ
          6 trở đi không có từ thuần Việt.
        </li>
        <li>
          Các tên Thiên tổ, Liệt tổ, Côn tôn, Vân tôn… là cách gọi trong sách Hán, người Việt không dùng
          khi xưng hô. Vì vậy app chỉ ghi “trên/dưới N đời” cho các đời đó.
        </li>
      </ul>

      <h2>Mức tin cậy</h2>
      <ul>
        <li>
          <strong>Có trong Nhĩ Nhã</strong> (爾雅, thiên Thích thân, từ điển cổ nhất của Trung Hoa): cha
          (khảo), ông (vương phụ), tằng tổ, cao tổ; và phía dưới: “con của con là tôn, con của tôn là tằng
          tôn, con của tằng tôn là huyền tôn, con của huyền tôn là lai tôn, con của lai tôn là côn tôn, con
          của côn tôn là nhưng tôn, con của nhưng tôn là vân tôn”.
        </li>
        <li>
          <strong>Nhĩ tôn</strong> chỉ có trong chú giải Hán thư, và các nhà chú giải hiểu khác nhau: Ứng
          Thiệu cho là con của huyền tôn, Lý Phỉ cho là chắt, Tấn Chước cho là chắt của huyền tôn
          (tức dưới 7 đời, ngang nhưng tôn). Nhan Sư Cổ cho rằng “nhĩ” và “nhưng” đọc gần nhau nên có thể
          chỉ là hai tên của một đời. Không cách hiểu nào trong số này ứng với đời thứ 9 như bảng lan truyền.
        </li>
        <li>
          <strong>Thiên tổ, Liệt tổ, Thái tổ, Viễn tổ, Tị tổ</strong>: Nhĩ Nhã chỉ ghi tới cao tổ. Các bảng
          “tổ tông mười tám đời” trên mạng Trung Quốc liệt kê năm tên này nhưng không dẫn được sách cổ nào
          xếp chúng thành các đời liên tiếp.
        </li>
      </ul>

      <h2>Nguồn tham khảo</h2>
      <ul>
        <li>
          Nhĩ Nhã, thiên Thích thân, mục Tông tộc:{" "}
          <a href="https://www.chineseclassic.com/content/453" target="_blank" rel="noreferrer">
            nguyên văn chữ Hán
          </a>
          .
        </li>
        <li>
          Toan Ánh, <em>Nếp cũ</em> (NXB Trẻ), trích trong{" "}
          <a
            href="https://znews.vn/cuu-toc-trong-quan-niem-cua-nguoi-viet-nam-la-the-nao-post1569446.html"
            target="_blank"
            rel="noreferrer"
          >
            “Cửu tộc trong quan niệm của người Việt Nam”
          </a>
          : Cao – Kỵ (có nơi gọi Sơ), Tằng – Cụ, Tổ – Ông, Khảo – Cha, Kỷ – Ta, Tử – Con, Tôn – Cháu,
          Tằng tôn – Chắt, Huyền tôn – Chút (có nơi gọi Chít).
        </li>
        <li>
          <a
            href="https://voh.com.vn/thuong-thuc/so-do-cach-xung-ho-trong-ho-hang-575769.html"
            target="_blank"
            rel="noreferrer"
          >
            VOH: Sơ đồ cách xưng hô trong họ hàng
          </a>{" "}
          (cụ/cố, kỵ/sơ theo miền).
        </li>
        <li>
          <a href="https://www.epochtimes.com/b5/9/4/15/n2495718.htm" target="_blank" rel="noreferrer">
            Bài về các cách hiểu chữ “nhĩ tôn”
          </a>{" "}
          (dẫn chú giải Hán thư, Huệ Đế kỷ).
        </li>
      </ul>
      <p className="muted-text">
        Cách gọi khác nhau theo vùng và theo từng nhà. Nhà bạn gọi khác thì cứ theo nhà mình; ở mục Tra
        vai vế trong Gia phả, bạn có thể tự đặt cách gọi riêng.
      </p>
    </article>
  );
}
