import type { ReactNode } from "react";

export const metadata = {
  title: "隱私權政策 - 壽司日檢",
  description:
    "壽司日檢隱私權政策：說明學習紀錄、雲端備份、使用分析、廣告、單字回報，以及麥克風與語音辨識的使用方式。",
};

const linkClass = "break-words text-blue-600 underline hover:text-blue-800";

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-10">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

function ExternalLink({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {href}
    </a>
  );
}

function Email() {
  return (
    <a href="mailto:connect.ptalk@gmail.com" className={linkClass}>
      connect.ptalk@gmail.com
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900">隱私權政策</h1>
        <p className="mt-2 text-sm text-gray-500">最後更新日期：2026 年 12 月 17 日</p>

        <p className="mt-8 leading-relaxed">
          感謝您使用<strong>壽司日檢</strong>（以下簡稱「本 App」）。本 App 由 PTalk
          開發與維護，適用於 iOS 與 Android。使用本 App
          不需要註冊會員。本隱私權政策說明我們會處理哪些資料、用在哪裡，以及您可以如何控制。
        </p>

        <Section title="1. 學習紀錄與雲端備份">
          <List>
            <li>
              您的學習紀錄、收藏單字與設定儲存在您的裝置上，不會上傳到我們的伺服器。
            </li>
            <li>
              若您使用無上限版的雲端備份，備份會存到您自己的 iCloud（iOS）或 Google
              雲端硬碟（Android），啟用後也可能自動備份。我們的伺服器不會收到備份內容。
            </li>
            <li>
              Android 備份需要您選擇 Google
              帳號並授權。本 App 只能存取雲端硬碟中本 App
              專用的資料夾，無法讀取您的其他檔案。您的帳號 Email 只用來在 App
              內顯示目前連結的帳號，不會傳送到我們的伺服器。
            </li>
          </List>
        </Section>

        <Section title="2. 麥克風與語音辨識">
          <p>
            當您使用「口說測驗」時，本 App
            會使用麥克風聆聽您說的日文單字，並透過手機的語音辨識服務轉成文字，用來判斷是否說出該題的答案。
          </p>
          <List>
            <li>
              「按鍵作答」只有在您按下麥克風後才會收音；「免手持」開始後，每題會在提示音後自動收音。離開或暫停後就不再收音，也不會在背景收音。
            </li>
            <li>
              聲音可能會傳送給手機的語音辨識服務處理（iOS 為 Apple；Android
              為手機預設的語音服務，通常是 Google），處理方式依該公司的隱私權政策。
            </li>
            <li>
              本 App 不會保存您的錄音，也不會把錄音或辨識出的文字傳送到我們的伺服器。使用分析只會記錄是否答對等結果，不包含錄音或辨識出的文字。
            </li>
            <li>您可以拒絕，或隨時在手機設定中關閉權限，其他練習不受影響。</li>
          </List>
        </Section>

        <Section title="3. 使用分析">
          <p>
            本 App 使用 Google Firebase Analytics
            了解功能的使用情形，用於改善 App。資料包括使用了哪些練習、答題是否正確、瀏覽的畫面、選擇的等級、是否完成購買，以及
            Firebase 自動產生的應用程式識別碼、裝置型號、系統版本與大致地區。
          </p>
        </Section>

        <Section title="4. 廣告">
          <p>
            免費版使用 Google AdMob 顯示橫幅廣告與獎勵廣告。AdMob
            可能會處理裝置識別碼、IP 位址與廣告互動資料，用於顯示廣告、衡量成效與防止詐騙。
          </p>
          <List>
            <li>
              iOS：只有在您允許追蹤後，才會請求個人化廣告；未允許時只請求非個人化廣告。您可以在「設定
              → 隱私權與安全性 → 追蹤」中更改。
            </li>
            <li>Android：本 App 只請求非個人化廣告。</li>
          </List>
        </Section>

        <Section title="5. 單字回報">
          <p>
            當您主動回報單字或題目問題時，我們的伺服器會收到回報的題目、原因、您填寫的說明與聯絡方式（選填），以及隨機產生的裝置代碼、App
            版本、裝置名稱或型號、系統版本、語言與回報時間。這些資料只用於查明問題、修正內容與回覆您。
          </p>
        </Section>

        <Section title="6. 應用程式內購買">
          <p>
            付款由 Apple App Store 或 Google Play
            處理，我們不會取得您的信用卡或其他付款資訊。本 App
            會向商店確認購買項目，用來解鎖功能與還原購買。
          </p>
        </Section>

        <Section title="7. 網路連線與通知">
          <List>
            <li>
              下載單字發音（由 Cloudflare 提供）或檢查 App
              內容更新時，伺服器會處理必要的連線資訊，例如 IP 位址與 App 版本。
            </li>
            <li>學習提醒由您的手機在本機排程，您可以隨時在手機設定中關閉通知。</li>
          </List>
        </Section>

        <Section title="8. 第三方服務">
          <p>我們不會出售您的個人資料。以上服務的資料處理方式，請參閱各公司的隱私權政策：</p>
          <List>
            <li>
              Google：
              <ExternalLink href="https://policies.google.com/privacy" />
            </li>
            <li>
              Apple：
              <ExternalLink href="https://www.apple.com/legal/privacy/" />
            </li>
            <li>
              Cloudflare：
              <ExternalLink href="https://www.cloudflare.com/privacypolicy/" />
            </li>
          </List>
        </Section>

        <Section id="delete-data" title="9. 資料保存與刪除">
          <List>
            <li>移除本 App，即可刪除裝置上的學習紀錄。</li>
            <li>
              雲端備份不會因移除 App 而自動刪除。您可以在 iCloud 的儲存空間管理，或
              Google 雲端硬碟的「管理應用程式」中刪除。
            </li>
            <li>
              若要刪除您在壽司日檢送出的回報，請來信 <Email />
              ，並提供回報的單字與大約時間，方便我們找到該筆資料。刪除範圍包括回報說明、聯絡方式、裝置代碼與裝置資訊。
            </li>
            <li>Google 與 Apple 保存的資料，依各公司的政策處理。</li>
          </List>
        </Section>

        <Section title="10. 兒童隱私">
          <p>
            本 App 並非專為 13
            歲以下兒童設計，我們不會刻意蒐集兒童的個人資料。若您認為兒童向我們提供了個人資料，請與我們聯絡，我們會協助刪除。
          </p>
        </Section>

        <Section title="11. 政策變更">
          <p>
            如本隱私權政策有任何變更，我們會更新本頁內容與上方的最後更新日期。建議您定期查閱。
          </p>
        </Section>

        <Section title="12. 聯絡方式">
          <p>如您對本隱私權政策有任何疑問，請來信：</p>
          <p>
            <Email />
          </p>
        </Section>

        <section lang="en" className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-semibold text-gray-900">English Summary</h2>
          <div className="mt-3 space-y-3 leading-relaxed">
            <List>
              <li>
                <strong>Learning data:</strong> stored on your device. Optional
                backups go to your own iCloud or Google Drive, not to our servers.
              </li>
              <li>
                <strong>Microphone and speech recognition:</strong> used only
                during the speaking quiz. Audio may be processed by Apple (iOS) or
                your phone’s speech service, usually Google (Android). We do not
                save recordings or send audio or transcripts to our servers. The
                app does not listen in the background.
              </li>
              <li>
                <strong>Analytics:</strong> we use Google Firebase Analytics to
                understand feature usage and improve the app.
              </li>
              <li>
                <strong>Ads:</strong> the free version uses Google AdMob.
                Personalized ads are requested only on iOS and only if you allow
                tracking.
              </li>
              <li>
                <strong>Content reports:</strong> when you send a report, we
                receive what you enter, optional contact details, a random device
                code, and basic app and device information.
              </li>
              <li>
                <strong>Purchases:</strong> payments are handled by Apple or
                Google. We do not receive your payment details.
              </li>
              <li>
                <strong>Deletion and questions:</strong> remove the app to delete
                data on your device. To delete a report or ask a question, email{" "}
                <Email />.
              </li>
            </List>
          </div>
        </section>
      </div>
    </main>
  );
}
