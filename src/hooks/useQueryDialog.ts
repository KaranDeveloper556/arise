import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

/** Opens a "new item" dialog when the URL has ?new=1, passing prefill params (e.g. ?tech=prisma). */
export function useQueryDialog(onOpen: (prefill: URLSearchParams) => void) {
  const [params, setParams] = useSearchParams();
  useEffect(() => {
    if (params.get("new") === "1") {
      onOpen(new URLSearchParams(params));
      const n = new URLSearchParams(params);
      n.delete("new");
      n.delete("tech");
      n.delete("project");
      setParams(n, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);
}
