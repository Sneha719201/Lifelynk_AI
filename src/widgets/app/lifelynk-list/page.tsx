'use client';

import { useTheme, useMaxHeight, useWidgetSDK } from '@nitrostack/widgets';

export const dynamic = 'force-dynamic';

interface Donor {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  organsAvailable: string[];
  hospital: string;
  city: string;
  status: string;
  registeredDate: string;
}

interface WidgetData {
  donors: Donor[];
  totalDonors: number;
}

export default function LifeLynkListWidget() {
  const theme = useTheme();
  const maxHeight = useMaxHeight();
  const { isReady, getToolOutput } = useWidgetSDK();

  const isDark = theme === 'dark';
  const data = getToolOutput<WidgetData>();

  const colours = {
    page: isDark ? '#06121f' : '#f4f8fb',
    card: isDark ? '#0d2134' : '#ffffff',
    text: isDark ? '#f8fafc' : '#102033',
    muted: isDark ? '#9eb0c2' : '#65758b',
    border: isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.09)',
    primary: '#0ea5a8',
    success: '#22c55e',
    warning: '#f59e0b',
  };

  const pageStyle: React.CSSProperties = {
    minHeight: '600px',
    height: maxHeight || '780px',
    overflow: 'hidden',
    color: colours.text,
    background: colours.page,
    padding: '20px',
  };

  if (!isReady) {
    return (
      <main style={pageStyle}>
        <div style={{ textAlign: 'center', paddingTop: '40px' }}>
          <p style={{ color: colours.muted }}>Initializing widget...</p>
        </div>
      </main>
    );
  }

  if (!data || !data.donors || data.donors.length === 0) {
    return (
      <main style={pageStyle}>
        <div style={{ textAlign: 'center', paddingTop: '40px' }}>
          <p style={{ color: colours.muted }}>No donors available</p>
        </div>
      </main>
    );
  }

  return (
    <main style={pageStyle}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', letterSpacing: '-0.4px' }}>
          Registered Donors
        </h1>
        <p style={{ margin: '5px 0 0', color: colours.muted, fontSize: '12px' }}>
          {data.totalDonors} donor{data.totalDonors !== 1 ? 's' : ''} available
        </p>
      </div>

      <div
        className="lifelynk-scrollbar"
        style={{
          overflowY: 'auto',
          height: 'calc(100% - 80px)',
          display: 'grid',
          gap: '12px',
        }}
      >
        {data.donors.map((donor) => (
          <div
            key={donor.id}
            style={{
              background: colours.card,
              border: `1px solid ${colours.border}`,
              borderRadius: '14px',
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700 }}>
                  {donor.name}
                </div>
                <div style={{ color: colours.muted, fontSize: '11px', marginTop: '4px' }}>
                  ID: {donor.id} • Age: {donor.age}
                </div>
              </div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '10px',
                  fontWeight: 700,
                  background: `${colours.success}20`,
                  color: colours.success,
                }}
              >
                {donor.status}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '12px' }}>
              <div>
                <div style={{ color: colours.muted, fontSize: '10px', marginBottom: '4px' }}>Blood Group</div>
                <div style={{ fontWeight: 600 }}>{donor.bloodGroup}</div>
              </div>
              <div>
                <div style={{ color: colours.muted, fontSize: '10px', marginBottom: '4px' }}>Organs</div>
                <div style={{ fontWeight: 600 }}>{donor.organsAvailable.join(', ')}</div>
              </div>
            </div>

            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${colours.border}`, fontSize: '11px', color: colours.muted }}>
              {donor.hospital} • {donor.city}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
