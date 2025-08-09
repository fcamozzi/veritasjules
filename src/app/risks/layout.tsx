import AppLayout from '@/components/app-layout';

export default function RisksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
