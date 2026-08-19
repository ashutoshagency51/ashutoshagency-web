import React from 'react';

function Privacy() {
  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh' }}>

      {/* Top bar */}
      <div style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{
          maxWidth: '760px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <div style={{
            width: '34px',
            height: '34px',
            background: '#16a34a',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontSize: '17px', fontWeight: '800' }}>A</span>
          </div>
          <span style={{ fontSize: '15px', fontWeight: '700', color: '#111827' }}>
            Ashutosh Agency
          </span>
        </div>
      </div>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #16a34a 0%, #14532d 100%)',
        borderRadius: '0 0 28px 28px',
        padding: '48px 28px 40px',
        marginBottom: '36px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(255,255,255,0.15)',
          color: '#fff',
          fontSize: '11px',
          fontWeight: '600',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          padding: '5px 14px',
          borderRadius: '20px',
          marginBottom: '16px',
        }}>Legal</div>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '800',
          color: '#fff',
          lineHeight: '1.25',
          marginBottom: '12px',
        }}>
          Ashutosh Agency — Privacy Policy
        </h1>
        <p style={{
          fontSize: '13px',
          color: 'rgba(255,255,255,0.75)',
        }}>
          Effective Date: 19 Aug 2026 &nbsp;•&nbsp; Last Updated: 19 Aug 2026
        </p>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 20px 60px' }}>

        {sections.map((section) => (
          <div key={section.num} style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid #e5e7eb',
            padding: '28px',
            marginBottom: '16px',
          }}>
            {/* Section heading */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{
                width: '26px',
                height: '26px',
                background: '#f0fdf4',
                color: '#16a34a',
                fontSize: '12px',
                fontWeight: '800',
                borderRadius: '7px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '10px',
                flexShrink: 0,
              }}>{section.num}</div>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>
                {section.title}
              </h2>
            </div>
            {section.content}
          </div>
        ))}

      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        padding: '32px 20px 20px',
        fontSize: '12px',
        color: '#9ca3af',
        borderTop: '1px solid #e5e7eb',
      }}>
        <p>© 2026 Ashutosh Agency. All rights reserved.</p>
        <p style={{ marginTop: '6px' }}>
          <a href="/" style={{ color: '#16a34a', fontWeight: '600', textDecoration: 'none' }}>
            Home
          </a>
        </p>
      </div>

    </div>
  );
}

/* ── Reusable mini components ── */

function Para({ children }) {
  return (
    <p style={{ fontSize: '14px', color: '#374151', marginBottom: '10px', lineHeight: '1.75' }}>
      {children}
    </p>
  );
}

function SubHead({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '20px', marginBottom: '6px' }}>
      <div style={{ width: '3px', height: '13px', background: '#16a34a', borderRadius: '2px' }} />
      <h3 style={{ fontSize: '13px', fontWeight: '700', color: '#14532d' }}>{children}</h3>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul style={{ margin: '8px 0 10px 4px', padding: 0, listStyle: 'none' }}>
      {items.map((item, i) => (
        <li key={i} style={{
          fontSize: '14px',
          color: '#374151',
          padding: '5px 0 5px 22px',
          position: 'relative',
          lineHeight: '1.65',
        }}>
          <span style={{
            position: 'absolute',
            left: 0,
            top: '13px',
            width: '7px',
            height: '7px',
            background: '#dcfce7',
            border: '2px solid #16a34a',
            borderRadius: '50%',
            display: 'inline-block',
          }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ContactBox() {
  return (
    <div style={{
      background: '#f0fdf4',
      border: '1.5px solid #dcfce7',
      borderRadius: '12px',
      padding: '20px 22px',
      marginTop: '14px',
    }}>
      <div style={{
        fontSize: '11px',
        fontWeight: '700',
        letterSpacing: '0.8px',
        textTransform: 'uppercase',
        color: '#16a34a',
        marginBottom: '12px',
      }}>Grievance Officer / Data Controller</div>

      {[
        { icon: '👤', label: 'Name', value: 'Ashutosh Kasaudhan' },
        { icon: '🏢', label: 'Organisation', value: 'Ashutosh Agency' },
        { icon: '⏱️', label: 'Response Time', value: 'Within 30 days of receiving your request' },
      ].map((row) => (
        <div key={row.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
          <div style={{
            width: '30px', height: '30px',
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', flexShrink: 0,
          }}>{row.icon}</div>
          <div>
            <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '500' }}>{row.label}</div>
            <div style={{ fontSize: '14px', color: '#111827', fontWeight: '600' }}>{row.value}</div>
          </div>
        </div>
      ))}

      {/* Email row separately for the mailto link */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '0' }}>
        <div style={{
          width: '30px', height: '30px',
          background: '#fff',
          border: '1px solid #e5e7eb',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '14px', flexShrink: 0,
        }}>✉️</div>
        <div>
          <div style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '500' }}>Email</div>
          <a href="mailto:ashutoshagency51@gmail.com" style={{
            fontSize: '14px', color: '#16a34a', fontWeight: '600', textDecoration: 'none',
          }}>ashutoshagency51@gmail.com</a>
        </div>
      </div>
    </div>
  );
}

function ThirdPartyTable() {
  return (
    <div style={{ overflowX: 'auto', borderRadius: '10px', border: '1px solid #e5e7eb', margin: '14px 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
        <thead>
          <tr style={{ background: '#f0fdf4' }}>
            {['Service', 'Purpose', 'Data Shared'].map((h) => (
              <th key={h} style={{
                padding: '11px 16px', textAlign: 'left',
                fontWeight: '700', color: '#14532d', whiteSpace: 'nowrap',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['Supabase', 'Database and backend infrastructure', 'Phone number, business details, order data'],
            ['MessageCentral', 'OTP delivery via SMS', 'Phone number only'],
          ].map((row, i) => (
            <tr key={i} style={{ borderTop: '1px solid #e5e7eb', background: i % 2 === 1 ? '#fafafa' : '#fff' }}>
              {row.map((cell, j) => (
                <td key={j} style={{ padding: '11px 16px', color: '#374151', verticalAlign: 'top' }}>
                  {j === 0 ? <strong>{cell}</strong> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── All sections defined here — easy to edit later ── */
const sections = [
  {
    num: '1',
    title: 'Introduction',
    content: (
      <>
        <Para>Ashutosh Agency ("we", "us", or "our") operates the Ashutosh Agency App, a B2B wholesale ordering platform serving retail shopkeepers and businesses. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use our App.</Para>
        <Para>By using the App, you agree to the collection and use of information as described in this policy.</Para>
      </>
    ),
  },
  {
    num: '2',
    title: 'Information We Collect',
    content: (
      <>
        <SubHead>Phone Number</SubHead>
        <Para>We collect your mobile phone number during registration and login. It is used to verify your identity via a one-time password (OTP) and to associate your account with your orders and business profile.</Para>
        <SubHead>Business and Personal Details</SubHead>
        <Para>We collect your name, shop/business name, and delivery address as entered by you during account setup or order placement. This information is used solely to process and deliver your orders.</Para>
        <SubHead>Order Data</SubHead>
        <Para>We collect details of the products you order, quantities, order history, and payment status. This data is used to fulfil orders, manage your account ledger (khata), and provide you with order history.</Para>
        <SubHead>Device Information</SubHead>
        <Para>We may collect basic device information such as your device model, operating system version, and app version. This is used for technical support and to ensure app compatibility.</Para>
        <SubHead>Location Data</SubHead>
        <Para>We currently do not collect your GPS or precise location. In the future, we may request optional location access to assist with delivery address autofill. If we do, we will update this policy and seek your permission before collecting any location data.</Para>
      </>
    ),
  },
  {
    num: '3',
    title: 'How We Use Your Information',
    content: (
      <>
        <Para>We use the information we collect to:</Para>
        <BulletList items={[
          'Verify your identity and secure your account',
          'Process and fulfil your orders',
          'Maintain your account ledger and transaction records',
          'Communicate with you about your orders and account',
          'Improve the App and troubleshoot technical issues',
          'Comply with applicable laws and regulations',
        ]} />
        <Para>We do not use your data for advertising or profiling, and we do not sell your data to any third party.</Para>
      </>
    ),
  },
  {
    num: '4',
    title: 'Payment Information',
    content: (
      <Para>The App does not collect, process, or store any payment card details, UPI IDs, or bank account information from users. Payments are facilitated manually via UPI QR code displayed within the App. Payment confirmation is entered by you. We record only the payment status (paid / unpaid) associated with your order.</Para>
    ),
  },
  {
    num: '5',
    title: 'Third Parties We Work With',
    content: (
      <>
        <Para>We share your data only with the following trusted service providers, strictly to operate the App:</Para>
        <ThirdPartyTable />
        <Para>We do not share your data with any other third party, advertiser, or analytics provider.</Para>
      </>
    ),
  },
  {
    num: '6',
    title: 'Data Retention',
    content: (
      <Para>We retain your personal data for as long as your account is active or as needed to provide our services. If you request account deletion, we will delete your personal data promptly within a reasonable time, except where we are required to retain it by law (e.g. for tax or legal compliance purposes).</Para>
    ),
  },
  {
    num: '7',
    title: 'Data Security',
    content: (
      <>
        <Para>We take reasonable technical measures to protect your data. Your data is stored on Supabase's secured cloud infrastructure. Access to your data is restricted to authorised personnel only. We do not store passwords — authentication is handled via OTP only.</Para>
        <Para>However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to protecting your information.</Para>
      </>
    ),
  },
  {
    num: '8',
    title: "Children's Privacy",
    content: (
      <Para>The App is intended for use by adults operating retail businesses (18 years and above). We do not knowingly collect personal information from anyone under 18. If we become aware that a minor has provided us personal data, we will take steps to remove that information within a reasonable time.</Para>
    ),
  },
  {
    num: '9',
    title: 'Your Rights',
    content: (
      <>
        <Para>You have the right to:</Para>
        <BulletList items={[
          'Access the personal data we hold about you',
          'Correct any inaccurate information',
          'Request deletion of your account and associated data',
          'Withdraw consent at any time by discontinuing use of the App',
        ]} />
        <Para>To exercise any of these rights, contact us at the email below.</Para>
      </>
    ),
  },
  {
    num: '10',
    title: 'Changes to This Policy',
    content: (
      <Para>We may update this Privacy Policy from time to time. When we do, we will update the "Last Updated" date at the top of this page. We encourage you to review this policy periodically. Continued use of the App after any changes means you accept the updated policy.</Para>
    ),
  },
  {
    num: '11',
    title: 'Contact Us & Grievance Officer',
    content: (
      <>
        <Para>For any questions, concerns, or data-related requests — including formal grievances under the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 — please contact:</Para>
        <ContactBox />
        <p style={{ marginTop: '18px', fontSize: '13px', color: '#9ca3af' }}>
          This policy applies to the Ashutosh Agency App (Android). It does not apply to third-party websites or services linked from the App.
        </p>
      </>
    ),
  },
];

export default Privacy;