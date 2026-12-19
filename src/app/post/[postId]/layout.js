import { Suspense } from "react";
import Post from "./page";


export default function RootLayout() {
  return (
    <div>
      <Suspense fallback={<p>Loading search…</p>}>
        <Post />
      </Suspense>
    </div>
  );
}
