import { Suspense } from "react";
import Comments  from "./[postId]/page";

export default function RootLayout() {
  return (
    <div >
      <Suspense fallback={<p>Loading search…</p>}>
        <Comments />
      </Suspense>
    </div>
  );
}
