import AppLayout from '@/components/app-layout';

export default function ComplianceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
