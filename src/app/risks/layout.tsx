import AppLayout from '@/components/app-layout';
// import { RiskProvider } from '@/contexts/risk-context'; // Provider is now at a higher level

export default function RisksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <RiskProvider>
        <AppLayout>{children}</AppLayout>
    // </RiskProvider>
    );
}
