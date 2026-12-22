import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const validInquiryTypes = new Set([
  "cosmetics-brand",
  "cosmetics-oem",
  "ai-consulting",
  "ai-training",
  "online-secretary",
  "other",
]);

function getInitialContactData() {
  if (typeof window === "undefined") {
    return { inquiryType: "", message: "", source: "" };
  }
  const params = new URLSearchParams(window.location.search);
  const inquiryType = params.get("inquiryType") ?? "";
  return {
    inquiryType: validInquiryTypes.has(inquiryType) ? inquiryType : "",
    message: params.get("diagnosis") ?? "",
    source: params.get("source") ?? "",
  };
}

export default function Contact() {
  useScrollReveal();
  const initialData = getInitialContactData();
  const [diagnosisSource] = useState(initialData.source);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiryType: initialData.inquiryType,
    message: initialData.message,
  });
  const [submitting, setSubmitting] = useState(false);

  const inquiryTypeLabels: Record<string, string> = {
    "cosmetics-brand": "化粧品ブランド開発・商品企画",
    "cosmetics-oem": "OEM連動・製造管理",
    "ai-consulting": "AI顧問サービス",
    "ai-training": "法人向けAI研修",
    "online-secretary": "オンライン秘書サービス",
    other: "その他",
  };
  const isCosmeticsInquiry = formData.inquiryType === "cosmetics-brand" || formData.inquiryType === "cosmetics-oem";
  const isAIInquiry = formData.inquiryType === "ai-training" || formData.inquiryType === "ai-consulting";
  const contactLead = isCosmeticsInquiry
    ? "化粧品開発のご相談を受け付けています。商品アイデアがまだ曖昧な段階でも、現在決まっていること・迷っていることから整理します。"
    : isAIInquiry ? "AI研修・活用支援のご相談を受け付けています。対象となる方、業務の課題、ご希望の時期を分かる範囲でお知らせください。" : "ご検討内容と希望する支援範囲をお知らせください。";
  const messagePlaceholder = isCosmeticsInquiry
    ? "例：作りたい商品カテゴリ、現在決まっていること、相談したいこと、発売希望時期、予算やロットの希望などをご記入ください"
    : isAIInquiry ? "例：対象部署・人数、現在のAI活用状況、相談したい業務、ご希望の時期・開催形式など" : "お問い合わせ内容をご記入ください";
  const sidebarFaqs = isCosmeticsInquiry
    ? [
        { q: "初回相談の料金と時間、相談できる内容を教えてください。", a: "初回相談は無料で、時間は60分です。作りたい化粧品のお話を伺いながら、商品企画、製造先の選定、試作、製造、発売までの流れをご説明します。何から始めればよいかもご相談いただけます。" },
        { q: "商品アイデアが曖昧でも相談できますか？", a: "はい。商品名・成分・OEM先が決まっていない段階からご相談いただけます。" },
        { q: "希望するロットから相談できますか？", a: "はい。商品カテゴリーや仕様を伺い、条件に合うOEM候補と実現可能な進め方を検討します。" },
        { q: "初回相談で何を伝えればいいですか？", a: "商品カテゴリ、届けたい相手、発売希望時期、予算感、今困っていることが分かる範囲であれば十分です。" },
      ]
    : isAIInquiry
      ? [
          { q: "AIに詳しくない社員も参加できますか？", a: "はい。現在の経験や業務内容を確認し、基礎から実務活用まで内容を調整します。" },
          { q: "自社の業務に合わせられますか？", a: "はい。対象となる部署や業務上の課題を伺い、扱うテーマや演習内容を設計します。" },
          { q: "開催形式は相談できますか？", a: "はい。対象人数やご希望を確認し、オンライン・対面などの実施方法をご相談のうえ決定します。" },
        ]
      : [
        { q: "お見積もりは無料ですか？", a: "はい、お見積もりは無料です。お気軽にお問い合わせください。" },
        { q: "相談内容がまだ固まっていなくても大丈夫ですか？", a: "はい。現在の状況と検討していることを、分かる範囲でお知らせください。" },
        { q: "どのサービスを選べばよいか分かりません", a: "「その他」を選び、ご相談内容をご記入ください。内容を確認してご案内します。" },
      ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.inquiryType || !formData.message) {
      toast.error("必須項目を入力してください");
      return;
    }
    const typeLabel = inquiryTypeLabels[formData.inquiryType] ?? formData.inquiryType;
    setSubmitting(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/info@ai-unframe.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `【お問い合わせ】${typeLabel}（${formData.name} 様）`,
          _template: "table",
          _captcha: "false",
          _replyto: formData.email,
          お名前: formData.name,
          会社名: formData.company || "（未記入）",
          メールアドレス: formData.email,
          電話番号: formData.phone || "（未記入）",
          お問い合わせ種別: typeLabel,
          診断経由: diagnosisSource || "（診断なし）",
          お問い合わせ内容: formData.message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !(data.success === true || data.success === "true")) {
        throw new Error("send failed");
      }
      toast.success("お問い合わせを送信しました。担当者より折り返しご連絡いたします。");
      setFormData({ name: "", company: "", email: "", phone: "", inquiryType: "", message: "" });
    } catch {
      toast.error("送信に失敗しました。お手数ですが info@ai-unframe.com まで直接ご連絡ください。");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="container">
          <p className="section-label mb-6">Get in Touch</p>
          <h1 className="text-4xl lg:text-6xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>お問い合わせ</h1>
          <p className="text-base text-foreground/50 max-w-xl leading-relaxed">
            {contactLead}
          </p>
        </div>
      </section>

      {/* Form & Info */}
      <section className="pb-24 lg:pb-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2 fade-in-up">
              {diagnosisSource && (
                <div className="mb-8 border border-foreground/15 bg-white px-5 py-4">
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {diagnosisSource}の回答を引き継ぎました。内容をご確認のうえ、相談したいことを追記してください。
                  </p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-sub)" }}>
                      お名前 <span className="text-rose-gold">*</span>
                    </Label>
                    <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="山田 花子" required className="border-foreground/10 focus:border-rose-gold rounded-none py-3" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-sub)" }}>会社名</Label>
                    <Input id="company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="株式会社〇〇" className="border-foreground/10 focus:border-rose-gold rounded-none py-3" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-sub)" }}>
                      メールアドレス <span className="text-rose-gold">*</span>
                    </Label>
                    <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="example@email.com" required className="border-foreground/10 focus:border-rose-gold rounded-none py-3" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-sub)" }}>電話番号</Label>
                    <Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="090-1234-5678" className="border-foreground/10 focus:border-rose-gold rounded-none py-3" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inquiryType" className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-sub)" }}>
                    お問い合わせ種別 <span className="text-rose-gold">*</span>
                  </Label>
                  <Select value={formData.inquiryType} onValueChange={(value) => setFormData({ ...formData, inquiryType: value })}>
                    <SelectTrigger id="inquiryType" className="border-foreground/10 focus:border-rose-gold rounded-none py-3">
                      <SelectValue placeholder="選択してください" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cosmetics-brand">化粧品ブランド開発・商品企画</SelectItem>
                      <SelectItem value="cosmetics-oem">OEM連動・製造管理</SelectItem>
                      <SelectItem value="ai-consulting">AI顧問サービス</SelectItem>
                      <SelectItem value="ai-training">法人向けAI研修</SelectItem>
                      <SelectItem value="online-secretary">オンライン秘書サービス</SelectItem>
                      <SelectItem value="other">その他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-sub)" }}>
                    お問い合わせ内容 <span className="text-rose-gold">*</span>
                  </Label>
                  <Textarea id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={messagePlaceholder} rows={8} required className="border-foreground/10 focus:border-rose-gold rounded-none py-3 resize-none" />
                </div>

                <button type="submit" disabled={submitting} className="w-full py-4 bg-charcoal text-white text-sm tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed" style={{ fontFamily: "var(--font-sub)", fontWeight: 500 }}>
                  {submitting ? "送信中..." : "送信する"}
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="space-y-10 fade-in-up">
              <div>
                <p className="section-label mb-4">Information</p>
                <h3 className="text-xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>連絡先</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-4 h-4 text-rose-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-foreground/40 tracking-wider mb-1" style={{ fontFamily: "var(--font-sub)" }}>Email</p>
                      <a href="mailto:info@ai-unframe.com" className="text-sm text-foreground/70 hover:text-rose-gold transition-colors duration-300">info@ai-unframe.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-4 h-4 text-rose-gold mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-foreground/40 tracking-wider mb-1" style={{ fontFamily: "var(--font-sub)" }}>Hours</p>
                      <p className="text-sm text-foreground/70">平日 9:00 - 18:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="editorial-line" />

              <div>
                <p className="section-label mb-4">FAQ</p>
                <h3 className="text-xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>よくある質問</h3>
                <div className="space-y-6">
                  {sidebarFaqs.map((faq) => (
                    <div key={faq.q}>
                      <p className="text-sm text-foreground/80 mb-1" style={{ fontFamily: "var(--font-heading)" }}>Q. {faq.q}</p>
                      <p className="text-xs text-foreground/40 leading-relaxed">A. {faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
