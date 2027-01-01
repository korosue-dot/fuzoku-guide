"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useI18n, type Lang } from "@/lib/i18n";
import { getSupabaseClient } from "@/lib/supabase";

const STR: Record<Lang, Record<string, string>> = {
  en: { title: "Report / request a correction", intro: "Tell us if a listing is wrong, closed, or if foreigner acceptance has changed. Venue owners are welcome too. We check official sources before updating.", venue: "Venue name (if known)", type: "Type", correction: "Correction", closed: "Closed / no longer exists", acceptance: "Foreigner acceptance changed", other: "Other", message: "Details", contact: "Your email (optional, for follow-up)", send: "Send report", sending: "Sending…", done: "Thank you. Your report was received.", error: "Could not send. Please try again later." },
  ja: { title: "修正・報告フォーム", intro: "掲載情報の誤り、閉店、外国人受け入れ状況の変化などをお知らせください。店舗関係者の方も歓迎します。更新前に公式情報で確認します。", venue: "店舗名（分かれば）", type: "種別", correction: "情報の修正", closed: "閉店・存在しない", acceptance: "外国人受け入れ状況の変化", other: "その他", message: "詳細", contact: "メールアドレス（任意）", send: "送信する", sending: "送信中…", done: "ありがとうございました。報告を受け付けました。", error: "送信できませんでした。時間をおいて再度お試しください。" },
  zh: { title: "报告/更正", intro: "如果信息有误、店铺已关闭，或外国人接待情况发生变化，请告诉我们。我们会在更新前核实官方来源。", venue: "店铺名（如知道）", type: "类型", correction: "更正信息", closed: "已关闭", acceptance: "外国人接待情况变化", other: "其他", message: "详情", contact: "邮箱（可选）", send: "发送", sending: "发送中…", done: "谢谢，已收到您的报告。", error: "发送失败，请稍后再试。" },
  "zh-TW": { title: "報告/更正", intro: "如果資訊有誤、店鋪已關閉，或外國人接待情況發生變化，請告訴我們。我們會在更新前核實官方來源。", venue: "店鋪名（如知道）", type: "類型", correction: "更正資訊", closed: "已關閉", acceptance: "外國人接待情況變化", other: "其他", message: "詳情", contact: "信箱（可選）", send: "傳送", sending: "傳送中…", done: "謝謝，已收到您的報告。", error: "傳送失敗，請稍後再試。" },
  hi: { title: "रिपोर्ट / सुधार", intro: "यदि जानकारी गलत है, स्थान बंद है, या विदेशियों की स्वीकृति बदल गई है तो बताएं। अपडेट से पहले हम आधिकारिक स्रोत जांचते हैं।", venue: "स्थान का नाम (यदि ज्ञात हो)", type: "प्रकार", correction: "सुधार", closed: "बंद", acceptance: "विदेशी स्वीकृति बदली", other: "अन्य", message: "विवरण", contact: "ईमेल (वैकल्पिक)", send: "भेजें", sending: "भेजा जा रहा है…", done: "धन्यवाद, रिपोर्ट मिल गई।", error: "भेज नहीं सका। बाद में प्रयास करें।" },
  vi: { title: "Báo cáo / sửa thông tin", intro: "Hãy cho chúng tôi biết nếu thông tin sai, địa điểm đã đóng, hoặc chính sách với khách nước ngoài thay đổi. Chúng tôi kiểm tra nguồn chính thức trước khi cập nhật.", venue: "Tên địa điểm (nếu biết)", type: "Loại", correction: "Sửa thông tin", closed: "Đã đóng", acceptance: "Thay đổi chính sách khách nước ngoài", other: "Khác", message: "Chi tiết", contact: "Email (không bắt buộc)", send: "Gửi", sending: "Đang gửi…", done: "Cảm ơn, đã nhận báo cáo.", error: "Không gửi được. Vui lòng thử lại sau." },
};

export function ReportForm() {
  const { lang } = useI18n();
  const s = STR[lang];
  const params = useSearchParams();
  const [venueName, setVenueName] = useState(params.get("venue") ?? "");
  const [type, setType] = useState("correction");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    setState("sending");
    const supabase = getSupabaseClient();
    if (!supabase) { setState("error"); return; }
    const { error } = await supabase.from("reports").insert({
      venue_name: venueName.trim() || null,
      report_type: type,
      message: message.trim().slice(0, 2000),
      contact: contact.trim() || null,
    });
    setState(error ? "error" : "done");
  }

  if (state === "done") return <div className="report-form"><h1>{s.title}</h1><p>{s.done}</p></div>;

  return (
    <div className="report-form">
      <h1>{s.title}</h1>
      <p>{s.intro}</p>
      <form onSubmit={submit}>
        <label>{s.venue}<input value={venueName} onChange={(e) => setVenueName(e.target.value)} maxLength={200} /></label>
        <label>{s.type}
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="correction">{s.correction}</option>
            <option value="closed">{s.closed}</option>
            <option value="acceptance">{s.acceptance}</option>
            <option value="other">{s.other}</option>
          </select>
        </label>
        <label>{s.message}<textarea required value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} rows={6} /></label>
        <label>{s.contact}<input type="email" value={contact} onChange={(e) => setContact(e.target.value)} maxLength={200} /></label>
        {state === "error" && <p className="muted">{s.error}</p>}
        <button type="submit" disabled={state === "sending"}>{state === "sending" ? s.sending : s.send}</button>
      </form>
    </div>
  );
}
