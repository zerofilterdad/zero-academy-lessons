# Set up SPF, DKIM, DMARC, and follow email laws

This is general education, not legal or tax advice. Rules change and differ by state; check the official pages linked below.

Writing great emails does not help if inbox providers block them or if your footer breaks email law. Modern email services like Gmail and Yahoo enforce strict sender authentication, and laws like US **CAN-SPAM** and EU/UK **GDPR/PECR** apply to creator newsletters. This lesson walks you through domain authentication and legal compliance fundamentals as of December 2026.

## Step 1: Use a custom sending domain (not free webmail)

Sending newsletter emails through an ESP using a free webmail `From:` address (like `@gmail.com` or `@yahoo.com`) fails **DMARC alignment** and triggers spam filtering or outright rejection.

1. Use an existing creator website domain, or register a low-cost custom domain (typically about **$10 to $12/year** as of December 2026).
2. Create a sending address on your domain, such as `news@example.com`.
3. Open your ESP's domain authentication settings (in MailerLite, Kit, or Buttondown) to generate your exact DNS records.

Set this up from day one, even when your list has fewer than 100 subscribers.

## Step 2: Set up SPF, DKIM, and DMARC in your DNS

Your ESP generates the exact DNS records for you in a few minutes. Copy them into your domain registrar's DNS panel so inbox providers can verify three things:

- **SPF (Sender Policy Framework):** A DNS `TXT` record listing which mail servers (such as your ESP's servers) are authorized to send email on behalf of your domain.
- **DKIM (DomainKeys Identified Mail):** A cryptographic digital signature added to email headers and verified via DNS records. It proves the message came from your domain and was not altered in transit.
- **DMARC (Domain-based Message Authentication, Reporting, and Conformance):** A DNS `TXT` record placed at `_dmarc.example.com`. It tells receiving servers what to do if SPF and DKIM fail (`p=none`, `p=quarantine`, or `p=reject`) and requires **alignment** (the visible `From:` domain matches the authenticated SPF or DKIM domain).

Start with at least `p=none` for DMARC (with an aggregate reporting `rua` address if desired) and verify all three records inside your ESP dashboard.

![How SPF, DKIM, and DMARC authenticate your newsletter before it reaches Gmail or Yahoo](media/spf-dkim-dmarc.svg)

## Step 3: Follow Google and Yahoo sender requirements (as of December 2026)

Google (Gmail) and Yahoo actively enforce sender standards. Non-compliance leads to delivery delays, spam-folder routing, or outright SMTP rejection.

Key rules as of December 2026:

- **All senders:** Set up **SPF or DKIM** (Google strongly recommends both), valid forward and reverse DNS (**PTR**), **TLS encryption** (Google), and proper RFC 5321/5322 formatting (Yahoo).
- **Bulk senders (5,000+ messages/day to personal Gmail accounts in a rolling 24-hour window across your primary domain and subdomains combined; Yahoo also evaluates high-volume senders):** Must have **SPF + DKIM + DMARC** (`p=none` minimum) with alignment.
- **One-click unsubscribe:** Mandatory for bulk marketing and subscribed mail. Messages must include **RFC 8058** headers (`List-Unsubscribe:` HTTPS URL plus `List-Unsubscribe-Post: List-Unsubscribe=One-Click`) AND a visible unsubscribe link in the email body. Modern ESPs add these headers automatically.
- **2-day unsubscribe window:** Both Google and Yahoo require honoring one-click unsubscribe requests within **2 days** (tighter than US CAN-SPAM's 10 business days). Letting your ESP auto-process unsubscribes immediately satisfies both.
- **Spam complaint rate threshold:** Keep your Gmail reported spam rate **below 0.1%** and never reach **0.3% or higher** (track this in [Google Postmaster Tools](https://postmaster.google.com/) once your volume grows). Yahoo requires keeping spam complaints **below 0.3%** (monitored via Yahoo's Complaint Feedback Loop).

## Step 4: Follow the 7 US CAN-SPAM Act rules

Under the **FTC CAN-SPAM Act**, any email whose primary purpose is commercial promotion (including creator newsletters promoting digital products, sponsorships, or merch) must follow **7 core requirements**:

1. **No false or misleading header info:** `From`, `To`, `Reply-To`, and routing domains must accurately identify who sent the email.
2. **No deceptive subject lines:** Subject lines must accurately reflect the actual content of the message.
3. **Identify the message as an advertisement:** Clearly disclose that the email is an ad or solicitation (an exemption applies if you have clear prior affirmative consent).
4. **Include a valid physical postal address:** Every commercial email needs a valid current street address, a **USPS PO Box**, or a **private mailbox registered with a commercial mail-receiving agency (CMRA)** under Postal Service regulations. Creator privacy tip: use a USPS PO Box or registered CMRA virtual mailbox — never your home street address.
5. **Explain how to opt out clearly:** Provide a clear, visible way to unsubscribe from future emails.
6. **Honor opt-outs promptly (within 10 business days):** You cannot charge a fee, require a login, or ask for info beyond an email address. Your opt-out link must keep working for at least **30 days** after sending. Once someone opts out, you **cannot sell or transfer** their email address (except to a compliance vendor helping you follow the law).
7. **Monitor what others do on your behalf:** Even if you hire a virtual assistant, agency, or third-party service, **you remain legally responsible** for compliance.

As of December 2026, each separate email violating CAN-SPAM is subject to steep FTC federal civil penalties (inflation-adjusted above **$50,000 per violation**).

## Step 5: Respect EU/UK GDPR and UK PECR consent rules

Even US-based creators often have European Union or United Kingdom subscribers. Under **GDPR** (Articles 4(11) and 7) and UK **PECR**, valid marketing consent has **4 pillars**:

- **Freely given:** Genuine choice, with no coerced consent walls bundling unrelated marketing emails into required terms, and easy withdrawal at any time.
- **Specific:** Separate, clear consent for distinct purposes (do not hide newsletter sign-ups inside generic Terms and Conditions).
- **Informed:** Clearly state who you are, what emails you send, and that subscribers can withdraw consent anytime.
- **Unambiguous affirmative action:** **No pre-ticked checkboxes.** Silence or inactivity is never consent.

While GDPR does not strictly mandate the literal phrase "double opt-in," regulators including the **UK ICO** recognize double opt-in as a clean way to prove verifiable consent. Also note that **soft opt-in** (in UK PECR / EU ePrivacy contexts) only applies under strict rules: details collected directly during an actual sale or sale negotiation, marketing only your own similar products or services, with a clear opt-out offered at collection and in every email. It never applies to bought, scraped, or third-party lists.

![Overview of US CAN-SPAM rules, EU/UK GDPR consent pillars, and Google/Yahoo limits](media/email-compliance-checklist.svg)

## Common mistakes

- **Sending from `@gmail.com` inside MailerLite, Kit, or Buttondown:** This breaks DMARC alignment and sends your emails to spam or rejection. Always authenticate a custom domain.
- **Using your home address in your email footer:** Protect your privacy by using a USPS PO Box or a registered CMRA virtual mailbox instead.
- **Pre-checking a newsletter box on checkout:** Pre-ticked boxes violate GDPR's requirement for unambiguous affirmative action.
- **Waiting for 5,000 subscribers to care about authentication:** Set up SPF, DKIM, and DMARC (`p=none`) from day one so your domain builds clean sender reputation early.

## Try it

Walk through the checklist under **Try it** below to verify your custom sending domain, DNS authentication records, one-click unsubscribe settings, postal address footer, and consent forms. With DP-01 through DP-07 complete, you have a complete $0/month foundation for validating, packaging, selling digital products, and growing an owned email list safely.
