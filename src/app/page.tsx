import { redirect } from 'next/navigation';

export default function Home() {
  // For now, redirect to login. Later we can check auth status.
  redirect('/login');
}
