import { Suspense } from "react";
import Profile from "./[userId]/page";

export default function RootLayout() {
  return (
    <div >
      <Suspense fallback={<p>Loading search…</p>}>
        <Profile />
      </Suspense>
    </div>
  );
}
