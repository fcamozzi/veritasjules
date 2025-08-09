import AppLayout from '@/components/app-layout';

export default function PoliciesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
