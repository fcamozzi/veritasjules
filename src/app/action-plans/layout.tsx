import AppLayout from '@/components/app-layout';
// import { ActionPlanProvider } from '@/contexts/action-plan-context'; // Provider is now at a higher level

export default function ActionPlansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <ActionPlanProvider>
        <AppLayout>{children}</AppLayout>
    // </ActionPlanProvider>
    );
}
