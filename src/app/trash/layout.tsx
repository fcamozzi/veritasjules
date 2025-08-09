import AppLayout from '@/components/app-layout';

export default function TrashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
