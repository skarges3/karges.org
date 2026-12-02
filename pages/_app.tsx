import "../styles/global.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/700.css";
import { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect } from "react";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void> | void) => unknown;
};

// Animate client-side navigations with the View Transitions API.
// Browsers without it, or visitors who prefer reduced motion, navigate as usual.
function useViewTransitions() {
  const router = useRouter();

  useEffect(() => {
    const doc = document as ViewTransitionDocument;
    if (
      !doc.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let finish: (() => void) | null = null;

    const onStart = (_url: string, { shallow }: { shallow: boolean }) => {
      if (shallow || finish) return;
      doc.startViewTransition!(
        () =>
          new Promise<void>((resolve) => {
            finish = () => {
              finish = null;
              resolve();
            };
          })
      );
    };
    // Let React commit the new page before the transition takes its snapshot.
    const onDone = () => {
      if (finish) requestAnimationFrame(() => finish?.());
    };

    router.events.on("routeChangeStart", onStart);
    router.events.on("routeChangeComplete", onDone);
    router.events.on("routeChangeError", onDone);
    return () => {
      router.events.off("routeChangeStart", onStart);
      router.events.off("routeChangeComplete", onDone);
      router.events.off("routeChangeError", onDone);
      finish?.();
    };
  }, [router]);
}

export default function App({ Component, pageProps }: AppProps) {
  useViewTransitions();
  return <Component {...pageProps} />;
}
