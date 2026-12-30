import { useEffect, useState } from "react";
import { useTokenParams } from "./useTokenParams";
import { readWebViewUserAgent } from "./WebViewUserAgentProbe";
import { reportKeitaroError } from "../lib/telegram";

type KeitResult = {
  status: "checking" | "quiet" | "money" | "error";
  url: string | null;
};

export const useKeitStatus = (): KeitResult => {
  const [result, setResult] = useState<KeitResult>({ status: "checking", url: null });
  const { token, firstDownloadDate, isFirstDownload, isLoading } = useTokenParams();

  useEffect(() => {
    if (isLoading || !token || !firstDownloadDate) {
      setResult({ status: "checking", url: null });
      return;
    }

    const checkStatus = async () => {
      const keitaroUrl = "https://celebitchyapp.xyz/fpAVIp";
      const fetchUrl = `${keitaroUrl}?cv=r_and_r_1.3&external_id=${firstDownloadDate}&creative_id=${token}${
        isFirstDownload ? "&ud=1" : ""
      }`;
      const userAgent = await readWebViewUserAgent();

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);

      try {
        const response = await fetch(fetchUrl, {
          method: "GET",
          headers: { "Content-Type": "text/html", ...(userAgent ? { "User-Agent": userAgent } : {}) },
          mode: "cors",
          credentials: "omit",
          cache: "no-cache",
          signal: controller.signal,
        });

        const bodyText = await response.text();

        if (bodyText.length === 0) {
          setResult({ status: "quiet", url: null });
        } else {
          const newFetchUrl = fetchUrl.replace("&ud=1", "");
          setResult({ status: "money", url: newFetchUrl });
        }
      } catch (error) {
        console.error("Error checking keit status:", error);
        reportKeitaroError(keitaroUrl, error, {
          token: token || "N/A",
          firstDownloadDate: firstDownloadDate || "N/A",
        });
        setResult({ status: "error", url: null });
      } finally {
        clearTimeout(timeout);
      }
    };

    checkStatus();
  }, [token, firstDownloadDate, isFirstDownload, isLoading]);

  return result;
};
