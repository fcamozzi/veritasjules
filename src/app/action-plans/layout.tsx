import AppLayout from '@/components/app-layout';
import { RiskProvider } from '@/contexts/risk-context';

export default function ActionPlansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RiskProvider>
        <AppLayout>{children}</AppLayout>
    </RiskProvider>
    );
}
